import { startChapter } from "../scripts/guide";
import { cellText, flag, isRecord, keyLabel, list, money, normalName, texts, urls } from "./loose";
import accessJson from "./vehicle-access.json";
import rulesJson from "./vehicle-rules.json";

export type TrackerKind = "none" | "standard" | "advanced" | "military" | "some";

export type KeepRule =
  | { kind: "never" }
  | { kind: "depends" }
  | { kind: "chapter"; chapter: number }
  | { kind: "after"; chapters: number[]; condition: string };

const chaptersIn = (text: string) =>
  [...new Set([...text.matchAll(/chapter\s+(\d+)/gi)].map((match) => Number(match[1])))].sort((a, b) => a - b);

const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const unlockChapter = (text: string) => {
  const start = text.search(/from the start/i);
  const chapter = text.search(/chapter\s+\d/i);
  if (chapter < 0 || (start >= 0 && start < chapter)) return startChapter;
  return chaptersIn(text)[0] ?? startChapter;
};

const keepRule = (text: string | null): KeepRule => {
  if (!text) return { kind: "never" };
  if (/^depends/i.test(text)) return { kind: "depends" };
  const chapters = chaptersIn(text);
  if (/^(early |mid |late )?chapter\s+\d/i.test(text) && chapters.length > 0) {
    return { kind: "chapter", chapter: chapters[0] };
  }
  const condition = firstSentence(text)
    .replace(/[.!?]$/, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^(after|once|when)\s+/i, "");
  return { kind: "after", chapters, condition: lowerFirst(condition) };
};

const securityLevel = (value: unknown) => {
  if (!isRecord(value)) return null;
  const name = cellText(value.level);
  if (!name) return null;
  const unlocks = cellText(value.unlocks);
  const registerFrom = cellText(value.canRegisterFrom) || null;
  return {
    id: normalName(name),
    name,
    label: cellText(value.label) || name,
    need: cellText(value.whatYouNeed),
    unlocks,
    unlockChapter: unlockChapter(unlocks),
    registerFrom,
    keep: keepRule(registerFrom),
    isTracker: /tracker/i.test(name),
    steps: texts(value.steps),
  };
};

export type SecurityLevel = NonNullable<ReturnType<typeof securityLevel>>;

const ruleSection = (value: unknown) => {
  if (!isRecord(value)) return null;
  const rows = Object.entries(value)
    .filter(([key, text]) => key !== "notes" && typeof text === "string" && text.trim() !== "")
    .map(([key, text]) => ({ key, label: keyLabel(key), text: cellText(text) }));
  const notes = texts(value.notes);
  return rows.length + notes.length > 0 ? { rows, notes } : null;
};

export type RuleSection = NonNullable<ReturnType<typeof ruleSection>>;

const rawRules: unknown = rulesJson;
const rulesData = isRecord(rawRules) && isRecord(rawRules.rules) ? rawRules.rules : null;

const levels = list(rulesData?.securityLevels).flatMap((value) => {
  const level = securityLevel(value);
  return level ? [level] : [];
});

export const vehicleRules =
  rulesData && levels.length > 0
    ? {
        lockLevels: levels.filter((level) => !level.isTracker),
        trackerLevels: levels.filter((level) => level.isTracker),
        registration: ruleSection(rulesData.registration),
        trackers: ruleSection(rulesData.trackers),
        selling: ruleSection(rulesData.selling),
        conflicts: texts(rulesData.conflicts),
        sources: urls(rulesData.sources),
      }
    : null;

export const ruleRow = (section: RuleSection | null | undefined, key: string) =>
  section?.rows.find((row) => row.key === key)?.text ?? null;

export const ruleSentence = (section: RuleSection | null | undefined, key: string) => {
  const text = ruleRow(section, key);
  return text ? firstSentence(text) : null;
};

const trackerKind = (value: unknown, notes: string): TrackerKind | null => {
  if (value === false) return "none";
  if (value !== true) return null;
  if (/military tracker/i.test(notes)) return "military";
  if (/advanced tracker/i.test(notes)) return "advanced";
  if (/standard tracker/i.test(notes)) return "standard";
  return "some";
};

export const keyClonerLevel = () =>
  vehicleRules?.lockLevels.find((level) => /key cloner/i.test(`${level.label} ${level.need}`)) ?? null;

export const trackerLevel = (kind: TrackerKind | null) =>
  vehicleRules?.trackerLevels.find((level) => kind !== null && level.id.startsWith(kind)) ?? null;

export const untrackedLevel = () => vehicleRules?.lockLevels.find((level) => level.keep.kind !== "depends") ?? null;

const lockOf = (security: string, needsKeyCloner: boolean | null) => {
  if (needsKeyCloner || security === "advanced") {
    return { text: "Needs a Key Cloner", sure: true, open: false, level: keyClonerLevel() };
  }
  if (security === "modern") {
    return { text: "May need a Key Cloner", sure: false, open: false, level: keyClonerLevel() };
  }
  const named = vehicleRules?.lockLevels.find((level) => level.id === security) ?? null;
  return named ? { text: named.label, sure: true, open: named.unlockChapter <= startChapter, level: named } : null;
};

const access = (value: unknown) => {
  if (!isRecord(value)) return null;
  const security = normalName(cellText(value.security));
  const notes = texts(value.notes);
  const tracker = trackerKind(value.tracker, notes.join(" "));
  const sourceUrl = cellText(value.sourceUrl);
  return {
    lock: lockOf(security, flag(value.needsKeyCloner)),
    tracker,
    keepLevel: trackerLevel(tracker) ?? (tracker === null && security === "advanced" ? trackerLevel("advanced") : null),
    canRegister: flag(value.canRegister),
    registerCost: money(value.registerCost),
    sellValue: money(value.sellValue),
    notes,
    source: URL.canParse(sourceUrl) ? sourceUrl : null,
  };
};

export type VehicleAccess = NonNullable<ReturnType<typeof access>>;

const rawAccess: unknown = accessJson;

const accessByName = new Map(
  Object.entries(isRecord(rawAccess) ? rawAccess : {}).flatMap(([name, value]) => {
    const parsed = access(value);
    return parsed ? [[normalName(name), parsed] as const] : [];
  }),
);

export const accessFor = (name: string) => accessByName.get(normalName(name)) ?? null;

export const keepShort = (rule: KeepRule) => {
  if (rule.kind === "never") return "can't be kept";
  if (rule.kind === "depends") return "depends on the tracker";
  if (rule.kind === "chapter") return `from chapter ${rule.chapter}`;
  const chapters = rule.chapters.length > 0 ? ` (chapter ${rule.chapters.join(" or ")})` : "";
  return `after ${rule.condition}${chapters}`;
};

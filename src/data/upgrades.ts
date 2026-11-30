import { cellText, isRecord, keyLabel, list, normalName, texts, urls } from "./loose";
import upgradesJson from "./upgrades.json";

const partsTable = (value: unknown) => {
  const rows = list(value).map((part): Record<string, unknown> => (isRecord(part) ? part : { part }));
  const keys = [...new Set(rows.flatMap((row) => Object.keys(row)))].filter((key) =>
    rows.some((row) => cellText(row[key])),
  );
  return {
    columns: keys.map(keyLabel),
    rows: rows.map((row) => keys.map((key) => cellText(row[key]))).filter((cells) => cells.some(Boolean)),
  };
};

const place = (value: unknown) =>
  isRecord(value)
    ? { name: cellText(value.name), location: cellText(value.location), unlocks: cellText(value.unlocks) }
    : { name: cellText(value), location: "", unlocks: "" };

const places = (value: unknown) =>
  list(value)
    .map(place)
    .filter((shop) => shop.name || shop.location || shop.unlocks);

const guide = (value: unknown) => {
  if (!isRecord(value)) return null;
  const parsed = {
    where: places(value.where),
    steps: texts(value.steps),
    parts: partsTable(value.parts),
    tips: texts(value.tips),
    sources: urls(value.sources),
  };
  const empty = [parsed.where, parsed.steps, parsed.parts.rows, parsed.tips].every((part) => part.length === 0);
  return empty ? null : parsed;
};

const itemNote = (value: unknown) => {
  if (!isRecord(value)) return null;
  const parsed = {
    canUpgrade: typeof value.canUpgrade === "boolean" ? value.canUpgrade : null,
    where: texts(value.where),
    notes: texts(value.notes),
    sources: urls(value.sources),
  };
  const empty = parsed.canUpgrade === null && parsed.where.length === 0 && parsed.notes.length === 0;
  return empty ? null : parsed;
};

const data: Record<string, unknown> = isRecord(upgradesJson) ? upgradesJson : {};

const items = new Map(
  Object.entries(isRecord(data.items) ? data.items : {}).map(([name, value]) => [normalName(name), itemNote(value)]),
);

export const upgradeGuides = [
  { id: "vehicles", title: "Cars", icon: "sports" as const, kind: "vehicle" as const, guide: guide(data.vehicles) },
  { id: "weapons", title: "Weapons", icon: "rifle" as const, kind: "weapon" as const, guide: guide(data.weapons) },
].flatMap((section) => (section.guide ? [{ ...section, guide: section.guide }] : []));

export const upgradeNote = (name: string) => items.get(normalName(name)) ?? null;

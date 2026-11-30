import type { IconName, WideIconName } from "./icons";
import itemImages from "./item-images.json";
import type { Reward, RewardKind } from "./rewards";
import type { Kind, Who } from "./types";

export const rewardKindIcons: Record<RewardKind, IconName> = {
  boost: "boost",
  weapon: "weapon",
  vehicle: "vehicle",
  cash: "cash",
  wearable: "wearable",
  unlock: "unlock",
  none: "none",
};

export const kindIcons: Record<Kind, IconName> = {
  "side-job": "side-job",
  mystery: "mystery",
  ride: "ride",
  loot: "loot",
};

export const whoIcons: Record<Who, IconName> = {
  Lucia: "lucia",
  Jason: "jason",
  Either: "either",
  Both: "both",
};

export const whenIcon = (when: string): IconName => {
  if (/any/i.test(when)) return "anytime";
  if (/\bday|noon|morning|sunrise/i.test(when)) return "day";
  if (/night|dark|dusk|evening|\b[ap]m\b/i.test(when)) return "night";
  return "anytime";
};

const classRules: Partial<Record<RewardKind, [RegExp, WideIconName][]>> = {
  weapon: [
    [/shotgun/i, "shotgun"],
    [/smg|submachine/i, "smg"],
    [/sniper|marksman/i, "sniper"],
    [/pistol|handgun|revolver/i, "pistol"],
    [/rifle|carbine/i, "rifle"],
    [/knife|blade|machete|dagger/i, "knife"],
  ],
  vehicle: [
    [/military|tank|armou?red/i, "military"],
    [/jet ?ski|watercraft|boat/i, "jetski"],
    [/motorcycle|bike|bobber|chopper/i, "motorcycle"],
    [/suv/i, "suv"],
    [/pickup|truck|off-road/i, "pickup"],
    [/muscle/i, "muscle"],
    [/sport|coupe|tuner|supercar/i, "sports"],
  ],
};

const matchClass = (kind: RewardKind, texts: (string | undefined)[]) => {
  const rules = classRules[kind] ?? [];
  return texts
    .filter((text) => text !== undefined)
    .map((text) => rules.find(([pattern]) => pattern.test(text))?.[1])
    .find((icon) => icon !== undefined);
};

const isClassStat = (label: string) => /^class$/i.test(label.trim());

export const classOf = (reward: Reward) => reward.stats?.find((stat) => isClassStat(stat.label))?.value;

export const teaserIcon = (reward: Reward) => matchClass(reward.kind, [reward.teaser]) ?? rewardKindIcons[reward.kind];

export const itemIcon = (reward: Reward) =>
  matchClass(reward.kind, [classOf(reward), reward.name, reward.teaser]) ?? rewardKindIcons[reward.kind];

const ratio = /^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/;

export const statRows = (reward: Reward) =>
  (reward.stats ?? [])
    .filter((stat) => !isClassStat(stat.label))
    .map((stat) => {
      const [, value, max] = stat.value.match(ratio) ?? [];
      const scale = Number(max);
      return value && scale > 0
        ? { label: stat.label, text: value, max, percent: Math.min(100, (Number(value) / scale) * 100) }
        : { label: stat.label, text: stat.value, max: null, percent: null };
    });

const manifest: Record<string, unknown> = itemImages;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const text = (value: unknown) => (typeof value === "string" && value.trim() ? value : null);

export const imageNamed = (name: string) => {
  const found = manifest[name];
  const src = text(isRecord(found) ? found.src : found);
  if (!src) return null;
  const details = isRecord(found) ? found : {};
  return {
    src,
    alt: text(details.alt) ?? name,
    credit: text(details.credit),
    sourceUrl: text(details.sourceUrl),
  };
};

export const itemImage = (reward: Reward) => imageNamed(reward.name);

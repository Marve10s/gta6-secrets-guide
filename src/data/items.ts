import { lastChapter, startChapter, storyChapters } from "../scripts/guide";
import { regionPath, rewardsFor, secretPath, sortedEntries, sourceLinks, stepsOf, titleOf, whoLabels } from "./catalog";
import { rides, type Ride } from "./extra/rides";
import type { IconName } from "./icons";
import { isRecord } from "./loose";
import { regionGuides } from "./regions";
import rideStatsJson from "./ride-stats.json";
import type { Reward, RewardKind } from "./rewards";
import type { Entry } from "./types";
import { upgradeNote } from "./upgrades";
import { accessFor, keyClonerLevel, ruleSentence, trackerLevel, untrackedLevel, vehicleRules } from "./vehicle-access";
import { classOf, imageNamed, itemIcon } from "./visuals";

export type CategoryId =
  | "cars"
  | "motorcycles"
  | "boats-aircraft"
  | "weapons"
  | "boosts"
  | "cash"
  | "clothing"
  | "unlocks";

type CategoryDef = {
  id: CategoryId;
  title: string;
  one: string;
  many: string;
  icon: IconName;
  kind: RewardKind;
  stats: "vehicle" | "weapon" | null;
  cover: string | null;
  lede: string;
};

const categoryDefs: CategoryDef[] = [
  {
    id: "cars",
    title: "Cars",
    one: "car",
    many: "cars",
    icon: "sports",
    kind: "vehicle",
    stats: "vehicle",
    cover: "Invetero Spiderweb Coquette",
    lede: "Every special car in Leonida. Most are parked on the map, a few are prizes. Open one to see where it is, how to take it and whether you can keep it.",
  },
  {
    id: "motorcycles",
    title: "Motorcycles and bikes",
    one: "bike",
    many: "bikes",
    icon: "motorcycle",
    kind: "vehicle",
    stats: "vehicle",
    cover: "Western Peacock Sovereign",
    lede: "Every special motorcycle, quad and bicycle in Leonida. Open one to see where it is, how to take it and whether you can keep it.",
  },
  {
    id: "boats-aircraft",
    title: "Boats and aircraft",
    one: "vehicle",
    many: "boats and aircraft",
    icon: "boat",
    kind: "vehicle",
    stats: "vehicle",
    cover: "Lure Predator L35P",
    lede: "Every special boat, jet ski, plane and helicopter in Leonida. Open one to see where it is and whether you can keep it.",
  },
  {
    id: "weapons",
    title: "Weapons",
    one: "weapon",
    many: "weapons",
    icon: "rifle",
    kind: "weapon",
    stats: "weapon",
    cover: "Crabshack VF5",
    lede: "Every special weapon hidden in Leonida. Open one to see how to get it and how good it is.",
  },
  {
    id: "boosts",
    title: "Stat boosts",
    one: "stat boost",
    many: "stat boosts",
    icon: "boost",
    kind: "boost",
    stats: null,
    cover: null,
    lede: "Every secret that raises Health, Stamina or Focus. Open one to see how to get it.",
  },
  {
    id: "cash",
    title: "Cash",
    one: "payout",
    many: "payouts",
    icon: "cash",
    kind: "cash",
    stats: null,
    cover: null,
    lede: "Every secret that pays cash or gives you something to sell. Open one to see how much and how to get it.",
  },
  {
    id: "clothing",
    title: "Clothing and tattoos",
    one: "item",
    many: "items",
    icon: "wearable",
    kind: "wearable",
    stats: null,
    cover: null,
    lede: "Every special outfit, accessory and tattoo you can earn. Open one to see how to get it.",
  },
  {
    id: "unlocks",
    title: "World unlocks",
    one: "unlock",
    many: "unlocks",
    icon: "unlock",
    kind: "unlock",
    stats: null,
    cover: null,
    lede: "Secrets that change the world: radio stations, endings, trophies and more. Open one to see how to get it.",
  },
];

type Group = { id: string; label: string; one: string; icon: IconName; category: CategoryId };
type MatchedGroup = Group & { match: RegExp; classes?: Record<string, IconName> };

const vehicleGroups: MatchedGroup[] = [
  { id: "super", label: "Supercars", one: "Supercar", icon: "sports", category: "cars", match: /supercar/i, classes: { Supercar: "sports" } },
  {
    id: "sports",
    label: "Sports cars",
    one: "Sports car",
    icon: "sports",
    category: "cars",
    match: /sport|coupe|tuner/i,
    classes: { "Sports car": "sports" },
  },
  {
    id: "muscle",
    label: "Muscle and classics",
    one: "Muscle car",
    icon: "muscle",
    category: "cars",
    match: /muscle|classic|lowrider/i,
    classes: { "Muscle car": "muscle", "Classic car": "muscle", Lowrider: "muscle" },
  },
  {
    id: "sedan",
    label: "Sedans and wagons",
    one: "Sedan",
    icon: "sedan",
    category: "cars",
    match: /sedan|hatch|wagon/i,
    classes: { Sedan: "sedan", "Luxury car": "sedan", Hatchback: "sedan", "Station wagon": "sedan", Wagon: "sedan" },
  },
  {
    id: "offroad",
    label: "SUVs and buggies",
    one: "SUV",
    icon: "suv",
    category: "cars",
    match: /suv|buggy/i,
    classes: { SUV: "suv", Buggy: "suv" },
  },
  {
    id: "pickup",
    label: "Pickups and trucks",
    one: "Pickup",
    icon: "pickup",
    category: "cars",
    match: /pickup|truck/i,
    classes: { Pickup: "pickup", "Monster truck": "pickup", Truck: "truck" },
  },
  { id: "van", label: "Vans", one: "Van", icon: "van", category: "cars", match: /\bvan\b/i, classes: { Van: "van" } },
  {
    id: "golfcart",
    label: "Golf carts",
    one: "Golf cart",
    icon: "golfcart",
    category: "cars",
    match: /golf/i,
    classes: { "Golf cart": "golfcart" },
  },
  { id: "military", label: "Military", one: "Military vehicle", icon: "military", category: "cars", match: /military|tank|armou?red/i },
  {
    id: "motorcycle",
    label: "Motorcycles",
    one: "Motorcycle",
    icon: "motorcycle",
    category: "motorcycles",
    match: /motorcycle|bobber|chopper/i,
    classes: { Motorcycle: "motorcycle" },
  },
  {
    id: "quad",
    label: "Quad bikes",
    one: "Quad bike",
    icon: "motorcycle",
    category: "motorcycles",
    match: /quad/i,
    classes: { "Quad bike": "motorcycle" },
  },
  {
    id: "bicycle",
    label: "Bicycles",
    one: "Bicycle",
    icon: "bicycle",
    category: "motorcycles",
    match: /bicycle|bmx/i,
    classes: { Bicycle: "bicycle" },
  },
  { id: "jetski", label: "Jet skis", one: "Jet ski", icon: "jetski", category: "boats-aircraft", match: /jet ?ski/i, classes: { "Jet ski": "jetski" } },
  { id: "boat", label: "Boats", one: "Boat", icon: "boat", category: "boats-aircraft", match: /boat/i, classes: { Boat: "boat" } },
  { id: "plane", label: "Planes", one: "Plane", icon: "plane", category: "boats-aircraft", match: /plane/i, classes: { Plane: "plane" } },
  {
    id: "helicopter",
    label: "Helicopters",
    one: "Helicopter",
    icon: "helicopter",
    category: "boats-aircraft",
    match: /helicopter/i,
    classes: { Helicopter: "helicopter" },
  },
];

const otherVehicles: Group = { id: "other", label: "Other", one: "Vehicle", icon: "vehicle", category: "cars" };

const weaponGroups: MatchedGroup[] = [
  { id: "shotgun", label: "Shotguns", one: "Shotgun", icon: "shotgun", category: "weapons", match: /shotgun/i },
  { id: "smg", label: "SMGs", one: "SMG", icon: "smg", category: "weapons", match: /smg|submachine/i },
  { id: "sniper", label: "Snipers", one: "Sniper rifle", icon: "sniper", category: "weapons", match: /sniper|marksman/i },
  { id: "heavy", label: "Heavy", one: "Heavy weapon", icon: "weapon", category: "weapons", match: /launcher|machine gun|lmg/i },
  { id: "pistol", label: "Pistols", one: "Pistol", icon: "pistol", category: "weapons", match: /pistol|handgun|revolver/i },
  { id: "rifle", label: "Rifles", one: "Rifle", icon: "rifle", category: "weapons", match: /rifle|carbine/i },
  { id: "knife", label: "Knives", one: "Knife", icon: "knife", category: "weapons", match: /knife|blade|machete|dagger/i },
];

const otherWeapons: Group = { id: "other", label: "Other", one: "Weapon", icon: "weapon", category: "weapons" };

const plainGroups: Record<Exclude<RewardKind, "weapon" | "vehicle" | "none">, { groups: MatchedGroup[]; other: Group }> = {
  boost: {
    groups: [
      { id: "permanent", label: "Permanent", one: "Permanent boost", icon: "boost", category: "boosts", match: /permanent|\bmax\b/i },
      { id: "temporary", label: "Temporary", one: "Temporary boost", icon: "boost", category: "boosts", match: /temporary|top-up/i },
    ],
    other: { id: "other", label: "Other boosts", one: "Stat boost", icon: "boost", category: "boosts" },
  },
  cash: {
    groups: [
      {
        id: "valuables",
        label: "Things to sell",
        one: "Something to sell",
        icon: "loot",
        category: "cash",
        match: /valuable|loot|watch|meteorite|cocaine|narcotic|contraband|sell|goods/i,
      },
    ],
    other: { id: "cash", label: "Cash", one: "Cash", icon: "cash", category: "cash" },
  },
  wearable: {
    groups: [
      { id: "clothes", label: "Clothing", one: "Clothing", icon: "wearable", category: "clothing", match: /shirt|cap\b|coverall|mask|outfit/i },
      { id: "tattoo", label: "Tattoos", one: "Tattoo", icon: "wearable", category: "clothing", match: /tattoo/i },
    ],
    other: { id: "accessory", label: "Accessories", one: "Accessory", icon: "wearable", category: "clothing" },
  },
  unlock: {
    groups: [],
    other: { id: "unlock", label: "World unlocks", one: "World unlock", icon: "unlock", category: "unlocks" },
  },
};

const chipOrder: Record<CategoryId, string[]> = {
  cars: ["super", "sports", "muscle", "sedan", "offroad", "pickup", "van", "golfcart", "military", "other"],
  motorcycles: ["motorcycle", "quad", "bicycle"],
  "boats-aircraft": ["boat", "jetski", "plane", "helicopter"],
  weapons: ["pistol", "smg", "shotgun", "rifle", "sniper", "heavy", "knife", "other"],
  boosts: ["permanent", "temporary", "other"],
  cash: ["cash", "valuables"],
  clothing: ["clothes", "accessory", "tattoo"],
  unlocks: ["unlock"],
};

const groupFor = (groups: MatchedGroup[], other: Group, described: (string | undefined)[]) =>
  described
    .filter((text) => text !== undefined)
    .map((text) => groups.find((group) => group.match.test(text)))
    .find((group) => group !== undefined) ?? other;

type StatRule = { key: string; label: string; match: RegExp };
type Score = { key: string; label: string; value: number | null };

const weaponStats: StatRule[] = [
  { key: "damage", label: "Damage", match: /damage/i },
  { key: "accuracy", label: "Accuracy", match: /accuracy/i },
  { key: "handling", label: "Handling", match: /handling/i },
  { key: "range", label: "Range", match: /range/i },
];

const vehicleStats: StatRule[] = [
  { key: "speed", label: "Speed", match: /^(top )?speed/i },
  { key: "acceleration", label: "Acceleration", match: /^accel/i },
  { key: "handling", label: "Handling", match: /^(road )?handling/i },
  { key: "offroad", label: "Off-road", match: /off-?road/i },
  { key: "strength", label: "Strength", match: /strength|durab/i },
];

const statSets = {
  vehicle: { rules: vehicleStats, overall: ["speed", "acceleration", "handling"], card: ["speed", "acceleration", "handling"] },
  weapon: {
    rules: weaponStats,
    overall: ["damage", "accuracy", "handling", "range"],
    card: ["damage", "accuracy", "handling", "range"],
  },
};

const scale = 10;
const numberPattern = /(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?/;
const round = (value: number) => Math.round(value * 100) / 100;

const statNumber = (value: unknown) => {
  if (typeof value === "number") return Number.isFinite(value) ? round(value) : null;
  if (typeof value !== "string") return null;
  const [, amount, max] = value.match(numberPattern) ?? [];
  if (!amount) return null;
  return round(Number(max) > 0 ? (Number(amount) / Number(max)) * scale : Number(amount));
};

const mean = (values: (number | null)[]) => {
  const known = values.filter((value) => value !== null);
  if (known.length === 0 || known.length < values.length) return null;
  return round(known.reduce((sum, value) => sum + value, 0) / known.length);
};

const scoreRows = (set: (typeof statSets)["vehicle"], read: (rule: StatRule) => number | null): Score[] => {
  const rows = set.rules.map((rule) => ({ key: rule.key, label: rule.label, value: read(rule) }));
  const total = mean(rows.filter((row) => set.overall.includes(row.key)).map((row) => row.value));
  return [{ key: "overall", label: "Overall", value: total }, ...rows];
};

type Origin = {
  source: "parked" | "secret";
  title: string;
  region: string;
  href: string;
  linkLabel: string;
  chapter: number;
  chapterKnown: boolean;
  missable: boolean;
  who: string | null;
  when: string | null;
  where: string | null;
  how: string | null;
  steps: string[];
  note: string | null;
  sources: { url: string; label: string }[];
};

type Draft = {
  id: string;
  name: string;
  teaser: string;
  category: CategoryId;
  group: Group;
  className: string;
  icon: IconName;
  chapter: number;
  scores: Score[];
  extras: { label: string; text: string }[];
  origins: Origin[];
  detail: string | null;
  parkedId: string | null;
  missionReward: boolean;
  canRegister: boolean | null;
  baseModel: boolean;
  statsSource: { url: string; label: string } | null;
};

const slugOf = (name: string) => regionGuides.find((guide) => guide.name === name)?.slug;

const unmapped = rides.filter((ride) => !slugOf(ride.region));
if (unmapped.length > 0) {
  throw new Error(`Add a region guide in src/data/regions.ts for the vehicles: ${unmapped.map((ride) => ride.id).join(", ")}`);
}

const offStory = rides.filter((ride) => !storyChapters.includes(ride.chapter));
if (offStory.length > 0) {
  throw new Error(`Chapters run from 1 to ${lastChapter}. Fix the chapter of: ${offStory.map((ride) => ride.id).join(", ")}`);
}

const savedIds = [...sortedEntries, ...rides].map((item) => item.id);
const repeated = savedIds.filter((id, index) => savedIds.indexOf(id) !== index);
if (repeated.length > 0) {
  throw new Error(`Vehicles and secrets share saved progress, so every id must be unique. Repeated: ${repeated.join(", ")}`);
}

const secretOrigin = (entry: Entry): Origin => ({
  source: "secret",
  title: titleOf(entry),
  region: entry.region,
  href: secretPath(entry),
  linkLabel: "Open the secret page",
  chapter: entry.chapter,
  chapterKnown: true,
  missable: entry.missable,
  who: entry.who === "Either" ? null : whoLabels[entry.who],
  when: /any/i.test(entry.when) ? null : entry.when,
  where: null,
  how: null,
  steps: stepsOf(entry),
  note: null,
  sources: [],
});

const parkedOrigin = (ride: Ride): Origin => ({
  source: "parked",
  title: ride.area === ride.region ? ride.region : `${ride.area}, ${ride.region}`,
  region: ride.region,
  href: `${regionPath(slugOf(ride.region) ?? "")}#items`,
  linkLabel: `See everything in ${ride.region}`,
  chapter: ride.chapter,
  chapterKnown: ride.chapterKnown,
  missable: false,
  who: null,
  when: null,
  where: ride.where,
  how: ride.how,
  steps: [],
  note: ride.note,
  sources: sourceLinks(ride.sources),
});

const extraStats = (reward: Reward, rules: StatRule[]) =>
  (reward.stats ?? [])
    .filter((stat) => !/^class$/i.test(stat.label.trim()) && !rules.some((rule) => rule.match.test(stat.label.trim())))
    .map((stat) => ({ label: stat.label, text: stat.value }));

const registerHint = (detail: string | null) => {
  if (!detail) return null;
  if (/can't register|cannot register|can't be registered/i.test(detail)) return false;
  return /can be registered|register it/i.test(detail) ? true : null;
};

const rewardDraft = (entry: Entry, reward: Reward, index: number): Draft[] => {
  if (reward.kind === "none") return [];
  const described = [classOf(reward), reward.teaser, reward.name];
  const stats = reward.kind === "vehicle" ? statSets.vehicle : reward.kind === "weapon" ? statSets.weapon : null;
  const group =
    reward.kind === "vehicle"
      ? groupFor(vehicleGroups, otherVehicles, described)
      : reward.kind === "weapon"
        ? groupFor(weaponGroups, otherWeapons, [classOf(reward), reward.teaser])
        : groupFor(plainGroups[reward.kind].groups, plainGroups[reward.kind].other, [`${reward.teaser} ${reward.name}`]);
  return [
    {
      id: `${entry.id}-${index}`,
      name: reward.name,
      teaser: reward.teaser,
      category: group.category,
      group,
      className: classOf(reward) ?? group.one,
      icon: stats ? itemIcon(reward) : group.icon,
      chapter: entry.chapter,
      scores: stats
        ? scoreRows(stats, (rule) => statNumber(reward.stats?.find((stat) => rule.match.test(stat.label.trim()))?.value))
        : [],
      extras: stats ? extraStats(reward, stats.rules) : [],
      origins: [secretOrigin(entry)],
      detail: reward.detail,
      parkedId: null,
      missionReward: entry.kind === "side-job",
      canRegister: reward.kind === "vehicle" ? registerHint(reward.detail) : null,
      baseModel: false,
      statsSource: null,
    },
  ];
};

const rideStats: Record<string, unknown> = rideStatsJson;

const rideDraft = (ride: Ride): Draft => {
  const group = vehicleGroups.find((candidate) => candidate.classes && ride.vehicleClass in candidate.classes);
  const found = rideStats[ride.id];
  const raw = isRecord(found) ? found : {};
  const sourceUrl = typeof raw.sourceUrl === "string" && URL.canParse(raw.sourceUrl) ? raw.sourceUrl : null;
  const topSpeed = statNumber(raw.topSpeedMph);
  return {
    id: ride.id,
    name: ride.name,
    teaser: ride.teaser,
    category: group?.category ?? otherVehicles.category,
    group: group ?? otherVehicles,
    className: ride.vehicleClass,
    icon: group?.classes?.[ride.vehicleClass] ?? otherVehicles.icon,
    chapter: ride.chapter,
    scores: scoreRows(statSets.vehicle, (rule) => statNumber(raw[rule.key])),
    extras: topSpeed === null ? [] : [{ label: "Top speed", text: `${topSpeed} mph` }],
    origins: [parkedOrigin(ride)],
    detail: null,
    parkedId: ride.id,
    missionReward: false,
    canRegister: typeof raw.canRegister === "boolean" ? raw.canRegister : null,
    baseModel: typeof raw.basis === "string" && /base|stock|standard/i.test(raw.basis),
    statsSource: sourceUrl ? (sourceLinks([sourceUrl])[0] ?? null) : null,
  };
};

const isRanked = (draft: Draft) => draft.scores.some((score) => score.value !== null);

const mergeSameName = (drafts: Draft[]) =>
  [...new Set(drafts.map((draft) => draft.name))].map((name): Draft => {
    const same = drafts.filter((draft) => draft.name === name);
    const parked = same.find((draft) => draft.parkedId !== null);
    const rated = same.find(isRanked) ?? same[0];
    return {
      ...(parked ?? same[0]),
      chapter: Math.min(...same.map((draft) => draft.chapter)),
      scores: rated.scores,
      extras: rated.extras,
      origins: same.flatMap((draft) => draft.origins),
      detail: same.map((draft) => draft.detail).find((detail) => detail !== null) ?? null,
      canRegister: same.map((draft) => draft.canRegister).find((value) => value !== null) ?? null,
      baseModel: rated.baseModel,
      statsSource: rated.statsSource,
    };
  });

export type Tone = "good" | "tool" | "warn" | "plain";

export type Status = { tone: Tone; icon: IconName; text: string; from?: number; before?: number };

const gated = (chapter: number, reached: number, before: Status, from: Status): Status[] =>
  chapter > Math.max(reached, startChapter) ? [{ ...before, before: chapter }, { ...from, from: chapter }] : [from];

const article = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

const vehicleAccess = (draft: Draft) => {
  const access = accessFor(draft.name);
  const parked = draft.origins.some((origin) => origin.source === "parked");
  const guideText = draft.origins.map((origin) => `${origin.how ?? ""} ${origin.note ?? ""}`).join(" ");
  const lock =
    access?.lock ??
    (/use the key cloner/i.test(guideText)
      ? { text: "Needs a Key Cloner", sure: true, open: false, level: keyClonerLevel() }
      : null);
  const toolChapter = lock?.level?.unlockChapter ?? startChapter;
  const tracker = access?.tracker ?? null;
  const canRegister = access?.canRegister ?? draft.canRegister;
  const trackedLevel = (parked ? access?.keepLevel : trackerLevel(tracker)) ?? null;
  const keepLevel = trackedLevel ?? untrackedLevel();
  const rule = keepLevel?.keep;

  const take: Status[] = !parked
    ? [
        {
          tone: "plain",
          icon: draft.missionReward ? "side-job" : "mystery",
          text: draft.missionReward ? "Mission reward" : "Secret reward",
        },
      ]
    : lock
      ? gated(
          toolChapter,
          draft.chapter,
          { tone: "tool", icon: "key", text: `${lock.text} (you get it in chapter ${toolChapter})` },
          { tone: lock.open ? "good" : "tool", icon: lock.open ? "check" : "key", text: lock.text },
        )
      : [{ tone: "plain", icon: "lock", text: "Security not confirmed" }];

  const tracked: Status[] =
    tracker === null
      ? []
      : tracker === "none"
        ? [{ tone: "good", icon: "check", text: "No tracker" }]
        : [
            {
              tone: "warn",
              icon: "signal",
              text: tracker === "some" ? "Has a tracker" : `Has ${article(tracker)} ${tracker} tracker`,
            },
          ];

  const cantKeep: Status = { tone: "warn", icon: "none", text: "Can't keep it" };
  const canKeep: Status = { tone: "good", icon: "check", text: "Can keep it" };

  const keep: Status[] = (() => {
    if (canRegister === false || rule?.kind === "never") return [cantKeep];
    if (canRegister === null && !trackedLevel) return [{ tone: "plain", icon: "none", text: "Keeping it not confirmed" }];
    if (!rule) return [canKeep];
    if (rule.kind === "depends") return [{ tone: "plain", icon: "none", text: "Keeping it depends on its tracker" }];
    if (rule.kind === "chapter") {
      return gated(rule.chapter, draft.chapter, { ...cantKeep, text: `Can't keep it until chapter ${rule.chapter}` }, canKeep);
    }
    const waiting = { ...cantKeep, text: `Can't keep it until ${rule.condition}` };
    const first = rule.chapters[0];
    return first === undefined
      ? [waiting]
      : gated(first, draft.chapter, { ...cantKeep, text: `Can't keep it until chapter ${rule.chapters.join(" or ")}` }, waiting);
  })();

  const facts = [
    parked && lock && { label: "Getting in", text: `${lock.text}.` },
    parked && lock?.level && { label: "What you need", text: lock.level.need },
    parked && lock?.level && toolChapter > startChapter && { label: "When you get the tool", text: lock.level.unlocks },
    tracker === "none" && { label: "Tracker", text: "No tracker." },
    tracker !== null &&
      tracker !== "none" && {
        label: "Tracker",
        text: trackedLevel ? `${trackedLevel.name}.` : "Has a tracker. Guides don't say which kind.",
      },
    tracker !== null &&
      tracker !== "none" &&
      trackedLevel && { label: "Dealing with the tracker", text: trackedLevel.need },
    tracker === null &&
      trackedLevel && {
        label: "Tracker",
        text: `Not confirmed for this one. Cars with this security usually carry ${article(trackedLevel.name)} ${trackedLevel.name.toLowerCase()}, so plan for one.`,
      },
    canRegister === false && { label: "Keeping it", text: "It can't be registered, so you can't keep it." },
    canRegister !== false &&
      (canRegister === true || trackedLevel) &&
      keepLevel && {
        label: "When you can register it",
        text: keepLevel.registerFrom ?? "No guide shows a way to register it.",
      },
    canRegister !== false &&
      keepLevel?.registerFrom && {
        label: "Cost to register",
        text: access?.registerCost ?? ruleSentence(vehicleRules?.registration, "cost") ?? "",
      },
    access?.sellValue && { label: "Sells for", text: access.sellValue },
  ].flatMap((fact) => (fact && fact.text ? [fact] : []));

  return {
    statuses: [...take, ...tracked, ...keep],
    facts,
    steps: parked ? ((trackedLevel ?? (lock?.sure ? lock.level : null))?.steps ?? []) : [],
    notes: access?.notes ?? [],
    source: access?.source ? (sourceLinks([access.source])[0] ?? null) : null,
    getChapter: parked && lock?.sure ? Math.max(draft.chapter, toolChapter) : draft.chapter,
  };
};

const finish = (draft: Draft) => {
  const def = categoryDefs.find((category) => category.id === draft.category) ?? categoryDefs[0];
  const access = def.stats === "vehicle" ? vehicleAccess(draft) : null;
  const card = def.stats ? statSets[def.stats].card : [];
  const chapterKnown = draft.origins.some((origin) => origin.chapter === draft.chapter && origin.chapterKnown);
  const missable = draft.origins.every((origin) => origin.missable);
  const canBeMissed: Status = { tone: "warn", icon: "missable", text: "Can be missed" };
  const statuses: Status[] = [
    ...(access?.statuses ?? []),
    ...(missable ? [canBeMissed] : []),
    { tone: "plain", icon: "chapter", text: `Chapter ${draft.chapter}` },
  ];
  return {
    ...draft,
    kind: def.kind,
    href: def.stats ? `/items/${draft.category}/${draft.id}/` : `/items/${draft.category}/#${draft.id}`,
    ownPage: def.stats !== null,
    image: imageNamed(draft.name),
    upgrade: upgradeNote(draft.name),
    overall: draft.scores.find((score) => score.key === "overall")?.value ?? null,
    cardScores: draft.scores.filter((score) => score.key === "overall" || card.includes(score.key)),
    moreScores: draft.scores.filter((score) => score.key !== "overall" && !card.includes(score.key)),
    ranked: isRanked(draft),
    chapterKnown,
    getChapter: access?.getChapter ?? draft.chapter,
    statuses,
    access,
  };
};

export type Item = ReturnType<typeof finish>;

const rewardDrafts = sortedEntries.flatMap((entry) =>
  rewardsFor(entry).flatMap((reward, index) => rewardDraft(entry, reward, index)),
);

const rideDrafts = rides.map(rideDraft);

const drafts = [
  ...mergeSameName([...rewardDrafts, ...rideDrafts].filter((draft) => draft.scores.length > 0)),
  ...rewardDrafts.filter((draft) => draft.scores.length === 0),
];

const byDefault = (a: Item, b: Item) =>
  (b.overall ?? -1) - (a.overall ?? -1) || a.chapter - b.chapter || a.name.localeCompare(b.name);

const allItems = drafts.map(finish).sort(byDefault);

const nameSorts = [
  { key: "name", label: "Name, A to Z" },
  { key: "chapter", label: "Earliest chapter first" },
];

export const categories = categoryDefs.map((def) => {
  const items = allItems.filter((item) => item.category === def.id);
  const groups = chipOrder[def.id]
    .map((id) => items.find((item) => item.group.id === id)?.group)
    .filter((group) => group !== undefined)
    .map((group) => ({ ...group, count: items.filter((item) => item.group.id === group.id).length }));
  const open = items.filter((item) => item.chapter <= startChapter && item.image);
  const cover = open.find((item) => item.name === def.cover) ?? open[0] ?? null;
  return {
    ...def,
    path: `/items/${def.id}/`,
    items,
    groups,
    cover: cover?.image ?? null,
    sorts: def.stats
      ? [
          { key: "overall", label: "Best overall first" },
          ...statSets[def.stats].rules.map((rule) => ({ key: rule.key, label: `Best ${rule.label.toLowerCase()} first` })),
          ...nameSorts,
        ]
      : [{ key: "chapter", label: "Earliest chapter first" }, { key: "name", label: "Name, A to Z" }],
    laterChapters: storyChapters
      .filter((chapter) => chapter > startChapter)
      .map((chapter) => ({ chapter, items: items.filter((item) => item.chapter === chapter) }))
      .filter((later) => later.items.length > 0),
  };
});

export type Category = (typeof categories)[number];

export const itemsPath = "/items/";

export const itemPages = categories.flatMap((category) =>
  category.items.filter((item) => item.ownPage).map((item) => ({ category, item })),
);

export const regionItems = (region: string) =>
  categories
    .map((category) => {
      const found = category.items.flatMap((item) => {
        const here = item.origins.filter((origin) => origin.region === region);
        return here.length > 0 ? [{ item, chapter: Math.min(...here.map((origin) => origin.chapter)) }] : [];
      });
      return {
        category,
        found,
        later: storyChapters
          .filter((chapter) => chapter > startChapter)
          .map((chapter) => ({ chapter, count: found.filter((entry) => entry.chapter === chapter).length }))
          .filter((later) => later.count > 0),
      };
    })
    .filter(({ found }) => found.length > 0);

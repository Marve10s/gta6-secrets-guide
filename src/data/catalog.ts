import { finishedChapter, lastChapter, startChapter, storyChapters } from "../scripts/guide";
import { entries } from "./entries";
import { plain } from "./plain";
import { regionGuides } from "./regions";
import { rewardKindLabels, rewards, type RewardKind } from "./rewards";
import type { Entry, Kind } from "./types";
import { kindIcons } from "./visuals";

export const siteTitle = "Off the Map";

export type Section = "home" | "regions" | "items";

export const whoLabels = {
  Lucia: "Lucia only",
  Jason: "Jason only",
  Either: "Lucia or Jason",
  Both: "Needs both",
};

const unmapped = entries.filter((entry) => !regionGuides.some((guide) => guide.name === entry.region));
if (unmapped.length > 0) {
  throw new Error(`Add a region guide in src/data/regions.ts for: ${unmapped.map((entry) => entry.region).join(", ")}`);
}

const unrewarded = entries.filter((entry) => !rewards[entry.id]?.length);
if (unrewarded.length > 0) {
  throw new Error(`Add rewards in src/data/rewards.ts for: ${unrewarded.map((entry) => entry.id).join(", ")}`);
}

const offStory = entries.filter((entry) => !storyChapters.includes(entry.chapter));
if (offStory.length > 0) {
  throw new Error(`Chapters run from 1 to ${lastChapter}. Fix the chapter of: ${offStory.map((entry) => entry.id).join(", ")}`);
}

export const titleOf = (entry: Entry) => plain[entry.id]?.title ?? entry.codename;

export const stepsOf = (entry: Entry) => plain[entry.id]?.steps ?? [entry.where, ...entry.how];

export const sortedEntries = [...entries].sort(
  (a, b) => a.chapter - b.chapter || titleOf(a).localeCompare(titleOf(b)),
);

export const rewardsFor = (entry: Entry) => rewards[entry.id];

export const regions = regionGuides
  .map((guide) => ({ guide, items: sortedEntries.filter((entry) => entry.region === guide.name) }))
  .filter(({ items }) => items.length > 0);

export const regionOf = (entry: Entry) => {
  const region = regions.find(({ guide }) => guide.name === entry.region);
  if (!region) throw new Error(`No region page for ${entry.region}`);
  return region;
};

export const prizeLabels = { ...rewardKindLabels, none: "No real prize" };

export const statKinds: RewardKind[] = ["boost", "weapon", "vehicle"];

export const chapterOptions = [
  ...storyChapters.map((chapter) => ({ value: chapter, label: `Chapter ${chapter}` })),
  { value: finishedChapter, label: "Story finished" },
];

export const byChapter = (items: Entry[]) =>
  storyChapters
    .map((chapter) => ({ chapter, items: items.filter((entry) => entry.chapter === chapter) }))
    .filter((group) => group.items.length > 0);

export const tallyCounts = (items: { chapter: number }[]) => {
  const open = items.filter((item) => item.chapter <= startChapter).length;
  return { open, later: items.length - open };
};

const kindOrder: Kind[] = ["side-job", "mystery", "ride", "loot"];

const kindFilterLabels: Record<Kind, string> = {
  "side-job": "Side jobs",
  mystery: "Mysteries",
  ride: "Vehicles to win",
  loot: "Loot",
};

export const kindFilters = (items: Entry[]) =>
  kindOrder
    .filter((kind) => items.some((entry) => entry.kind === kind))
    .map((kind) => ({
      value: kind,
      label: kindFilterLabels[kind],
      icon: kindIcons[kind],
      count: items.filter((entry) => entry.kind === kind && entry.chapter <= startChapter).length,
    }));

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const sourceLinks = (urls: string[]) => {
  const hosts = urls.map(hostOf);
  return urls.map((url, index) => {
    const repeated = hosts.filter((host) => host === hosts[index]).length > 1;
    const nth = hosts.slice(0, index + 1).filter((host) => host === hosts[index]).length;
    return { url, label: repeated ? `${hosts[index]} (${nth})` : hosts[index] };
  });
};

export const secretPath = (entry: Entry) => `/secrets/${entry.id}/`;
export const regionPath = (slug: string) => `/regions/${slug}/`;

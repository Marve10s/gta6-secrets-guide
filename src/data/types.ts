export type Kind = "side-job" | "mystery" | "ride" | "loot";

export type Who = "Lucia" | "Jason" | "Either" | "Both";

export type Entry = {
  id: string;
  codename: string;
  kind: Kind;
  region: string;
  chapter: number;
  who: Who;
  when: string;
  missable: boolean;
  nudge: string;
  where: string;
  how: string[];
  name: string;
  reward: string | null;
  note: string | null;
  sources: string[];
};

export const kindLabels: Record<Kind, string> = {
  "side-job": "Side job",
  mystery: "Mystery",
  ride: "Vehicle to win",
  loot: "Loot",
};

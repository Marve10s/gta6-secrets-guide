import { isRecord, list, texts } from "./loose";
import proofsJson from "./proofs.json";

const text = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);

const confirmWords: Record<string, string> = {
  exists: "that it exists",
  location: "the location",
  steps: "the steps",
  reward: "the reward",
  chapter: "the chapter",
};

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const joined = new Intl.ListFormat("en", { type: "conjunction" });

const dateText = (value: string | null) => {
  const time = value ? Date.parse(value) : Number.NaN;
  return Number.isNaN(time) ? null : day.format(time);
};

const proof = (value: unknown) => {
  if (!isRecord(value)) return null;
  const url = text(value.url);
  const title = text(value.title);
  if (!url || !URL.canParse(url) || !title) return null;
  const site = text(value.site) ?? new URL(url).hostname.replace(/^www\./, "");
  const confirms = texts(value.confirms).flatMap((word) => (confirmWords[word] ? [confirmWords[word]] : []));
  const author = text(value.author);
  const named = author && !site.toLowerCase().includes(author.toLowerCase().replace(/\s+/g, ""));
  const byline = [named ? `${author} on ${site}` : site, dateText(text(value.postedAt))].filter(Boolean).join(", ");
  return { url, title, byline, confirms: confirms.length > 0 ? `Confirms ${joined.format(confirms)}.` : null };
};

const raw: unknown = proofsJson;

const proofs = new Map(
  Object.entries(isRecord(raw) ? raw : {}).map(([id, value]) => [
    id,
    list(value).flatMap((item) => {
      const parsed = proof(item);
      return parsed ? [parsed] : [];
    }),
  ]),
);

export const proofsFor = (id: string) => proofs.get(id) ?? [];

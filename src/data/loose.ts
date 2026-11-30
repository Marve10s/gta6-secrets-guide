export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const list = (value: unknown): unknown[] => {
  if (Array.isArray(value)) return value;
  return value === undefined || value === null ? [] : [value];
};

export const cellText = (value: unknown): string => {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.map(cellText).filter(Boolean).join(", ");
  return "";
};

export const texts = (value: unknown) => list(value).map(cellText).filter(Boolean);

export const urls = (value: unknown) =>
  list(value)
    .map((source) => cellText(isRecord(source) ? (source.url ?? source.sourceUrl ?? source.href) : source))
    .filter((url) => URL.canParse(url));

export const keyLabel = (key: string) => {
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const flag = (value: unknown) => (typeof value === "boolean" ? value : null);

export const money = (value: unknown) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value === 0 ? "Free" : `$${value.toLocaleString("en-US")}`;
  }
  return cellText(value) || null;
};

export const normalName = (name: string) => name.trim().toLowerCase();

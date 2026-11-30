import { secretPath, sortedEntries, titleOf } from "./catalog";
import type { IconName } from "./icons";
import { regionItems, type Item } from "./items";
import locationsJson from "./locations.json";
import { isRecord } from "./loose";
import { regionGuides, type RegionGuide } from "./regions";
import type { Entry } from "./types";
import { kindIcons } from "./visuals";

export const fullMap = {
  src: "/images/map/leonida-map-full.webp",
  width: 2805,
  height: 3840,
  alt: "The official map of the state of Leonida.",
};

type Point = { x: number; y: number };

const publicImages = new Set(
  Object.keys(import.meta.glob("../../public/images/**/*.{webp,avif,jpg,jpeg,png}")).map((file) =>
    file.replace(/^.*\/public\//, "/"),
  ),
);

const text = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);

const fraction = (value: unknown) => (typeof value === "number" && value >= 0 && value <= 1 ? value : null);

const photoPath = (value: unknown) => {
  const file = text(value);
  if (!file) return null;
  const src = `/${file.replace(/^\.?\/?(public\/)?/, "")}`;
  return publicImages.has(src) ? src : null;
};

const isLow = (value: unknown) =>
  typeof value === "number" ? value < 0.5 : typeof value === "string" && /low|approx|rough|guess/i.test(value);

const spot = (value: unknown) => {
  if (!isRecord(value)) return null;
  const x = fraction(value.x);
  const y = fraction(value.y);
  const pin = x !== null && y !== null ? { x, y } : null;
  const photo = photoPath(value.photo);
  if (!pin && !photo) return null;
  const sourceUrl = text(value.sourceUrl);
  const photoSourceUrl = text(value.photoSourceUrl) ?? sourceUrl;
  return {
    pin,
    photo,
    label: text(value.label),
    credit: text(value.credit),
    sourceUrl: sourceUrl && URL.canParse(sourceUrl) ? sourceUrl : null,
    photoCredit: text(value.photoCredit) ?? text(value.credit),
    photoSourceUrl: photoSourceUrl && URL.canParse(photoSourceUrl) ? photoSourceUrl : null,
    approximate: isLow(value.confidence),
  };
};

export type Spot = NonNullable<ReturnType<typeof spot>>;

const rawLocations: unknown = locationsJson;

const spots = new Map(
  Object.entries(isRecord(rawLocations) ? rawLocations : {}).flatMap(([id, value]) => {
    const parsed = spot(value);
    return parsed ? [[id, parsed] as const] : [];
  }),
);

export const spotFor = (id: string | null | undefined) => (id ? (spots.get(id) ?? null) : null);

type Origin = Item["origins"][number];

export const originSpot = (item: Item, origin: Origin) =>
  spotFor(
    origin.source === "parked" ? item.parkedId : sortedEntries.find((entry) => secretPath(entry) === origin.href)?.id,
  );

export const guideNamed = (region: string) => regionGuides.find((guide) => guide.name === region) ?? null;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

const within = (value: number, low: number, high: number) => (high < low ? (low + high) / 2 : clamp(value, low, high));

const middle = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0;

const clusterReach = 0.36 * fullMap.width;

export const nearCluster = <T extends Point>(points: T[]) => {
  const x = middle(points.map((point) => point.x));
  const y = middle(points.map((point) => point.y));
  return points.filter(
    (point) => Math.hypot((point.x - x) * fullMap.width, (point.y - y) * fullMap.height) <= clusterReach,
  );
};

const printed = {
  left: 0.034 * fullMap.width,
  right: 0.968 * fullMap.width,
  top: 0.025 * fullMap.height,
  bottom: 0.975 * fullMap.height,
};

const margin = 0.03 * fullMap.width;

const extent = (points: Point[]) => {
  const xs = points.map((point) => point.x * fullMap.width);
  const ys = points.map((point) => point.y * fullMap.height);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  return {
    centerX: (left + Math.max(...xs)) / 2,
    centerY: (top + Math.max(...ys)) / 2,
    width: Math.max(...xs) - left + margin * 2,
    height: Math.max(...ys) - top + margin * 2,
  };
};

export const spreadAspect = (points: Point[], low: number, high: number) => {
  const box = extent(points);
  return clamp(box.width / box.height, low, high);
};

export const cropAround = (points: Point[], aspect: number, minWidth: number) => {
  const box = extent(points);
  const width = Math.max(minWidth * fullMap.width, box.width, box.height * aspect);
  const height = width / aspect;
  const left = within(box.centerX - width / 2, printed.left, printed.right - width);
  const top = within(box.centerY - height / 2, printed.top, printed.bottom - height);
  return { x0: left / fullMap.width, y0: top / fullMap.height, w: width / fullMap.width, h: height / fullMap.height };
};

export type Crop = ReturnType<typeof cropAround>;

export const short = (value: number) => Number(value.toFixed(4));

export const cropStyle = (crop: Crop, prefix = "") =>
  `--${prefix}x0:${short(crop.x0)};--${prefix}y0:${short(crop.y0)};--${prefix}w:${short(crop.w)};--${prefix}h:${short(crop.h)}`;

export const pointStyle = (point: Point) => `--x:${short(point.x)};--y:${short(point.y)}`;

type RegionPin = Point & {
  id: string;
  kind: "secret" | "vehicle";
  icon: IconName;
  title: string;
  href: string;
  chapter: number;
  approximate: boolean;
};

export const regionPins = (guide: RegionGuide, entries: Entry[]): RegionPin[] => {
  const secrets = entries.flatMap((entry): RegionPin[] => {
    const found = spotFor(entry.id);
    return found?.pin
      ? [
          {
            ...found.pin,
            id: entry.id,
            kind: "secret",
            icon: kindIcons[entry.kind],
            title: titleOf(entry),
            href: secretPath(entry),
            chapter: entry.chapter,
            approximate: found.approximate,
          },
        ]
      : [];
  });
  const parked = regionItems(guide.name)
    .flatMap(({ found }) => found)
    .flatMap(({ item }): RegionPin[] => {
      const origin = item.origins.find((way) => way.source === "parked" && way.region === guide.name);
      const found = origin ? spotFor(item.parkedId) : null;
      return origin && found?.pin
        ? [
            {
              ...found.pin,
              id: item.id,
              kind: "vehicle",
              icon: "vehicle",
              title: item.name,
              href: item.href,
              chapter: origin.chapter,
              approximate: found.approximate,
            },
          ]
        : [];
    });
  return [...secrets, ...parked].sort((a, b) => a.y - b.y || a.x - b.x);
};

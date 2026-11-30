import { rewardsFor, sortedEntries, secretPath } from "./catalog";
import type { Item } from "./items";
import { cropAround, cropStyle, pointStyle, spotFor } from "./locations";
import type { Entry } from "./types";
import { itemImage } from "./visuals";

export const pictureAspect = 16 / 10;

export const entryPicture = (entry: Entry, mapAllowed: boolean) => {
  const spot = spotFor(entry.id);
  if (spot?.photo) return { type: "photo" as const, src: spot.photo };
  const prize = rewardsFor(entry)
    .map(itemImage)
    .find((image) => image !== null);
  if (prize) return { type: "prize" as const, src: prize.src };
  if (mapAllowed && spot?.pin) {
    return {
      type: "map" as const,
      crop: cropStyle(cropAround([spot.pin], pictureAspect, 0.13)),
      point: pointStyle(spot.pin),
      approximate: spot.approximate,
    };
  }
  return null;
};

export type Picture = ReturnType<typeof entryPicture>;

const entryBehind = (item: Item) => {
  const href = item.origins.find((origin) => origin.source === "secret")?.href;
  return href ? sortedEntries.find((entry) => secretPath(entry) === href) : undefined;
};

export const itemPicture = (item: Item): Picture => {
  if (item.image) return { type: "prize", src: item.image.src };
  const spot = spotFor(item.parkedId);
  if (spot?.photo) return { type: "photo", src: spot.photo };
  const entry = entryBehind(item);
  if (entry) return entryPicture(entry, true);
  if (spot?.pin) {
    return {
      type: "map",
      crop: cropStyle(cropAround([spot.pin], pictureAspect, 0.13)),
      point: pointStyle(spot.pin),
      approximate: spot.approximate,
    };
  }
  return null;
};

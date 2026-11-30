# Off the Map: a spoiler-safe GTA 6 secrets guide

**Live site: [off-the-map-five.vercel.app](https://off-the-map-five.vercel.app)**

Off the Map is an unofficial fan guide to the things Grand Theft Auto VI never puts on your map: hidden missions, mysteries, stashes, unique cars and unique weapons across the state of Leonida. Each entry has a map pin, an in-game photo where one exists, the steps, the reward and links to players and guides that confirm it.

The guide only shows what you can reach at your point in the story. You pick your chapter, and everything later stays hidden.

## What is in the guide

- 99 hidden missions, mysteries and stashes, such as Defeat Satan, Kirk's Skunk Ape hunts, Retest Freddie's Defenses and the Scarface motel room
- 160 unique cars, 38 motorcycles and bikes, and 30 boats and aircraft, with where each one is parked, how to take it and whether you can register and keep it
- 56 unique weapons with their stats and where to pick them up
- Stat boosts, cash payouts, clothing, tattoos and world unlocks, each linked to the secret that gives it
- 10 regions: Vice City, South Vice-Dale County, Key Lento and Hamlet, Mariana County, Capri, Port Gellhorn, Lummox County, Leonard County, Out at sea and All over Leonida

Every secret and every vehicle or weapon has its own page, for example [/secrets/satan/](https://off-the-map-five.vercel.app/secrets/satan/). The [sitemap](https://off-the-map-five.vercel.app/sitemap.xml) lists all of them.

## How it avoids spoilers

- The chapter picker hides every secret, vehicle and weapon that opens later in the story.
- Lists use plain titles, such as "Night party in a Port Gellhorn garage". The real mission and item names, the steps and the proof links sit behind a button on each entry.
- Progress and the chosen chapter are saved in the browser's local storage. There are no accounts and no analytics.

A direct link to a secret's own page shows that secret whatever chapter is set, because someone who opens it asked for it by name.

## Built with

- [Astro](https://astro.build) 7, as a fully static site
- TypeScript and plain CSS, with no UI framework
- Astro's client router for page transitions
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

`bun run build` writes the static site to `dist/`, and `bun run check` runs the Astro and TypeScript checks.

## Project layout

| Path | What it holds |
| --- | --- |
| `src/data/entries.ts`, `src/data/extra/` | Every secret: region, chapter, conditions, steps, real name and source links |
| `src/data/plain.json` | The spoiler-safe title and steps shown for each secret |
| `src/data/rewards.ts` | What each secret gives you, with stats |
| `src/data/extra/rides.ts`, `src/data/ride-stats.json` | Unique vehicles parked in the world and their ratings |
| `src/data/locations.json` | Map pins and photos, with a credit and source link for each |
| `src/data/proofs.json` | Player and guide links that confirm each secret |
| `src/pages/` | Home, regions, item lists, and one page per secret, vehicle and weapon |
| `src/pages/peek/` | The detail fragments that open in the slide-in sheet |
| `src/scripts/` | Chapter gating, filters, sorting and the sheet |
| `public/images/` | Screenshots, the map and item pictures, credited in `public/images/CREDITS.md` |

The build stops with a clear error if a secret has no region, no reward or a chapter outside the story.

## Corrections

Guides disagree on some details, and the game changes with patches. If something is wrong, open an issue with a link to a screenshot, a video or a thread that shows it.

## Credits and legal

Off the Map is an unofficial, non-commercial fan project. It is not made by, endorsed by or affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto, Grand Theft Auto VI and Rockstar Games are trademarks of Take-Two Interactive Software, Inc.

All screenshots, the map of Leonida and the Grand Theft Auto VI logo are © Rockstar Games. Location photos were taken by GTABase contributors, Reddit players and guide sites, and each one is credited under the photo and in [public/images/CREDITS.md](public/images/CREDITS.md). None of them has granted a licence. If you own an image and want it removed, open an issue and it will be taken down.

Each secret lists the guides it was checked against.

## Licence

The code and the guide's own text are released under the [MIT licence](LICENSE).

That licence does not cover the images in `public/images/`, the map, the logo, or the title lettering in `src/data/lettering.ts`, which is drawn from the Pricedown typeface by Typodermic Fonts. Those stay with their owners.

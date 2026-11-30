<p align="center">
  <a href="https://gta6-secrets-guide.vercel.app">
    <img src=".github/assets/banner.webp" alt="Never Miss Information, an unofficial GTA 6 secrets guide. The title sits over a collage of Vice City, the Leonida Keys and Mount Kalaga." width="100%" />
  </a>
</p>

<h1 align="center">Never Miss Information</h1>

<p align="center">
  <b>The spoiler-safe GTA 6 secrets guide.</b><br />
  Hidden missions, mysteries, stashes, unique cars and unique weapons in Leonida,<br />
  each with a map pin, a photo, the steps and proof.
</p>

<p align="center">
  <a href="https://gta6-secrets-guide.vercel.app"><img src="https://img.shields.io/badge/open_the_guide-gta6--secrets--guide.vercel.app-ff5fae?style=for-the-badge" alt="Open the guide at gta6-secrets-guide.vercel.app" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/99-hidden_secrets-ffb14d?style=flat-square&labelColor=1b0b2e" alt="99 hidden secrets" />
  <img src="https://img.shields.io/badge/228-unique_vehicles-4fe0e6?style=flat-square&labelColor=1b0b2e" alt="228 unique vehicles" />
  <img src="https://img.shields.io/badge/56-unique_weapons-ff6fb5?style=flat-square&labelColor=1b0b2e" alt="56 unique weapons" />
  <img src="https://img.shields.io/badge/10-regions-c3ee6f?style=flat-square&labelColor=1b0b2e" alt="10 regions" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7-bc52ee?style=flat-square&logo=astro&logoColor=white" alt="Astro 7" />
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Bun-14151a?style=flat-square&logo=bun&logoColor=fbf0df" alt="Bun" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-3da639?style=flat-square" alt="Code under the MIT licence" /></a>
</p>

<p align="center">
  <img src=".github/assets/demo.gif" alt="Opening the Browse panel, jumping to Port Gellhorn, and opening the Defeat Satan secret in the slide-in sheet." width="760" />
</p>

## What is in the guide

The game never puts these on your map. This guide does.

| | |
| --- | --- |
| **99 hidden missions, mysteries and stashes** | Defeat Satan, Kirk's Skunk Ape hunts, Retest Freddie's Defenses, the Scarface motel room and 95 more |
| **228 unique vehicles** | 160 cars, 38 motorcycles and bikes, 30 boats and aircraft, with where each is parked, how to take it and whether you can register and keep it |
| **56 unique weapons** | Stats and the exact pickup spot for each |
| **Every other reward** | Stat boosts, cash payouts, clothing, tattoos and world unlocks, each linked to the secret that gives it |
| **10 regions** | Vice City, South Vice-Dale County, Key Lento and Hamlet, Mariana County, Capri, Port Gellhorn, Lummox County, Leonard County, Out at sea and All over Leonida |

Every secret, vehicle and weapon has its own page, such as [Defeat Satan](https://gta6-secrets-guide.vercel.app/secrets/satan/). The [sitemap](https://gta6-secrets-guide.vercel.app/sitemap.xml) lists every page.

## A look around

<table>
  <tr>
    <td width="50%">
      <img src=".github/assets/missions.webp" alt="Vice City mission grid with a photo, kind and rewards on each card." />
      <p align="center"><b>Pick by picture.</b> Each card shows the spot, the kind of secret and what you win.</p>
    </td>
    <td width="50%">
      <img src=".github/assets/sheet.webp" alt="Detail sheet for a secret, open over the region page." />
      <p align="center"><b>Details without leaving the page.</b> Photo, conditions, rewards, map pin and steps.</p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src=".github/assets/browse.webp" alt="Browse panel with region photos and item kinds." />
      <p align="center"><b>Jump anywhere.</b> Regions and item kinds as pictures, with how many you can reach.</p>
    </td>
    <td width="50%">
      <img src=".github/assets/cars.webp" alt="Unique cars grid with a score badge on each car." />
      <p align="center"><b>Every unique car, ranked.</b> Sort by speed, handling or name, and see what you can keep.</p>
    </td>
  </tr>
</table>

<p align="center">
  <img src=".github/assets/phone-missions.webp" alt="Mission list on a phone." width="230" />
  &nbsp;
  <img src=".github/assets/phone-sheet.webp" alt="Detail sheet on a phone." width="230" />
  &nbsp;
  <img src=".github/assets/phone-browse.webp" alt="Browse panel on a phone." width="230" />
</p>

<p align="center">
  <img src=".github/assets/map.webp" alt="The map of Leonida with a count of secrets on each region." width="100%" />
</p>

## Why the name

"Never Miss Information" is the Weazel News slogan from Grand Theft Auto VI's billboards. It is a pun on misinformation, and it happens to describe a guide to everything you would otherwise drive past.

## How it avoids spoilers

- **You pick your chapter.** Every secret, vehicle and weapon that opens later in the story stays hidden.
- **Plain titles first.** Lists say "Night party in a Port Gellhorn garage". The real mission and item names, the steps and the proof links sit behind a button on each entry.
- **Nothing leaves your browser.** Progress and your chapter are saved in local storage. There are no accounts and no analytics.

A direct link to a secret's own page shows that secret whatever chapter is set, because someone who opens it asked for it by name.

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

The site is a fully static [Astro](https://astro.build) build with TypeScript and plain CSS, and no UI framework. The build stops with a clear error if a secret has no region, no reward or a chapter outside the story.

## Corrections

Guides disagree on some details, and the game changes with patches. If something is wrong, open an issue with a link to a screenshot, a video or a thread that shows it.

## Credits and legal

Never Miss Information is an unofficial, non-commercial fan project. It is not made by, endorsed by or affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto, Grand Theft Auto VI and Rockstar Games are trademarks of Take-Two Interactive Software, Inc.

All screenshots, the map of Leonida and the Grand Theft Auto VI logo are © Rockstar Games. Location photos were taken by GTABase contributors, Reddit players and guide sites, and each one is credited under the photo and in [public/images/CREDITS.md](public/images/CREDITS.md). None of them has granted a licence. If you own an image and want it removed, open an issue and it will be taken down.

Each secret lists the guides it was checked against.

## Licence

The code and the guide's own text are released under the [MIT licence](LICENSE).

That licence does not cover the images in `public/images/` and `.github/assets/`, the map, the logo, or the title lettering in `src/data/lettering.ts`, which is drawn from the Pricedown typeface by Typodermic Fonts. Those stay with their owners.

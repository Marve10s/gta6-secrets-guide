# Image and font credits

Never Miss Information is an unofficial, non-commercial fan guide. It is not made by, endorsed by or affiliated with Rockstar Games or Take-Two Interactive. Every image here was downloaded on 2026-11-29 and is stored locally. Nothing is hotlinked.

## Terms

**Rockstar Games material.** All screenshots, the map of Leonida and the Grand Theft Auto VI logo are © Rockstar Games, published by Rockstar on [rockstargames.com/VI](https://www.rockstargames.com/VI) and its [downloads page](https://www.rockstargames.com/VI/downloads). They are used under Rockstar's [Policy on posting copyrighted Rockstar Games material](https://support.rockstargames.com/articles/7bNaeoMFTV0iUDGhStTXvz/policy-on-posting-copyrighted-material). As summarised in search results on 2026-11-29, Take-Two generally does not object to fans using its material for non-commercial purposes that do not spoil the plot, and it can ask for anything to be removed at any time. The policy page itself timed out when this file was written, so read it before making the site public. This is a tolerance policy, not a licence. Keep the site free of ads, sales and sponsorship, and take an image down if Rockstar or Take-Two asks.

**Pricedown.** The title, region names and page titles are drawn with Pricedown Black by Ray Larabie, © Typodermic Fonts Inc., from the free download at [dafont.com/pricedown.font](https://www.dafont.com/pricedown.font) under the Typodermic Desktop EULA 2026 (guide v260817). That licence covers fixed lettering exported as outlined SVG. It does not cover webfonts or any other way of serving the font from a website, including a font CDN, so the font file is not in this project and is not loaded by the page. The outlines live in `src/data/lettering.ts`. A [webfont licence from MyFonts](https://www.myfonts.com/collections/pricedown-font-typodermic) is needed before Pricedown can be used as live text.

To redraw the lettering after adding a region or a page title, download the font, then run the command below. Region names are read from `src/data/entries.ts`. Every other title is passed as an argument, so add new ones to the end:

```sh
uv run --no-project --with fonttools --with uharfbuzz python scripts/make-lettering.py "path/to/Pricedown Bl.otf" src/data/entries.ts src/data/lettering.ts "Never Miss Information" "Regions" "What you can get" "Cars" "Motorcycles and bikes" "Boats and aircraft" "Weapons" "Stat boosts" "Cash" "Clothing and tattoos" "World unlocks"
```

**Overpass.** Body text is Overpass, an open-source typeface sponsored by Red Hat, loaded from Google Fonts under the SIL Open Font License 1.1.

## Screenshots

Source archive: `GTAVI_Screenshots.zip` from the official downloads page (`https://media-rockstargames-com.akamaized.net/VI/downloads/screenshots/GTAVI_Screenshots.zip`). Each file was resized and converted to WebP. Nothing else was changed. Only scenery was chosen, with no story scenes.

| File | Original file in the archive | Shows |
| --- | --- | --- |
| `hero-vice-city-sign.webp` | `Places/Vice City/Vice_City_01.jpg` | The Vice City sign at dusk |
| `hero-gas-station.webp` | `Places/Vice City/Vice_City_22.jpg` | A neon gas station in Vice City |
| `hero-bayfront-towers.webp` | `Places/Vice City/Vice_City_10.jpg` | Twin towers on the Vice City waterfront |
| `hero-helicopter.webp` | `Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_02.jpg` | A helicopter over wooded hills |
| `hero-airboat.webp` | `Places/Grassrivers/Grassrivers_03.jpg` | An airboat from above |
| `hero-iguana.webp` | `Places/Leonida Keys/Leonida_Keys_06.jpg` | An iguana in the Leonida Keys |
| `region-vice-city.webp` | `Places/Vice City/Vice_City_27.jpg` | Downtown Vice City at night |
| `region-leonida-keys.webp` | `Places/Leonida Keys/Leonida_Keys_01.jpg` | A seaplane over the Leonida Keys |
| `region-grassrivers.webp` | `Places/Grassrivers/Grassrivers_05.jpg` | A dock in the Grassrivers swamp |
| `region-port-gellhorn.webp` | `Places/Port Gellhorn/Port_Gellhorn_06.jpg` | Port Gellhorn at sunset |
| `region-mount-kalaga.webp` | `Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_05.jpg` | Wildlife at a forest stream |
| `region-out-at-sea.webp` | `Places/Leonida Keys/Leonida_Keys_04.jpg` | Divers and a turtle on a reef |
| `region-leonida-highway.webp` | `Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_04.jpg` | A highway through a rock cutting |

## Map of Leonida

Source: the "Leonida Map & Cover Art Poster" on the official downloads page (`https://www.rockstargames.com/VI/_next/static/media/Leonida_Map_Poster.08ir77j-.26ny.jpg`, 2805 × 3840). This is Rockstar's own map of the state, so no community map was needed.

| File | Change |
| --- | --- |
| `map/leonida-map-full.webp` | Whole poster at full size, converted to WebP |
| `map/leonida-map.webp` | Whole poster resized to 1300 px wide |
| `map/vice-city.webp`, `map/south-vice-dale.webp`, `map/key-lento-hamlet.webp`, `map/mariana-county.webp`, `map/capri.webp`, `map/port-gellhorn.webp`, `map/lummox-county.webp`, `map/leonard-county.webp`, `map/out-at-sea.webp`, `map/all-over-leonida.webp` | Crops of the poster around each region, resized |

The count badges and pins on the map are drawn by the page. Pin positions come from GTABase's interactive map, matched to the official Leonida map (see Location photos below).

## Logo

| File | Source | Change |
| --- | --- | --- |
| `gta-vi-logo.png` | `https://www.rockstargames.com/VI/_next/static/media/vi.0hxa9~pf214xe.png` (807 × 540) | None. This is the file as Rockstar published it |

Grand Theft Auto, the Grand Theft Auto VI logo and Rockstar Games are trademarks of Take-Two Interactive Software, Inc.

## Reward items

In-game renders of Grand Theft Auto VI weapons and vehicles, © Rockstar Games, downloaded on 2026-11-29 from the item pages on [GTABase](https://www.gtabase.com/gta-6/). Each image was resized to 800 px on the long side and converted to WebP. Nothing else was changed. The same Rockstar tolerance policy described under Terms applies. Nothing is hotlinked.

| File | Source page |
| --- | --- |
| `items/hellspawn-comshot-12.webp` | [Hellspawn Comshot 12](https://www.gtabase.com/gta-6/weapons/hellspawn-comshot-12) |
| `items/island-poacher-ff-50.webp` | [Island Poacher FF-50](https://www.gtabase.com/gta-6/weapons/island-poacher-ff-50) |
| `items/furry-dw-9.webp` | [Furry DW-9](https://www.gtabase.com/gta-6/weapons/furry-dw-9) |
| `items/russos-1922-pistol.webp` | [Russo's 1922 Pistol](https://www.gtabase.com/gta-6/weapons/russos-1992) |
| `items/cold-war-556-assault-rifle.webp` | [Cold War 556 Assault Rifle](https://www.gtabase.com/gta-6/weapons/cold-war-556) |
| `items/crabshack-vf5.webp` | [Crabshack VF5](https://www.gtabase.com/gta-6/weapons/crabshack-vf5) |
| `items/cursed-knife.webp` | [Cursed Knife](https://www.gtabase.com/gta-6/weapons/cursed-knife) |
| `items/tallaloko-knife.webp` | [Tallaloko Knife](https://www.gtabase.com/gta-6/weapons/tallaloko-knife) |
| `items/guardian-es18.webp` | [Guardian ES18](https://www.gtabase.com/gta-6/weapons/the-guardian-es18) |
| `items/cpd-moreland-850.webp` | [CPD Moreland 850](https://www.gtabase.com/gta-6/weapons/cpd-moreland-850) |
| `items/freddies-dubsta.webp` | [Freddie's Dubsta](https://www.gtabase.com/gta-6/vehicles/freddies-dubsta) |
| `items/audacity-sandking.webp` | [AudaCity Sandking](https://www.gtabase.com/gta-6/vehicles/audacity-sandking) |
| `items/hauners-ridgway-tank.webp` | [Hauners Ridgway tank](https://www.gtabase.com/gta-6/vehicles/ridgway) |
| `items/bravado-driveshaft-gauntlet.webp` | [Bravado DriveShaft Gauntlet](https://www.gtabase.com/gta-6/vehicles/driveshaft-gauntlet) |
| `items/maibatsu-penumbra-ff.webp` | [Maibatsu Penumbra FF](https://www.gtabase.com/gta-6/vehicles/penumbra-paul-walker-tribute) |
| `items/pfister-growler-pink.webp` | [Pfister Growler (pink)](https://www.gtabase.com/gta-6/vehicles/vanessas-growler) |
| `items/western-malibu-zombie-bobber.webp` | [Western Malibu Zombie Bobber](https://www.gtabase.com/gta-6/vehicles/malibu-zombie-bobber) |
| `items/jet-ski.webp` | [Jet ski](https://www.gtabase.com/gta-6/vehicles/seashark) |
| `items/lure-predator-l35p.webp` | [Lure Predator L35P](https://www.gtabase.com/vehicles/gta-6/lure-predator-l35p) |
| `items/hawk-and-little-knife.webp` | [Knife](https://www.gtabase.com/gta-6/weapons/knife) |
| `items/little-friend-w-10.webp` | [Little Friend W-10](https://www.gtabase.com/gta-6/weapons/little-friend-w-10) |
| `items/conspiracist-type-9.webp` | [Conspiracist Type 9](https://www.gtabase.com/gta-6/weapons/conspiracist-type-9) |
| `items/hauners-h-at-launcher.webp` | [Hauners H-AT Launcher](https://www.gtabase.com/gta-6/weapons/rpg-rocket-launcher) |
| `items/scrapper-vf5c.webp` | [Scrapper VF5C](https://www.gtabase.com/gta-6/weapons/scrapper-vf5c) |
| `items/vapid-firebug-dominator.webp` | [Vapid Firebug Dominator](https://www.gtabase.com/gta-6/vehicles/firebug-dominator) |
| `items/throttler-verro.webp` | [Throttler Verro](https://www.gtabase.com/gta-6/weapons/throttler-verro) |
| `items/ride-free-hl-38.webp` | [Ride Free H&L .38](https://www.gtabase.com/gta-6/weapons/ride-free-h-l-38) |
| `items/lcc-monarch-avarus.webp` | [LCC Monarch Avarus](https://www.gtabase.com/gta-6/vehicles/monarch-avarus) |
| `items/la-polilla-negra-vf-g1.webp` | [La Polilla Negra VF-G1](https://www.gtabase.com/gta-6/weapons/la-polilla-negra-vf-g1) |
| `items/san4san-kz-59.webp` | [San4San KZ-59](https://www.gtabase.com/gta-6/weapons/san4san-kz-59) |
| `items/guardia-brothers-fra.webp` | [Guardia Brothers FRA](https://www.gtabase.com/gta-6/weapons/guardia-brothers-fra) |
| `items/grx-556.webp` | [GRX 556](https://www.gtabase.com/gta-6/weapons/grx-556) |
| `items/black-eagle-import-kalinga-50.webp` | [Black Eagle Import Kalinga .50](https://www.gtabase.com/gta-6/weapons/black-eagle-import-kalinga) |
| `items/black-eagle-import-m306-tmr.webp` | [Black Eagle Import M306 TMR](https://www.gtabase.com/gta-6/weapons/black-eagle-import-m306-tmr) |
| `items/cockroach-xtreme-556.webp` | [Cockroach Xtreme 556](https://www.gtabase.com/gta-6/weapons/cockroach-xtreme-556) |
| `items/deever-tech-glr40.webp` | [Deever Tech GLR40](https://www.gtabase.com/weapons/gta-6/grenade-launcher) |
| `items/couch-potato-mustang-357.webp` | [Couch Potato Mustang .357](https://www.gtabase.com/gta-6/weapons/couch-potato-mustang-357) |
| `items/assassin-nipper-38.webp` | [Assassin Nipper .38](https://www.gtabase.com/gta-6/weapons/assassin-nipper-38) |
| `items/smuggler-gorse-425.webp` | [Smuggler Gorse 425](https://www.gtabase.com/gta-6/weapons/smuggler-gorse-425) |
| `items/drug-mule-kz-59.webp` | [Drug Mule KZ-59](https://www.gtabase.com/gta-6/weapons/drug-mule-kz-59) |
| `items/turnt-nipper-38.webp` | [Turnt Nipper .38](https://www.gtabase.com/gta-6/weapons/turnt-nipper-38) |
| `items/shrewsbury-sm-69.webp` | [Shrewsbury SM-69](https://www.gtabase.com/gta-6/weapons/sm-69) |
| `items/gun-nut-sms-01.webp` | [Gun Nut SMS-01](https://www.gtabase.com/gta-6/weapons/gun-nut-sms-01) |
| `items/kingfishers-laird-350.webp` | [Kingfishers Laird 350](https://www.gtabase.com/gta-6/weapons/kingfishers-laird-350) |
| `items/cruel-huntsmans-sm-69.webp` | [Cruel Huntsman's SM-69](https://www.gtabase.com/gta-6/weapons/cruel-huntsmans-sm-69) |
| `items/swamp-bait-akulus.webp` | [Swamp Bait Akulus](https://www.gtabase.com/gta-6/weapons/swamp-bait-akulus) |
| `items/kingfishers-w-22.webp` | [Kingfishers W-22](https://www.gtabase.com/gta-6/weapons/kingfishers-w-22) |
| `items/hostile-super400.webp` | [Hostile Super400](https://www.gtabase.com/gta-6/weapons/hostile-super400) |
| `items/chronic-vatra.webp` | [Chronic Vatra](https://www.gtabase.com/gta-6/weapons/chronic-vatra) |
| `items/la-polilla-negra-kz-59.webp` | [La Polilla Negra KZ-59](https://www.gtabase.com/gta-6/weapons/la-polilla-negra-kz-59) |
| `items/ptt-youngin-k17.webp` | [PTT Youngin$ K17](https://www.gtabase.com/gta-6/weapons/ptt-youngin-k17) |
| `items/san4san-k17.webp` | [San4San K17](https://www.gtabase.com/gta-6/weapons/san4san-k17) |
| `items/chromium-w-10.webp` | [Chromium W-10](https://www.gtabase.com/gta-6/weapons/chromium-w-10) |
| `items/kingpin-heathen.webp` | [Kingpin Heathen](https://www.gtabase.com/gta-6/weapons/kingpin-heathen) |
| `items/final-chapter-kvga-12.webp` | [Final Chapter KVGA-12](https://www.gtabase.com/gta-6/weapons/final-chapter-kvga-12) |
| `items/final-chapter-shortstraw.webp` | [Final Chapter Shortstraw](https://www.gtabase.com/gta-6/weapons/final-chapter-shortstraw) |
| `items/redneck-w-22.webp` | [Redneck W-22](https://www.gtabase.com/gta-6/weapons/redneck-w-22) |
| `items/marthas-1922-pistol.webp` | [Martha's 1922 Pistol](https://www.gtabase.com/gta-6/weapons/marthas-1992) |
| `items/lyles-hl-38.webp` | [Lyle's H&L .38](https://www.gtabase.com/gta-6/weapons/lyles-h-l-38) |
| `items/brainwasher-1922.webp` | [Brainwasher 1922](https://www.gtabase.com/gta-6/weapons/brainwasher-1992) |
| `items/ride-nancys-crawler.webp` | [Nancy's Crawler](https://www.gtabase.com/gta-6/vehicles/nancys-crawler) |
| `items/ride-declasse-ghosts-exposed-parkland.webp` | [Declasse Ghosts Exposed Parkland](https://www.gtabase.com/gta-6/vehicles/ghosts-exposed-parkland) |
| `items/ride-bravado-banshee-capital-offense-showroom.webp` | [Bravado Banshee (Capital Offense showroom)](https://www.gtabase.com/gta-6/vehicles/banshee) |
| `items/ride-invetero-spiderweb-coquette.webp` | [Invetero Spiderweb Coquette](https://www.gtabase.com/gta-6/vehicles/spiderweb-coquette) |
| `items/ride-classique-emancipator-stallion.webp` | [Classique Emancipator Stallion](https://www.gtabase.com/gta-6/vehicles/emancipator-stallion) |
| `items/ride-declasse-cousin-carlos-akane.webp` | [Declasse Cousin Carlo's Akane](https://www.gtabase.com/gta-6/vehicles/cousin-carlos-akane) |
| `items/ride-schyster-flower-child-woodland.webp` | [Schyster Flower Child Woodland](https://www.gtabase.com/gta-6/vehicles/flower-child-woodland) |
| `items/ride-vapid-shrimp-and-save-shifter.webp` | [Vapid Shrimp and Save Shifter](https://www.gtabase.com/gta-6/vehicles/shrimp-and-save-shifter) |
| `items/ride-seashark-revolutionary-azure.webp` | [Seashark Revolutionary Azure](https://www.gtabase.com/gta-6/vehicles/revolutionary-azure) |
| `items/ride-nagasaki-rudolph-tao.webp` | [Nagasaki Rudolph Tao](https://www.gtabase.com/gta-6/vehicles/rudolph-tao) |
| `items/ride-shitzu-street-art-squalo.webp` | [Shitzu Street Art Squalo](https://www.gtabase.com/gta-6/vehicles/street-art-squalo) |
| `items/ride-imponte-turbo-ruiner.webp` | [Imponte Turbo Ruiner](https://www.gtabase.com/gta-6/vehicles/turbo-ruiner) |
| `items/ride-bravado-tropic-dawn-youga.webp` | [Bravado Tropic Dawn Youga](https://www.gtabase.com/gta-6/vehicles/tropic-dawn-youga) |
| `items/ride-vapid-driveshaft-hustler.webp` | [Vapid DriveShaft Hustler](https://www.gtabase.com/gta-6/vehicles/driveshaft-hustler) |
| `items/ride-declasse-twinstripe-vigero.webp` | [Declasse Twinstripe Vigero](https://www.gtabase.com/gta-6/vehicles/twinstripe-vigero) |
| `items/ride-lure-predator-rainbow-ripple-l20s.webp` | [Lure Predator Rainbow Ripple L20S](https://www.gtabase.com/gta-6/vehicles/rainbow-ripple-l20s) |
| `items/ride-airgator-dr-sheehans-airboat.webp` | [Airgator Dr Sheehan's Airboat](https://www.gtabase.com/gta-6/vehicles/dr-sheehans-airboat) |
| `items/ride-seashark-westbound-azure.webp` | [Seashark Westbound Azure](https://www.gtabase.com/gta-6/vehicles/westbound-azure) |
| `items/ride-lure-predator-cold-case-l35p.webp` | [Lure Predator Cold Case L35P](https://www.gtabase.com/gta-6/vehicles/cold-case-l35p) |
| `items/ride-vapid-rocket-slamvan.webp` | [Vapid Rocket Slamvan](https://www.gtabase.com/gta-6/vehicles/rocket-slamvan) |
| `items/ride-osprey-driveshaft-journey.webp` | [Osprey DriveShaft Journey](https://www.gtabase.com/gta-6/vehicles/driveshaft-journey) |
| `items/ride-canis-black-moth-kamacho.webp` | [Canis Black Moth Kamacho](https://www.gtabase.com/gta-6/vehicles/black-moth-kamacho) |
| `items/ride-nagasaki-azalea-street-blazer.webp` | [Nagasaki Azalea Street Blazer](https://www.gtabase.com/gta-6/vehicles/azalea-street-blazer) |
| `items/ride-osprey-erotic-journey.webp` | [Osprey Erotic Journey](https://www.gtabase.com/gta-6/vehicles/erotic-journey) |
| `items/ride-bravado-king-of-swing-youga.webp` | [Bravado King of Swing Youga](https://www.gtabase.com/gta-6/vehicles/king-of-swing-youga) |
| `items/ride-declasse-mountain-yosemite.webp` | [Declasse Mountain Yosemite](https://www.gtabase.com/gta-6/vehicles/mountain-yosemite) |
| `items/ride-brute-cherry-popper-boxville.webp` | [Brute Cherry Popper Boxville](https://www.gtabase.com/gta-6/vehicles/cherry-popper-boxville) |
| `items/ride-western-magma-cliffhanger.webp` | [Western Magma Cliffhanger](https://www.gtabase.com/gta-6/vehicles/magma-cliffhanger) |
| `items/ride-imponte-soaring-phoenix.webp` | [Imponte Soaring Phoenix](https://www.gtabase.com/gta-6/vehicles/soaring-phoenix) |
| `items/ride-vapid-venomous-marshall.webp` | [Vapid Venomous Marshall](https://www.gtabase.com/gta-6/vehicles/venomous-marshall) |
| `items/ride-bf-blood-moon-bandito.webp` | [BF Blood Moon Bandito](https://www.gtabase.com/gta-6/vehicles/blood-moon-bandito) |
| `items/ride-bravado-driveshaft-banshee.webp` | [Bravado DriveShaft Banshee](https://www.gtabase.com/gta-6/vehicles/driveshaft-banshee) |
| `items/ride-lcc-midnight-sun-avarus.webp` | [LCC Midnight Sun Avarus](https://www.gtabase.com/gta-6/vehicles/midnight-sun-avarus) |
| `items/ride-tuff-immortal-bmx.webp` | [Tuff Immortal BMX](https://www.gtabase.com/gta-6/vehicles/immortal-bmx) |
| `items/ride-albany-teniente-manana.webp` | [Albany Teniente Manana](https://www.gtabase.com/gta-6/vehicles/teniente-manana) |
| `items/ride-lapwing-pussycat-mammatus.webp` | [Lapwing Pussycat Mammatus](https://www.gtabase.com/gta-6/vehicles/pussycat-mammatus) |
| `items/ride-granforma-tsunami-zorrusso.webp` | [Granforma Tsunami Zorrusso](https://www.gtabase.com/gta-6/vehicles/tsunami-zorrusso) |
| `items/ride-albany-booty-bang-cavalcade.webp` | [Albany Booty Bang Cavalcade](https://www.gtabase.com/gta-6/vehicles/booty-bang-cavalcade) |
| `items/ride-grotti-dolce-vita-rsx.webp` | [Grotti Dolce Vita RSX](https://www.gtabase.com/gta-6/vehicles/dolce-vita-rsx) |
| `items/ride-principe-thicc-esskey.webp` | [Principe Thicc Esskey](https://www.gtabase.com/gta-6/vehicles/thicc-esskey) |
| `items/ride-imponte-bloodbath-phoenix.webp` | [Imponte Bloodbath Phoenix](https://www.gtabase.com/gta-6/vehicles/bloodbath-phoenix) |
| `items/ride-pfister-gentrifier-comet.webp` | [Pfister Gentrifier Comet](https://www.gtabase.com/gta-6/vehicles/gentrifier-comet) |
| `items/ride-bermacht-booty-fcr-1000.webp` | [Übermacht Booty FCR 1000](https://www.gtabase.com/gta-6/vehicles/booty-fcr-1000) |
| `items/ride-calder-ocean-pearl-cb69.webp` | [Calder Ocean Pearl CB69](https://www.gtabase.com/gta-6/vehicles/ocean-pearl-cb69) |
| `items/ride-pegassi-mojito-tempesta.webp` | [Pegassi Mojito Tempesta](https://www.gtabase.com/gta-6/vehicles/mojito-tempesta) |
| `items/ride-progen-black-widow-emerus.webp` | [Progen Black Widow Emerus](https://www.gtabase.com/gta-6/vehicles/black-widow-emerus) |
| `items/ride-calder-mosaic-dibnah.webp` | [Calder Mosaic Dibnah](https://www.gtabase.com/gta-6/vehicles/mosaic-dibnah) |
| `items/ride-declasse-caliente-picador.webp` | [Declasse Caliente Picador](https://www.gtabase.com/gta-6/vehicles/caliente-picador) |
| `items/ride-vapid-cultivator-sandking.webp` | [Vapid Cultivator Sandking](https://www.gtabase.com/gta-6/vehicles/cultivator-sandking) |
| `items/ride-bravado-gator-shack-bison.webp` | [Bravado Gator Shack Bison](https://www.gtabase.com/gta-6/vehicles/gator-shack-bison) |
| `items/ride-western-peacock-sovereign.webp` | [Western Peacock Sovereign](https://www.gtabase.com/gta-6/vehicles/peacock-sovereign) |
| `items/ride-declasse-beach-candy-bobcat.webp` | [Declasse Beach Candy Bobcat](https://www.gtabase.com/gta-6/vehicles/beach-candy-bobcat) |
| `items/ride-lapwing-stolen-valor-300-h.webp` | [Lapwing Stolen Valor 300-H](https://www.gtabase.com/gta-6/vehicles/stolen-valor-300-h) |
| `items/ride-lapwing-blazing-mallard.webp` | [Lapwing Blazing Mallard](https://www.gtabase.com/gta-6/vehicles/blazing-mallard) |
| `items/ride-vapid-citrus-ganado.webp` | [Vapid Citrus Ganado](https://www.gtabase.com/gta-6/vehicles/citrus-ganado) |
| `items/ride-vapid-jackals-caracara.webp` | [Vapid Jackals Caracara](https://www.gtabase.com/gta-6/vehicles/jackals-caracara) |
| `items/ride-declasse-bugstars-burrito.webp` | [Declasse Bugstars Burrito](https://www.gtabase.com/gta-6/vehicles/bugstars-burrito) |
| `items/ride-maibatsu-party-girl-penumbra.webp` | [Maibatsu Party Girl Penumbra](https://www.gtabase.com/gta-6/vehicles/party-girl-penumbra) |
| `items/ride-sirius-springtime-sungrazer.webp` | [Sirius Springtime Sungrazer](https://www.gtabase.com/gta-6/vehicles/springtime-sungrazer) |
| `items/ride-invetero-enforcer-coquette.webp` | [Invetero Enforcer Coquette](https://www.gtabase.com/gta-6/vehicles/enforcer-coquette) |
| `items/ride-vapid-red-hot-hustler.webp` | [Vapid Red Hot Hustler](https://www.gtabase.com/gta-6/vehicles/red-hot-hustler) |
| `items/ride-pfister-buttermilk-comet-retro.webp` | [Pfister Buttermilk Comet Retro](https://www.gtabase.com/gta-6/vehicles/buttermilk-comet-retro) |
| `items/ride-progen-seaspray-emerus.webp` | [Progen Seaspray Emerus](https://www.gtabase.com/gta-6/vehicles/seaspray-emerus) |
| `items/ride-pegassi-splattered-vitello.webp` | [Pegassi Splattered Vitello](https://www.gtabase.com/gta-6/vehicles/splattered-vitello) |
| `items/ride-bravado-acid-youga.webp` | [Bravado Acid Youga](https://www.gtabase.com/gta-6/vehicles/acid-youga) |
| `items/ride-western-driveshaft-sovereign.webp` | [Western DriveShaft Sovereign](https://www.gtabase.com/gta-6/vehicles/driveshaft-sovereign) |
| `items/ride-bravado-elven-queen-youga.webp` | [Bravado Elven Queen Youga](https://www.gtabase.com/gta-6/vehicles/elven-queen-youga) |
| `items/ride-vapid-smush-ganado.webp` | [Vapid Smush! Ganado](https://www.gtabase.com/gta-6/vehicles/smush-ganado) |
| `items/ride-maibatsu-pacific-manchez.webp` | [Maibatsu Pacific Manchez](https://www.gtabase.com/gta-6/vehicles/pacific-manchez) |
| `items/ride-declasse-battler-picador.webp` | [Declasse Battler Picador](https://www.gtabase.com/gta-6/vehicles/battler-picador) |
| `items/ride-nagasaki-bogskimmer-sea-sparrow.webp` | [Nagasaki Bogskimmer Sea Sparrow](https://www.gtabase.com/gta-6/vehicles/bogskimmer-sea-sparrow) |
| `items/ride-airgator-naughty-boy-airboat.webp` | [Airgator Naughty Boy Airboat](https://www.gtabase.com/gta-6/vehicles/naughty-boy-airboat) |
| `items/ride-maibatsu-swampy-sals-caddy.webp` | [Maibatsu Swampy Sal's Caddy](https://www.gtabase.com/gta-6/vehicles/swampy-sals-caddy) |
| `items/ride-canis-gunrunner-kamacho.webp` | [Canis Gunrunner Kamacho](https://www.gtabase.com/gta-6/vehicles/gunrunner-kamacho) |
| `items/ride-western-cultist-nightblade.webp` | [Western Cultist Nightblade](https://www.gtabase.com/gta-6/vehicles/cultist-nightblade) |
| `items/ride-pegassi-rauls-tempesta.webp` | [Pegassi Raul's Tempesta](https://www.gtabase.com/gta-6/vehicles/rauls-tempesta) |
| `items/ride-tuff-millionaire-bmx.webp` | [Tuff Millionaire BMX](https://www.gtabase.com/gta-6/vehicles/millionaire-bmx) |
| `items/ride-benefactor-nightlight-schafter.webp` | [Benefactor Nightlight Schafter](https://www.gtabase.com/gta-6/vehicles/nightlight-schafter) |
| `items/ride-principe-emilios-lectro.webp` | [Principe Emilio's Lectro](https://www.gtabase.com/gta-6/vehicles/emilios-lectro) |
| `items/ride-vapid-kinetic-dominator.webp` | [Vapid Kinetic Dominator](https://www.gtabase.com/gta-6/vehicles/kinetic-dominator) |
| `items/ride-declasse-pink-gin-tulip.webp` | [Declasse Pink Gin Tulip](https://www.gtabase.com/gta-6/vehicles/pink-gin-tulip) |
| `items/ride-vapid-peppermint-stanier.webp` | [Vapid Peppermint Stanier](https://www.gtabase.com/gta-6/vehicles/peppermint-stanier) |
| `items/ride-bermacht-bareback-cypher.webp` | [Übermacht Bareback Cypher](https://www.gtabase.com/gta-6/vehicles/bareback-cypher) |
| `items/ride-progen-honeycomb-emerus.webp` | [Progen Honeycomb Emerus](https://www.gtabase.com/gta-6/vehicles/honeycomb-emerus) |
| `items/ride-pegassi-lipgloss-vitello.webp` | [Pegassi Lipgloss Vitello](https://www.gtabase.com/gta-6/vehicles/lipgloss-vitello) |
| `items/ride-bermacht-pop-art-cypher.webp` | [Übermacht Pop Art Cypher](https://www.gtabase.com/gta-6/vehicles/pop-art-cypher) |
| `items/ride-albany-narcos-cavalcade.webp` | [Albany Narcos Cavalcade](https://www.gtabase.com/gta-6/vehicles/narcos-cavalcade) |
| `items/ride-maibatsu-seashell-boomazoom.webp` | [Maibatsu Seashell Boomazoom](https://www.gtabase.com/gta-6/vehicles/seashell-boomazoom) |
| `items/ride-pegassi-dantes-vitello.webp` | [Pegassi Dante's Vitello](https://www.gtabase.com/gta-6/vehicles/dantes-vitello) |
| `items/ride-pfister-class-act-comet.webp` | [Pfister Class Act Comet](https://www.gtabase.com/gta-6/vehicles/class-act-comet) |
| `items/ride-benefactor-fatstaks-dubsta.webp` | [Benefactor Fatstaks Dubsta](https://www.gtabase.com/gta-6/vehicles/fatstaks-dubsta) |
| `items/ride-principe-burnished-alvino.webp` | [Principe Burnished Alvino](https://www.gtabase.com/gta-6/vehicles/burnished-alvino) |
| `items/ride-piccia-big-cat-furia.webp` | [Piccia Big Cat Furia](https://www.gtabase.com/gta-6/vehicles/big-cat-furia) |
| `items/ride-benefactor-gilded-dubsta.webp` | [Benefactor Gilded Dubsta](https://www.gtabase.com/gta-6/vehicles/gilded-dubsta) |
| `items/ride-invetero-vice-vinyl-coquette.webp` | [Invetero Vice Vinyl Coquette](https://www.gtabase.com/gta-6/vehicles/vice-vinyl-coquette) |
| `items/ride-pfister-pink-licorice-astron.webp` | [Pfister Pink Licorice Astron](https://www.gtabase.com/gta-6/vehicles/pink-licorice-astron) |
| `items/ride-pfister-bubblegum-growler.webp` | [Pfister Bubblegum Growler](https://www.gtabase.com/gta-6/vehicles/bubblegum-growler) |
| `items/ride-progen-royal-ruby-emerus.webp` | [Progen Royal Ruby Emerus](https://www.gtabase.com/gta-6/vehicles/royal-ruby-emerus) |
| `items/ride-buckingham-princess-jubilee.webp` | [Buckingham Princess Jubilee](https://www.gtabase.com/gta-6/vehicles/princess-jubilee) |
| `items/ride-maibatsu-nugget-boomazoom.webp` | [Maibatsu Nugget Boomazoom](https://www.gtabase.com/gta-6/vehicles/nugget-boomazoom) |
| `items/ride-pegassi-lustrous-toros.webp` | [Pegassi Lustrous Toros](https://www.gtabase.com/gta-6/vehicles/lustrous-toros) |
| `items/ride-annis-chameleon-elegy.webp` | [Annis Chameleon Elegy](https://www.gtabase.com/gta-6/vehicles/chameleon-elegy) |
| `items/ride-declasse-seafoam-picador.webp` | [Declasse Seafoam Picador](https://www.gtabase.com/gta-6/vehicles/seafoam-picador) |
| `items/ride-pegassi-gold-rush-tempesta.webp` | [Pegassi Gold Rush Tempesta](https://www.gtabase.com/gta-6/vehicles/gold-rush-tempesta) |
| `items/ride-albany-cereza-manana.webp` | [Albany Cereza Manana](https://www.gtabase.com/gta-6/vehicles/cereza-manana) |
| `items/ride-pfister-hornet-growler.webp` | [Pfister Hornet Growler](https://www.gtabase.com/gta-6/vehicles/hornet-growler) |
| `items/ride-maibatsu-speedy-boomazoom.webp` | [Maibatsu Speedy Boomazoom](https://www.gtabase.com/gta-6/vehicles/speedy-boomazoom) |
| `items/ride-buckingham-dragonfly-volatus.webp` | [Buckingham Dragonfly Volatus](https://www.gtabase.com/gta-6/vehicles/dragonfly-volatus) |
| `items/ride-dundreary-cherry-bomb-chino.webp` | [Dundreary Cherry Bomb Chino](https://www.gtabase.com/gta-6/vehicles/cherry-bomb-chino) |
| `items/ride-buckingham-atlantic-volatus.webp` | [Buckingham Atlantic Volatus](https://www.gtabase.com/gta-6/vehicles/atlantic-volatus) |
| `items/ride-bravado-love-fist-youga.webp` | [Bravado Love Fist Youga](https://www.gtabase.com/gta-6/vehicles/love-fist-youga) |
| `items/ride-buckingham-love-fist-shamal.webp` | [Buckingham Love Fist Shamal](https://www.gtabase.com/gta-6/vehicles/love-fist-shamal) |
| `items/ride-lapwing-booty-bang-nimbus.webp` | [Lapwing Booty Bang Nimbus](https://www.gtabase.com/gta-6/vehicles/booty-bang-nimbus) |
| `items/ride-declasse-blue-silk-walton.webp` | [Declasse Blue Silk Walton](https://www.gtabase.com/gta-6/vehicles/blue-silk-walton) |
| `items/ride-declasse-flamingo-bobcat.webp` | [Declasse Flamingo Bobcat](https://www.gtabase.com/gta-6/vehicles/flamingo-bobcat) |
| `items/ride-vapid-darkling-dominator.webp` | [Vapid Darkling Dominator](https://www.gtabase.com/gta-6/vehicles/darkling-dominator) |
| `items/ride-annis-drifter-elegy.webp` | [Annis Drifter Elegy](https://www.gtabase.com/gta-6/vehicles/drifter-elegy) |
| `items/ride-dundreary-sals-chino.webp` | [Dundreary Sal's Chino](https://www.gtabase.com/gta-6/vehicles/sals-chino) |
| `items/ride-maibatsu-yesteryear-boomazoom.webp` | [Maibatsu Yesteryear Boomazoom](https://www.gtabase.com/gta-6/vehicles/yesteryear-boomazoom) |
| `items/ride-walter-ghost-cruiser.webp` | [Walter Ghost Cruiser](https://www.gtabase.com/gta-6/vehicles/ghost-cruiser) |
| `items/ride-emperor-moses-sultan.webp` | [Emperor Moses' Sultan](https://www.gtabase.com/gta-6/vehicles/moses-sultan) |
| `items/ride-bf-beer-buggy-bandito.webp` | [BF Beer Buggy Bandito](https://www.gtabase.com/gta-6/vehicles/beer-buggy-bandito) |
| `items/ride-maibatsu-pharaoh-sanchez.webp` | [Maibatsu Pharaoh Sanchez](https://www.gtabase.com/gta-6/vehicles/pharaoh-sanchez) |
| `items/ride-airgator-will-o-the-wisp-airboat.webp` | [Airgator Will O' The Wisp Airboat](https://www.gtabase.com/gta-6/vehicles/will-o-the-wisp-airboat) |
| `items/ride-airgator-kowaachobee-airboat.webp` | [Airgator Kowaachobee Airboat](https://www.gtabase.com/gta-6/vehicles/kowaachobee-airboat) |
| `items/ride-maibatsu-camo-caddy.webp` | [Maibatsu Camo Caddy](https://www.gtabase.com/gta-6/vehicles/camo-caddy) |
| `items/ride-airgator-big-game-airboat.webp` | [Airgator Big Game Airboat](https://www.gtabase.com/gta-6/vehicles/big-game-airboat) |
| `items/ride-bermacht-glitterbomb-apoc.webp` | [Übermacht Glitterbomb APOC](https://www.gtabase.com/gta-6/vehicles/glitterbomb-apoc) |
| `items/ride-gallivanter-pink-sunset-baller.webp` | [Gallivanter Pink Sunset Baller](https://www.gtabase.com/gta-6/vehicles/pink-sunset-baller) |
| `items/ride-ocelot-bloodless-jugular.webp` | [Ocelot Bloodless Jugular](https://www.gtabase.com/gta-6/vehicles/bloodless-jugular) |
| `items/ride-buckingham-bourbon-windsor.webp` | [Buckingham Bourbon Windsor](https://www.gtabase.com/gta-6/vehicles/bourbon-windsor) |
| `items/ride-dinka-crushed-velvet-double-t.webp` | [Dinka Crushed Velvet Double-T](https://www.gtabase.com/gta-6/vehicles/crushed-velvet-double-t) |
| `items/ride-benefactor-dwnplys-schutzen.webp` | [Benefactor DWNPLY's Schutzen](https://www.gtabase.com/gta-6/vehicles/dwnplys-schutzen) |
| `items/ride-vapid-anarchist-dominator.webp` | [Vapid Anarchist Dominator](https://www.gtabase.com/gta-6/vehicles/anarchist-dominator) |
| `items/ride-pegassi-charred-toros.webp` | [Pegassi Charred Toros](https://www.gtabase.com/gta-6/vehicles/charred-toros) |
| `items/ride-declasse-tap-tap-walton.webp` | [Declasse Tap-Tap Walton](https://www.gtabase.com/gta-6/vehicles/tap-tap-walton) |
| `items/ride-dinka-diy-chavos.webp` | [Dinka DIY Chavos](https://www.gtabase.com/gta-6/vehicles/diy-chavos) |
| `items/ride-calder-dot-matrix-dibnah.webp` | [Calder Dot Matrix Dibnah](https://www.gtabase.com/gta-6/vehicles/dot-matrix-dibnah) |
| `items/ride-benefactor-red-queen-dubsta.webp` | [Benefactor Red Queen Dubsta](https://www.gtabase.com/gta-6/vehicles/red-queen-dubsta) |
| `items/ride-vapid-brimstone-golfer.webp` | [Vapid Brimstone Golfer](https://www.gtabase.com/gta-6/vehicles/brimstone-golfer) |
| `items/ride-gallivanter-big-shot-baller-std.webp` | [Gallivanter Big Shot Baller-STD](https://www.gtabase.com/gta-6/vehicles/big-shot-baller-std) |
| `items/ride-western-oxygen-zombie-bobber.webp` | [Western Oxygen Zombie Bobber](https://www.gtabase.com/gta-6/vehicles/oxygen-zombie-bobber) |
| `items/ride-pegassi-valiant-tempesta.webp` | [Pegassi Valiant Tempesta](https://www.gtabase.com/gta-6/vehicles/valiant-tempesta) |
| `items/ride-piccia-dragon-gate-furia.webp` | [Piccia Dragon Gate Furia](https://www.gtabase.com/gta-6/vehicles/dragon-gate-furia) |
| `items/ride-albany-cotton-candy-devanity.webp` | [Albany Cotton Candy Devanity](https://www.gtabase.com/gta-6/vehicles/cotton-candy-devanity) |
| `items/ride-ascot-queen-bee-paragon.webp` | [Ascot Queen Bee Paragon](https://www.gtabase.com/gta-6/vehicles/queen-bee-paragon) |
| `items/ride-buckingham-gold-scarab-windsor.webp` | [Buckingham Gold Scarab Windsor](https://www.gtabase.com/gta-6/vehicles/gold-scarab-windsor) |
| `items/ride-maibatsu-lowrider-caddy.webp` | [Maibatsu Lowrider Caddy](https://www.gtabase.com/gta-6/vehicles/lowrider-caddy) |
| `items/ride-maibatsu-donk-boomazoom.webp` | [Maibatsu Donk Boomazoom](https://www.gtabase.com/gta-6/vehicles/donk-boomazoom) |
| `items/ride-maibatsu-donk-caddy.webp` | [Maibatsu Donk Caddy](https://www.gtabase.com/gta-6/vehicles/donk-caddy) |
| `items/ride-maibatsu-lowrider-boomazoom.webp` | [Maibatsu Lowrider Boomazoom](https://www.gtabase.com/gta-6/vehicles/lowrider-boomazoom) |
| `items/ride-maibatsu-pink-champagne-caddy.webp` | [Maibatsu Pink Champagne Caddy](https://www.gtabase.com/gta-6/vehicles/pink-champagne-caddy) |
| `items/ride-maibatsu-memorial-sanchez.webp` | [Maibatsu Memorial Sanchez](https://www.gtabase.com/gta-6/vehicles/memorial-sanchez) |
| `items/ride-classique-rampant-stallion.webp` | [Classique Rampant Stallion](https://www.gtabase.com/gta-6/vehicles/rampant-stallion) |
| `items/ride-lapwing-black-dragon-mallard.webp` | [Lapwing Black Dragon Mallard](https://www.gtabase.com/gta-6/vehicles/black-dragon-mallard) |
| `items/ride-buckingham-black-dragon-maverick.webp` | [Buckingham Black Dragon Maverick](https://www.gtabase.com/gta-6/vehicles/black-dragon-maverick) |
| `items/ride-maibatsu-berserker-sanchez.webp` | [Maibatsu Berserker Sanchez](https://www.gtabase.com/gta-6/vehicles/berserker-sanchez) |
| `items/ride-maibatsu-glamor-caddy.webp` | [Maibatsu Glamor Caddy](https://www.gtabase.com/gta-6/vehicles/glamor-caddy) |
| `items/ride-maibatsu-jackals-sanchez.webp` | [Maibatsu Jackals Sanchez](https://www.gtabase.com/gta-6/vehicles/jackals-sanchez) |
| `items/ride-maibatsu-celebration-caddy.webp` | [Maibatsu Celebration Caddy](https://www.gtabase.com/gta-6/vehicles/celebration-caddy) |
| `items/ride-maibatsu-punk-putter-caddy.webp` | [Maibatsu Punk Putter Caddy](https://www.gtabase.com/gta-6/vehicles/punk-putter-caddy) |
| `items/ride-pegassi-gold-rope-infernus.webp` | [Pegassi Gold Rope Infernus](https://www.gtabase.com/gta-6/vehicles/gold-rope-infernus) |
| `items/ride-willard-getaway-grouse.webp` | [Willard Getaway Grouse](https://www.gtabase.com/gta-6/vehicles/getaway-grouse) |
| `items/ride-lcc-final-chapter-avarus.webp` | [LCC Final Chapter Avarus](https://www.gtabase.com/gta-6/vehicles/final-chapter-avarus) |
| `items/ride-bravado-copperheads-gauntlet.webp` | [Bravado Copperheads Gauntlet](https://www.gtabase.com/gta-6/vehicles/gauntlet-hellfire) |
| `items/ride-bravado-allegiance-dorado.webp` | [Bravado Allegiance Dorado](https://www.gtabase.com/gta-6/vehicles/allegiance-dorado) |
| `items/ride-bravado-devils-rope-gauntlet.webp` | [Bravado Devil's Rope Gauntlet](https://www.gtabase.com/gta-6/vehicles/gauntlet-hellfire) |
| `items/ride-vapid-old-glory-caracara.webp` | [Vapid Old Glory Caracara](https://www.gtabase.com/gta-6/vehicles/old-glory-caracara) |
| `items/ride-jobuilt-1776-phantom.webp` | [JoBuilt 1776 Phantom](https://www.gtabase.com/gta-6/vehicles/1776-phantom) |
| `items/ride-maibatsu-sweet-land-caddy.webp` | [Maibatsu Sweet Land Caddy](https://www.gtabase.com/gta-6/vehicles/sweet-land-caddy) |
| `items/ride-nagasaki-hung-carbon-rs.webp` | [Nagasaki Hung Carbon RS](https://www.gtabase.com/gta-6/vehicles/hung-carbon-rs) |
| `items/ride-buckingham-cellerica-shamal.webp` | [Buckingham Cellerica Shamal](https://www.gtabase.com/gta-6/vehicles/cellerica-shamal) |
| `items/ride-western-searing-zombie-bobber.webp` | [Western Searing Zombie Bobber](https://www.gtabase.com/gta-6/vehicles/searing-zombie-bobber) |
| `items/ride-rugger-henshaw-rhode.webp` | [Rugger Henshaw Rhode](https://www.gtabase.com/gta-6/vehicles/henshaw-rhode) |
| `items/ride-karin-trash-rebel.webp` | [Karin Trash Rebel](https://www.gtabase.com/gta-6/vehicles/trash-rebel) |
| `items/ride-sirius-holdout-sungrazer.webp` | [Sirius Holdout Sungrazer](https://www.gtabase.com/gta-6/vehicles/holdout-sungrazer) |
| `items/ride-bravado-revenant-gauntlet.webp` | [Bravado Revenant Gauntlet](https://www.gtabase.com/gta-6/vehicles/gauntlet-classic) |
| `items/ride-vapid-beer-monster-marshall.webp` | [Vapid Beer Monster Marshall](https://www.gtabase.com/gta-6/vehicles/beer-monster-marshall) |
| `items/ride-bf-sludge-wraith-injection.webp` | [BF Sludge Wraith Injection](https://www.gtabase.com/gta-6/vehicles/sludge-wraith-injection) |
| `items/ride-declasse-trippin-picador.webp` | [Declasse Trippin' Picador](https://www.gtabase.com/gta-6/vehicles/trippin-picador) |
| `items/ride-karin-cheshire-rebel.webp` | [Karin Cheshire Rebel](https://www.gtabase.com/gta-6/vehicles/cheshire-rebel) |
| `items/ride-mer-can-love-buggy-outlaw.webp` | [Mer-Can Love Buggy Outlaw](https://www.gtabase.com/gta-6/vehicles/love-buggy-outlaw) |
| `items/ride-declasse-beer-nuts-yosemite.webp` | [Declasse Beer Nuts Yosemite](https://www.gtabase.com/gta-6/vehicles/beer-nuts-yosemite) |
| `items/ride-declasse-mud-crasher-rancher.webp` | [Declasse Mud Crasher Rancher](https://www.gtabase.com/gta-6/vehicles/mud-crasher-rancher) |
| `items/ride-bravado-circles-of-hell-youga.webp` | [Bravado Circles of Hell Youga](https://www.gtabase.com/gta-6/vehicles/circles-of-hell-youga) |
| `items/ride-vapid-driveshaft-marshall.webp` | [Vapid DriveShaft Marshall](https://www.gtabase.com/gta-6/vehicles/driveshaft-marshall) |
| `items/ride-shitzu-shining-sea-squalo.webp` | [Shitzu Shining Sea Squalo](https://www.gtabase.com/gta-6/vehicles/shining-sea-squalo) |
| `items/ride-karin-busted-cheater-rebel.webp` | [Karin Busted Cheater Rebel](https://www.gtabase.com/gta-6/vehicles/busted-cheater-rebel) |
| `items/ride-lapwing-silver-bullet-mallard.webp` | [Lapwing Silver Bullet Mallard](https://www.gtabase.com/gta-6/vehicles/silver-bullet-mallard) |
| `items/ride-declasse-fruit-outlet-walton.webp` | [Declasse Fruit Outlet Walton](https://www.gtabase.com/gta-6/vehicles/fruit-outlet-walton) |
| `items/ride-maibatsu-partytime-caddy.webp` | [Maibatsu Partytime Caddy](https://www.gtabase.com/gta-6/vehicles/partytime-caddy) |
| `items/ride-del-perro-candyman-scorcher.webp` | [Del Perro Candyman Scorcher](https://www.gtabase.com/gta-6/vehicles/candyman-scorcher) |
| `items/ride-vapid-truth-and-justice-caracara.webp` | [Vapid Truth & Justice Caracara](https://www.gtabase.com/gta-6/vehicles/truth-justice-caracara) |
| `items/ride-dinka-shes-all-that-blista.webp` | [Dinka She's All That Blista](https://www.gtabase.com/gta-6/vehicles/shes-all-that-blista) |
| `items/ride-del-perro-glacier-erode.webp` | [Del Perro Glacier Erode](https://www.gtabase.com/gta-6/vehicles/glacier-erode) |
| `items/ride-maibatsu-spec-ops-boomazoom.webp` | [Maibatsu Spec Ops Boomazoom](https://www.gtabase.com/gta-6/vehicles/spec-ops-boomazoom) |
| `items/ride-bottcher-meteor-duster.webp` | [Bottcher Meteor Duster](https://www.gtabase.com/gta-6/vehicles/meteor-duster) |
| `items/ride-declasse-flower-powered-rancher.webp` | [Declasse Flower Powered Rancher](https://www.gtabase.com/gta-6/vehicles/flower-powered-rancher) |
| `items/ride-declasse-broken-oak-bobcat.webp` | [Declasse Broken Oak Bobcat](https://www.gtabase.com/gta-6/vehicles/broken-oak-bobcat) |
| `items/ride-declasse-truther-burrito.webp` | [Declasse Truther Burrito](https://www.gtabase.com/gta-6/vehicles/truther-burrito) |
| `items/ride-bravado-driveshaft-youga.webp` | [Bravado DriveShaft Youga](https://www.gtabase.com/gta-6/vehicles/driveshaft-youga) |
| `items/ride-lcc-hellraiser-avarus.webp` | [LCC Hellraiser Avarus](https://www.gtabase.com/gta-6/vehicles/hellraiser-avarus) |
| `items/ride-western-emerald-zombie-bobber.webp` | [Western Emerald Zombie Bobber](https://www.gtabase.com/gta-6/vehicles/emerald-zombie-bobber) |
| `items/ride-declasse-gravekeeper-walton.webp` | [Declasse Gravekeeper Walton](https://www.gtabase.com/gta-6/vehicles/gravekeeper-walton) |
| `items/ride-bravado-third-eye-youga.webp` | [Bravado Third Eye Youga](https://www.gtabase.com/gta-6/vehicles/third-eye-youga) |
| `items/ride-maibatsu-myways-manchez.webp` | [Maibatsu MyWays Manchez](https://www.gtabase.com/gta-6/vehicles/myways-manchez) |
| `items/ride-maibatsu-tactical-caddy.webp` | [Maibatsu Tactical Caddy](https://www.gtabase.com/gta-6/vehicles/tactical-caddy) |
| `items/ride-western-dirt-rocket-zombie-bobber.webp` | [Western Dirt Rocket Zombie Bobber](https://www.gtabase.com/gta-6/vehicles/dirt-rocket-zombie-bobber) |
| `items/ride-classique-apocalypse-stallion.webp` | [Classique Apocalypse Stallion](https://www.gtabase.com/gta-6/vehicles/apocalypse-stallion) |
| `items/ride-willard-thirsty-grouse.webp` | [Willard Thirsty Grouse](https://www.gtabase.com/gta-6/vehicles/thirsty-grouse) |
| `items/ride-vapid-gradys-slamvan.webp` | [Vapid Grady's Slamvan](https://www.gtabase.com/gta-6/vehicles/gradys-slamvan) |
| `items/ride-willard-preachers-moocher.webp` | [Willard Preacher's Moocher](https://www.gtabase.com/gta-6/vehicles/preachers-moocher) |
| `items/ride-declasse-marthas-vamos.webp` | [Declasse Martha's Vamos](https://www.gtabase.com/gta-6/vehicles/marthas-vamos) |
| `items/ride-nagasaki-tormentor-street-blazer.webp` | [Nagasaki Tormentor Street Blazer](https://www.gtabase.com/gta-6/vehicles/tormentor-street-blazer) |
| `items/ride-del-perro-midsummer-erode.webp` | [Del Perro Midsummer Erode](https://www.gtabase.com/gta-6/vehicles/midsummer-erode) |
| `items/ride-albany-verdant-buccaneer.webp` | [Albany Verdant Buccaneer](https://www.gtabase.com/gta-6/vehicles/verdant-buccaneer) |
| `items/ride-vapid-finns-reclaimer.webp` | [Vapid Finns Reclaimer](https://www.gtabase.com/gta-6/vehicles/finns-reclaimer) |

No clear in-game image was found for the clothing, tattoo and watch rewards, so they have none.

## Location photos

Screenshots of each spot, © Rockstar Games, downloaded on 2026-11-29 from the [GTABase interactive map](https://www.gtabase.com/gta-6/map/). GTABase members took most of them. The "Shot by" column gives the name GTABase credits, or GTABase when no name is given. Each image was resized to 900 px wide and converted to WebP. Nothing else was changed. The same Rockstar tolerance policy described under Terms applies. GTABase has not granted a licence, so keep the credit and the pin link, and remove a photo if GTABase or the person who took it asks. Nothing is hotlinked.

The map pins in `src/data/locations.json` use GTABase's marker coordinates, fitted to the poster map above. GTABase's in-game map tiles (gtadb.org and contributors, CC BY 4.0) were used only to check that fit and are not part of the site.

| File | GTABase pin | Shot by |
| --- | --- | --- |
| `locations/ride-declasse-ghosts-exposed-parkland.webp` | [Declasse Ghosts Exposed Parkland](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-055) | Austin Pearson |
| `locations/ride-invetero-spiderweb-coquette.webp` | [Invetero Spiderweb Coquette](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-107) | SunflowerDusk |
| `locations/ride-classique-emancipator-stallion.webp` | [Classique Emancipator Stallion](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-028) | Liam |
| `locations/ride-declasse-cousin-carlo-s-akane.webp` | [Declasse Cousin Carlo's Akane](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-085) | Gabriele Lo Miglio |
| `locations/ride-schyster-flower-child-woodland.webp` | [Schyster Flower Child Woodland](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-095) | HomieVercetti |
| `locations/ride-vapid-shrimp-and-save-shifter.webp` | [Vapid Shrimp and Save Shifter](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-084) | Gabriele Lo Miglio |
| `locations/ride-seashark-revolutionary-azure.webp` | [Seashark Revolutionary Azure](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-109) | Chubby |
| `locations/ride-nagasaki-rudolph-tao.webp` | [Nagasaki Rudolph Tao](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-083) | Moe D |
| `locations/ride-shitzu-street-art-squalo.webp` | [Shitzu Street Art Squalo](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-093) | Rotem Keinan |
| `locations/ride-imponte-turbo-ruiner.webp` | [Imponte Turbo Ruiner](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-098) | Yamil Garcia |
| `locations/ride-bravado-tropic-dawn-youga.webp` | [Bravado Tropic Dawn Youga](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-082) | HomieVercetti |
| `locations/ride-vapid-driveshaft-hustler.webp` | [Vapid DriveShaft Hustler](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-121) | Kirk |
| `locations/ride-declasse-twinstripe-vigero.webp` | [Declasse Twinstripe Vigero](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-088) | SunflowerDusk |
| `locations/ride-lure-predator-rainbow-ripple-l20s.webp` | [Lure Predator Rainbow Ripple L20S](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-081) | k0rnnutz |
| `locations/ride-seashark-westbound-azure.webp` | [Seashark Westbound Azure](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-078) | Angel Luis |
| `locations/ride-osprey-driveshaft-journey.webp` | [Osprey DriveShaft Journey](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-280) | Keybobs |
| `locations/ride-canis-black-moth-kamacho.webp` | [Canis Black Moth Kamacho](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-071) | Keybobs |
| `locations/ride-nagasaki-azalea-street-blazer.webp` | [Nagasaki Azalea Street Blazer](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-279) | Keybobs |
| `locations/ride-declasse-mountain-yosemite.webp` | [Declasse Mountain Yosemite](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-073) | Cj James |
| `locations/ride-brute-cherry-popper-boxville.webp` | [Brute Cherry Popper Boxville](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-067) | HomieVercetti |
| `locations/ride-western-magma-cliffhanger.webp` | [Western Magma Cliffhanger](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-070) | Keybobs |
| `locations/ride-bravado-driveshaft-banshee.webp` | [Bravado DriveShaft Banshee](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-103) | ll_ghost |
| `locations/ride-granforma-tsunami-zorrusso.webp` | [Granforma Tsunami Zorrusso](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-068) | Mike_Mezzane |
| `locations/ride-imponte-bloodbath-phoenix.webp` | [Imponte Bloodbath Phoenix](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-062) | Collin Cubbage |
| `locations/ride-ubermacht-booty-fcr-1000.webp` | [Übermacht Booty FCR 1000](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-269) | Boby_ Bengal |
| `locations/ride-progen-black-widow-emerus.webp` | [Progen Black Widow Emerus](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-296) | Ceejay Jaworski |
| `locations/ride-bravado-gator-shack-bison.webp` | [Bravado Gator Shack Bison](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-108) | Blake McGuire |
| `locations/ride-western-peacock-sovereign.webp` | [Western Peacock Sovereign](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-100) | Blake McGuire |
| `locations/ride-declasse-beach-candy-bobcat.webp` | [Declasse Beach Candy Bobcat](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-061) | Boby_ Bengal |
| `locations/ride-lapwing-stolen-valor-300-h.webp` | [Lapwing Stolen Valor 300-H](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-066) | jaydeep sompura |
| `locations/ride-lapwing-blazing-mallard.webp` | [Lapwing Blazing Mallard](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-111) | fredofridolincortes |
| `locations/ride-vapid-citrus-ganado.webp` | [Vapid Citrus Ganado](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-257) | IMXSKO |
| `locations/ride-vapid-jackals-caracara.webp` | [Vapid Jackals Caracara](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-264) | Keybobs |
| `locations/ride-declasse-bugstars-burrito.webp` | [Declasse Bugstars Burrito](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-059) | timderpianist |
| `locations/ride-invetero-enforcer-coquette.webp` | [Invetero Enforcer Coquette](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-053) | Felipe Monsalve |
| `locations/ride-vapid-red-hot-hustler.webp` | [Vapid Red Hot Hustler](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-056) | timderpianist |
| `locations/ride-progen-seaspray-emerus.webp` | [Progen Seaspray Emerus](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-130) | Alexis |
| `locations/ride-pegassi-splattered-vitello.webp` | [Pegassi Splattered Vitello](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-115) | Kieran |
| `locations/ride-declasse-battler-picador.webp` | [Declasse Battler Picador](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-149) | Caitlin W |
| `locations/ride-canis-gunrunner-kamacho.webp` | [Canis Gunrunner Kamacho](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-048) | iamdivyanshsk |
| `locations/ride-western-cultist-nightblade.webp` | [Western Cultist Nightblade](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-251) | Salvador Huerta Vega |
| `locations/ride-tuff-millionaire-bmx.webp` | [Tuff Millionaire BMX](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-244) | Keybobs |
| `locations/ride-benefactor-nightlight-schafter.webp` | [Benefactor Nightlight Schafter](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-050) | Caleb |
| `locations/ride-principe-emilio-s-lectro.webp` | [Principe Emilio's Lectro](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-106) | Tage Tra |
| `locations/ride-declasse-pink-gin-tulip.webp` | [Declasse Pink Gin Tulip](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-045) | Collin Cubbage |
| `locations/ride-pegassi-dante-s-vitello.webp` | [Pegassi Dante's Vitello](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-248) | Mike_Mezzane |
| `locations/ride-pfister-class-act-comet.webp` | [Pfister Class Act Comet](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-052) | Collin Cubbage |
| `locations/ride-benefactor-fatstaks-dubsta.webp` | [Benefactor Fatstaks Dubsta](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-250) | Mike_Mezzane |
| `locations/ride-principe-burnished-alvino.webp` | [Principe Burnished Alvino](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-242) | Jil Mathes |
| `locations/ride-piccia-big-cat-furia.webp` | [Piccia Big Cat Furia](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-101) | gaddar_abi |
| `locations/ride-benefactor-gilded-dubsta.webp` | [Benefactor Gilded Dubsta](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-128) | Mike_Mezzane |
| `locations/ride-invetero-vice-vinyl-coquette.webp` | [Invetero Vice Vinyl Coquette](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-144) | Boby_ Bengal |
| `locations/ride-pfister-pink-licorice-astron.webp` | [Pfister Pink Licorice Astron](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-229) | Kdkd Jdjd |
| `locations/ride-pfister-bubblegum-growler.webp` | [Pfister Bubblegum Growler](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-230) | Kdkd Jdjd |
| `locations/ride-progen-royal-ruby-emerus.webp` | [Progen Royal Ruby Emerus](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-044) | Felipe Monsalve |
| `locations/ride-buckingham-princess-jubilee.webp` | [Buckingham Princess Jubilee](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-145) | Jason B |
| `locations/ride-pegassi-lustrous-toros.webp` | [Pegassi Lustrous Toros](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-140) | Paolo |
| `locations/ride-pfister-hornet-growler.webp` | [Pfister Hornet Growler](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-141) | Alpha 707 |
| `locations/ride-declasse-flamingo-bobcat.webp` | [Declasse Flamingo Bobcat](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-267) | Jesse Roberson |
| `locations/ride-vapid-darkling-dominator.webp` | [Vapid Darkling Dominator](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-204) | Boby_ Bengal |
| `locations/ride-annis-drifter-elegy.webp` | [Annis Drifter Elegy](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-116) | Dulence |
| `locations/ride-maibatsu-yesteryear-boomazoom.webp` | [Maibatsu Yesteryear Boomazoom](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-122) | pastorn1984 |
| `locations/ride-walter-ghost-cruiser.webp` | [Walter Ghost Cruiser](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-037) | Hector |
| `locations/ride-bf-beer-buggy-bandito.webp` | [BF Beer Buggy Bandito](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-126) | Avalon |
| `locations/ride-maibatsu-pharaoh-sanchez.webp` | [Maibatsu Pharaoh Sanchez](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-094) | Vitalie Milici |
| `locations/ride-airgator-kowaachobee-airboat.webp` | [Airgator Kowaachobee Airboat](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-213) | Daniel Schaller |
| `locations/ride-gallivanter-pink-sunset-baller.webp` | [Gallivanter Pink Sunset Baller](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-119) | EMRE |
| `locations/ride-ocelot-bloodless-jugular.webp` | [Ocelot Bloodless Jugular](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-038) | Hector Valladarez III |
| `locations/ride-buckingham-bourbon-windsor.webp` | [Buckingham Bourbon Windsor](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-040) | Collin Cubbage |
| `locations/ride-vapid-anarchist-dominator.webp` | [Vapid Anarchist Dominator](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-216) | Tristan Elliott |
| `locations/ride-pegassi-charred-toros.webp` | [Pegassi Charred Toros](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-041) | Collin Cubbage |
| `locations/ride-calder-dot-matrix-dibnah.webp` | [Calder Dot Matrix Dibnah](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-219) | Sepehr Ahmadzadeh |
| `locations/ride-vapid-brimstone-golfer.webp` | [Vapid Brimstone Golfer](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-039) | Collin Cubbage |
| `locations/ride-pegassi-valiant-tempesta.webp` | [Pegassi Valiant Tempesta](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-042) | Hector Valladarez III |
| `locations/ride-ascot-queen-bee-paragon.webp` | [Ascot Paragon (same spot)](https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn#vehicle-spawn-137) | ItsDevo |
| `locations/ride-maibatsu-donk-boomazoom.webp` | [Maibatsu Donk Boomazoom](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-191) | Desprez |
| `locations/ride-bravado-copperheads-gauntlet.webp` | [Bravado Copperheads Gauntlet](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-026) | john doe |
| `locations/ride-bravado-devil-s-rope-gauntlet.webp` | [Bravado Devil's Rope Gauntlet](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-027) | Amber Lucca |
| `locations/ride-nagasaki-hung-carbon-rs.webp` | [Nagasaki Hung Carbon RS](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-031) | Eric Lee Fuenzalida Godoy |
| `locations/ride-western-searing-zombie-bobber.webp` | [Western Searing Zombie Bobber](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-033) | Eduardo ramos |
| `locations/ride-sirius-holdout-sungrazer.webp` | [Sirius Holdout Sungrazer](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-032) | Lewis Thorpe |
| `locations/ride-bravado-revenant-gauntlet.webp` | [Bravado Revenant Gauntlet](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-096) | Kevin van der Zwaag |
| `locations/ride-karin-cheshire-rebel.webp` | [Karin Cheshire Rebel](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-105) | barsaat0876 |
| `locations/ride-mer-can-love-buggy-outlaw.webp` | [Mer-Can Love Buggy Outlaw](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-110) | Matamor |
| `locations/ride-declasse-beer-nuts-yosemite.webp` | [Declasse Beer Nuts Yosemite](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-146) | Valentino _ |
| `locations/ride-declasse-mud-crasher-rancher.webp` | [Declasse Mud Crasher Rancher](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-117) | XSaulX 94 |
| `locations/ride-vapid-driveshaft-marshall.webp` | [Vapid DriveShaft Marshall](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-113) | Lesther Ordoñez |
| `locations/ride-karin-busted-cheater-rebel.webp` | [Karin Busted Cheater Rebel](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-034) | Guilherme Henrique |
| `locations/ride-declasse-fruit-outlet-walton.webp` | [Declasse Fruit Outlet Walton](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-035) | Blake McGuire |
| `locations/ride-maibatsu-partytime-caddy.webp` | [Maibatsu Partytime Caddy](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-104) | Blake McGuire |
| `locations/ride-del-perro-candyman-scorcher.webp` | [Del Perro Candyman Scorcher](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-139) | Tj |
| `locations/ride-vapid-truth-justice-caracara.webp` | [Vapid Truth & Justice Caracara](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-036) | Eliiecer ツ |
| `locations/ride-dinka-she-s-all-that-blista.webp` | [Dinka She's All That Blista](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-132) | .alex.4778 |
| `locations/ride-declasse-flower-powered-rancher.webp` | [Declasse Flower Powered Rancher](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-014) | Kieran |
| `locations/ride-declasse-truther-burrito.webp` | [Declasse Truther Burrito](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-015) | Keybobs |
| `locations/ride-western-emerald-zombie-bobber.webp` | [Western Emerald Zombie Bobber](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-157) | Boby_ Bengal |
| `locations/ride-declasse-gravekeeper-walton.webp` | [Declasse Gravekeeper Walton](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-158) | Boby_ Bengal |
| `locations/ride-bravado-third-eye-youga.webp` | [Bravado Third Eye Youga](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-012) | cufaliana |
| `locations/ride-maibatsu-myways-manchez.webp` | [Maibatsu MyWays Manchez](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-007) | Aaron |
| `locations/ride-vapid-grady-s-slamvan.webp` | [Vapid Grady's Slamvan](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-003) | Aaron |
| `locations/ride-declasse-martha-s-vamos.webp` | [Declasse Martha's Vamos](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-001) | Aaron |
| `locations/ride-nagasaki-tormentor-street-blazer.webp` | [Nagasaki Tormentor Street Blazer](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-143) | .pds |
| `locations/ride-vapid-finns-reclaimer.webp` | [Vapid Finns Reclaimer](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-011) | Kieran |
| `locations/mario-caps.webp` | [Super Mario Block](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-044) | Cường Trịnh |
| `locations/fountain-of-youth.webp` | [Fountain of Youth](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#hidden-package-129) | Larry Cottone |
| `locations/frampton-bunker.webp` | [Bunker (door code 3612)](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-064) | Kerim Ören |
| `locations/tall-grass.webp` | [The Voice in the Tall Grass](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-093) | Savage Fly |
| `locations/stash-antenna-rv.webp` | [Conspiracist Type 9 SMG](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-028) | Gombos |
| `locations/stash-trailer-postcards.webp` | [Safe (code 44017)](https://www.gtabase.com/gta-6/map/?feature=safe#safe-041) | repaet |
| `locations/stash-boatworks-map.webp` | [Lieutenant Room Safe - La Cascara Motel](https://www.gtabase.com/gta-6/map/?feature=safe#safe-009) | repaet |
| `locations/stash-black-flag.webp` | [Safe - Biker Hideout](https://www.gtabase.com/gta-6/map/?feature=safe#safe-011) | Tarun |
| `locations/stash-safehouse-email.webp` | [Safe - Watson Bay Safe House](https://www.gtabase.com/gta-6/map/?feature=safe#safe-034) | Keybobs |
| `locations/stash-three-codes.webp` | [Safe - Casa Guardia](https://www.gtabase.com/gta-6/map/?feature=safe#safe-027) | Diego |
| `locations/stash-roof-hatch.webp` | [Safe - Leonida Carrier Warehouse](https://www.gtabase.com/gta-6/map/?feature=safe#safe-023) | Stanislav |
| `locations/stash-motel-garage.webp` | [Cockroach Xtreme 556 Assault Rifle](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-037) | Lo |
| `locations/stash-hanging-couch.webp` | [Couch Potato Mustang .357](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-078) | repaet |
| `locations/stash-spy-wreck.webp` | [Assassin Nipper .38](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-002) | Aitor AS |
| `locations/stash-beached-smuggler.webp` | [Smuggler Gorse 425](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-003) | Lonesurvivor117 |
| `locations/stash-floating-debris.webp` | [Drug Mule KZ-59](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-039) | Andres Cabrera Jaller |
| `locations/stash-paraglider.webp` | [Turnt Nipper .38](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-076) | Wanted |
| `locations/stash-stilt-house.webp` | [Gun Nut SMS-01](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-038) | ana logan |
| `locations/stash-cabin-fireplace.webp` | [Martha's 1922 Pistol](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-067) | Nico Römer |
| `locations/kyle.webp` | [Starlet Motel](https://www.gtabase.com/gta-6/map/?feature=safehouses#safehouse-003) | GTABase |
| `locations/missing-persons.webp` | [Starlet Motel](https://www.gtabase.com/gta-6/map/?feature=safehouses#safehouse-003) | GTABase |
| `locations/alien-dreams.webp` | [Alien Encounter](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-063) | 1night_shade13 |
| `locations/mushroom.webp` | [Mushroom Trip](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-098) | Robyn Laudet |
| `locations/russo-bunkers.webp` | [IAA's Friends of Freedom (Jose Bermudez)](https://www.gtabase.com/gta-6/map/?feature=waink-landmark#waink-landmark-020) | repaet |
| `locations/crab-outpost.webp` | [Crabshack VF5](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-024) | Royal Schlitt |
| `locations/cool-dog.webp` | [Cool Dog on a Jet Ski](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-038) | HomieVercetti |
| `locations/tenebrae-lux.webp` | [Jason's House](https://www.gtabase.com/gta-6/map/?feature=safehouses#safehouse-001) | GTABase |
| `locations/egg-tower.webp` | [Easter Egg: Bird Nest on the Mast](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#hidden-package-076) | Dylan Was Here |
| `locations/ghost-ship.webp` | [St. Lucia Lighthouse Ghosts](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-073) | really_ryn |
| `locations/tallaloko-room.webp` | [Monument of Leonidan Supremacy](https://www.gtabase.com/gta-6/map/?feature=waink-sculpture#waink-sculpture-004) | Conner Shaner |
| `locations/doms-charger.webp` | [Bravado DriveShaft Gauntlet](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-156) | Boby_ Bengal |
| `locations/brians-penumbra.webp` | [Maibatsu Penumbra FF (Paul Walker tribute)](https://www.gtabase.com/gta-6/map/?feature=vehicle-spawn#standout-vehicle-086) | Jair |
| `locations/vanessas-growler.webp` | [Pfister Vanessa's Growler](https://www.gtabase.com/gta-6/map/?feature=standout-vehicle#standout-vehicle-112) | Garm |
| `locations/marbelle.webp` | [Easter Egg: Haunted Marbelle Hotel](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-010) | Blake McGuire |
| `locations/portal-2002.webp` | [Vice City Portal: Step 1](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-081) | NeffOG |
| `locations/capri-cops.webp` | [Capri Cops Kidnap You](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-319) | Simone |
| `locations/pentagram.webp` | [The Ritual of Sacrifice](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-074) | Lion Larin |
| `locations/project-rumba.webp` | [Brainwasher 1922](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-071) | iTempo (MrMurphyGaming100) |
| `locations/shirley.webp` | [Shirley, the Neighbor](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-075) | rute2004 |
| `locations/sniper-of-la-perle.webp` | [The Sniper of La Perle 1](https://www.gtabase.com/gta-6/map/?feature=playlist#playlist-004) | Conner Shaner |
| `locations/vault-radio.webp` | [The Vault](https://www.gtabase.com/gta-6/map/?feature=nightclub#nightclub-005) | themintsimmer |
| `locations/ghost-cat.webp` | [Ghost Cat](https://www.gtabase.com/gta-6/map/?feature=easter-eggs#easter-egg-101) | hanzireg_98454 |
| `locations/clown-elevator.webp` | [Killer Clown (elevator)](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-186) | Julian Roberg |
| `locations/gentrifier.webp` | [Gentrificator Mask](https://www.gtabase.com/gta-6/map/?feature=hidden-packages#hidden-package-085) | avenros |
| `locations/stash-tower-top.webp` | [Sniper SM69 - Early game](https://www.gtabase.com/gta-6/map/?feature=weapon-spawn#weapon-spawn-005) | repaet |
| `locations/stash-manatee-motel.webp` | [Kingfishers Laird 350](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-013) | Davit Gyulnazaryan |
| `locations/stash-hunter-cabin.webp` | [Swamp Bait Akulus](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-025) | Jandesse Toscano |
| `locations/stash-fishing-shacks.webp` | [Kingfishers W-22](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-014) | Amere Wofford |
| `locations/stash-radar-base.webp` | [Hostile Super400](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-029) | Eric Lee Fuenzalida Godoy |
| `locations/stash-weed-grow.webp` | [Chronic Vatra](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-025) | SAITAMA mito7 |
| `locations/stash-sandbar-warehouse.webp` | [La Polilla Negra KZ-59](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-063) | SAITAMA mito7 |
| `locations/stash-trap-house.webp` | [Chromium W-10](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-057) | Conner Shaner |
| `locations/stash-two-safes.webp` | [Kingpin Heathen](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-075) | Sepehr Ahmadzadeh |
| `locations/stash-building-supply.webp` | [Final Chapter KVGA-12](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-030) | avenros |
| `locations/stash-yellow-train.webp` | [Redneck W-22](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-035) | n3tshiix |
| `locations/stash-barn-trunk.webp` | [Lyle's H&L .38](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#unique-weapon-009) | Alexis Smith |
| `locations/hamlet-screams.webp` | [Marabunta Grande Hobo](https://www.gtabase.com/gta-6/map/?feature=unique-weapon#weapon-spawn-006) | rubenauer89 |
| `locations/drunk-jimmy.webp` | [Jimmy the Drunk](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-346) | sean brooks |
| `locations/iguana-cull.webp` | [Iguana Target Practice](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-062) | Blake McGuire |
| `locations/tractor-revenge.webp` | [Caleb, the Drunk Tractor Driver](https://www.gtabase.com/gta-6/map/?feature=random-event#random-event-047) | HomieVercetti |

### Photos from players and guide sites

Added on 2026-11-30 for 22 secrets that GTABase's map had no photo for. Each is an in-game screenshot, © Rockstar Games, taken by the player or site named below. Each was resized to at most 900 px wide and converted to WebP. Nothing else was changed, and no image with a watermark or drawn-on arrows was used. None of these sources has granted a licence. The same Rockstar tolerance policy described under Terms applies, so keep the credit and the link, and remove a photo if the person or site that took it asks. The page shows each credit under the photo, read from `photoCredit` and `photoSourceUrl` in `src/data/locations.json`.

| File | Source page | Shot by |
| --- | --- | --- |
| `locations/bottle-messages.webp` | [gtabase.com](https://www.gtabase.com/gta-6/map/?feature=message-bottle#message-bottle-001) | GTABase |
| `locations/day-release-sunglasses.webp` | [viced.gg](https://viced.gg/missions/day-release) | Ant, viced.gg |
| `locations/dodos.webp` | [reddit.com](https://www.reddit.com/r/GTA/comments/1y7x4ti/can_you_kill_free_the_chimpanzee_protestors/) | u/Nothing12700 on Reddit |
| `locations/don-gone-pickups.webp` | [gamesradar.com](https://www.gamesradar.com/games/grand-theft-auto/gta-6-chapter-1-walkthrough/22/) | Josh West, GamesRadar+ |
| `locations/final-flush.webp` | [gtabase.com](https://www.gtabase.com/gta-6/map/?feature=easter-eggs) | GTABase |
| `locations/freddie.webp` | [gtabase.com](https://www.gtabase.com/gta-6/strangers/retest-freddies-defenses) | GTABase |
| `locations/gene-ride-home.webp` | [sportskeeda.com](https://www.sportskeeda.com/gta/what-happens-help-gene-gta-6-all-choices-outcomes) | Virat Fumakia, Sportskeeda |
| `locations/gone-fishing-trailer.webp` | [gtabase.com](https://www.gtabase.com/gta-6/missions/gone-fishing) | GTABase |
| `locations/guardian.webp` | [gta6heists.com](https://www.gta6heists.com/robberies/saber-shipping-yard) | Lorenzo Bruno, gta6heists.com |
| `locations/kirk.webp` | [gtabase.com](https://www.gtabase.com/gta-6/map/?feature=bar#bar-012) | Dan, GTABase |
| `locations/la-llorona.webp` | [noobfeed.com](https://www.noobfeed.com/articles/gta-6-ghost-lady-easter-egg) | Ragib Rawnak, NoobFeed |
| `locations/safe-word-practice.webp` | [gtabase.com](https://www.gtabase.com/gta-6/missions/safe-word) | GTABase |
| `locations/satan.webp` | [keengamer.com](https://www.keengamer.com/articles/guides/gta-6-satan-mission-walkthrough-and-hellspawn-shotgun/) | Ali Amir, KeenGamer |
| `locations/stash-biker-garage.webp` | [itemlevel.net](https://itemlevel.net/gta-6-how-to-clear-hog-stars-garage-all-key-valuables-locations-safe-code/) | Christian Gallos, Item Level |
| `locations/stash-black-eagle.webp` | [vice.com](https://www.vice.com/en/article/black-eagle-warehouse-gta-6-safe-code/) | Brent Koepp, VICE |
| `locations/stash-fridge-note.webp` | [gta6heists.com](https://www.gta6heists.com/robberies/janjaks-garage) | Lorenzo Bruno, gta6heists.com |
| `locations/stash-gravel-yard.webp` | [games.gg](https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-hamlet-warehouse-location-early-game-money/) | Abdalla, games.gg |
| `locations/stash-motel-door.webp` | [reddit.com](https://www.reddit.com/r/Scarface/comments/1y3j84c/look_what_i_found_in_gta_6/) | u/vegetastolemygirl on Reddit |
| `locations/stash-purple-smoke.webp` | [theclick.gg](https://www.theclick.gg/gta-6-meteorite-crash-site/) | The Click |
| `locations/stash-recording-studio.webp` | [gta6heists.com](https://www.gta6heists.com/robberies/sound4sound-studio) | Lorenzo Bruno, gta6heists.com |
| `locations/stash-rhett-note.webp` | [gta6map.net](https://www.gta6map.net/wiki/gta-6/guides/gta-6-how-to-rob-sunrise-rv-park) | Hasan, gta6map.net |
| `locations/stash-rooftop-kit.webp` | [dualshockers.com](https://www.dualshockers.com/gta-6-dexters-apartment/) | Melissa Sarnowski, DualShockers |

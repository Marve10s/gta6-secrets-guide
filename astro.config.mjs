import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://gta6-secrets-guide.vercel.app",
  redirects: {
    "/rides": "/items/cars/",
    "/rides/[slug]": "/regions/[slug]",
    "/best": "/items/",
    "/best/cars": "/items/cars/",
    "/best/weapons": "/items/weapons/",
    "/best/upgrades": "/items/cars/#upgrade-guide",
    "/rewards": "/items/",
    "/rewards/boost": "/items/boosts/",
    "/rewards/weapon": "/items/weapons/",
    "/rewards/vehicle": "/items/cars/",
    "/rewards/cash": "/items/cash/",
    "/rewards/wearable": "/items/clothing/",
    "/rewards/unlock": "/items/unlocks/",
    "/rewards/none": "/items/",
  },
});

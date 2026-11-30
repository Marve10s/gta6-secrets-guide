import { defineConfig } from "astro/config";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : "http://localhost:4321",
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

import { rewards as mysteryRewards } from "./extra/mysteries";
import { rewards as lootRewards } from "./extra/loot";
import { rewards as encounterRewards } from "./extra/encounters";

export type RewardKind = "boost" | "weapon" | "vehicle" | "cash" | "wearable" | "unlock" | "none";

export type Reward = {
  kind: RewardKind;
  teaser: string;
  name: string;
  detail: string | null;
  stats?: { label: string; value: string }[];
};

export const rewardKindLabels: Record<RewardKind, string> = {
  boost: "Stat boost",
  weapon: "Weapon",
  vehicle: "Vehicle",
  cash: "Cash",
  wearable: "Clothing or tattoo",
  unlock: "World unlock",
  none: "No real reward",
};

const baseRewards: Record<string, Reward[]> = {
  kirk: [
    {
      kind: "cash",
      teaser: "Cash for each mission",
      name: "Mission payouts",
      detail: "About $1,000 for the first mission. One guide says up to about $11,000 across the chain, depending on a choice at the end.",
    },
  ],
  scarlet: [
    {
      kind: "none",
      teaser: "Nothing worth chasing, just the story",
      name: "No payout",
      detail: "About $30 can be taken from a tip jar. It still counts toward the Strangers & Freaks trophy.",
    },
  ],
  freddie: [
    {
      kind: "cash",
      teaser: "Cash, or an SUV, depending on a choice",
      name: "Mission payout",
      detail: "Leaving at the end pays about $6,250. Other guides report $5,000 to $10,000.",
    },
    {
      kind: "vehicle",
      teaser: "An SUV you can keep",
      name: "Freddie's Dubsta",
      detail: "Staying at the end gets you the SUV. Register it to keep it. It rates better than a standard Dubsta.",
      stats: [
        { label: "Class", value: "Luxury SUV, all-wheel drive" },
        { label: "Speed", value: "6.5 / 10" },
        { label: "Acceleration", value: "7.6 / 10" },
        { label: "Road handling", value: "3.9 / 10" },
        { label: "Off-road handling", value: "5.0 / 10" },
        { label: "Strength", value: "3.0 / 10" },
      ],
    },
    {
      kind: "unlock",
      teaser: "A new kind of weather",
      name: "Hurricanes",
      detail: "Hurricanes start happening in Leonida from now on.",
    },
  ],
  "final-flush": [
    {
      kind: "boost",
      teaser: "Permanent Stamina boost",
      name: "Max Stamina increase",
      detail: "Permanent, for the character who finishes it.",
    },
  ],
  kyle: [
    {
      kind: "cash",
      teaser: "Cash for each mission",
      name: "Mission payouts",
      detail: "About $500 plus $1,000 early on. One choice in the last mission pays $5,000.",
    },
    {
      kind: "boost",
      teaser: "A temporary boost item",
      name: "Mutated strawberry",
      detail: "Gives temporary stat boosts when used.",
    },
  ],
  "missing-persons": [
    {
      kind: "wearable",
      teaser: "Alvan's glasses, if you finish it alone",
      name: "Alvan's glasses",
      detail: "Only on the solo ending. One guide also listed weapons here, but other guides show those are shop items or a reward from a different secret.",
    },
    {
      kind: "none",
      teaser: "Or a relationship boost with your partner",
      name: "Relationship boost",
      detail: "The ending where you go back with your partner gives no weapons.",
    },
  ],
  "alien-dreams": [
    {
      kind: "boost",
      teaser: "Permanent boosts to three stats",
      name: "Health, Stamina and Focus increases",
      detail: "Permanent, and only for the character who was abducted. Also unlocks the trophy The Truth Is Out There.",
    },
  ],
  satan: [
    {
      kind: "weapon",
      teaser: "A unique shotgun",
      name: "Hellspawn Comshot 12",
      detail: "Pick it up before you leave. Its stats match the standard Comshot 12, so the difference is the look. It can't be modified.",
      stats: [
        { label: "Class", value: "Semi-auto combat shotgun" },
        { label: "Damage", value: "7.7 / 10" },
        { label: "Accuracy", value: "4.2 / 10" },
        { label: "Handling", value: "4.0 / 10" },
        { label: "Range", value: "2.5 / 10" },
        { label: "Magazine", value: "7 rounds" },
      ],
    },
    {
      kind: "boost",
      teaser: "Permanent Health boost",
      name: "Max Health increase",
      detail: "Permanent.",
    },
    {
      kind: "wearable",
      teaser: "A shirt and tattoos",
      name: "Circles of Hell shirt and demon tattoos",
      detail: null,
    },
  ],
  manhunt: [
    {
      kind: "cash",
      teaser: "A large cash payout",
      name: "Cash",
      detail: "Most guides say about $15,000. Reports range from $10,000 to $30,000.",
    },
    {
      kind: "weapon",
      teaser: "A sniper rifle",
      name: "Island Poacher FF-50",
      detail: "Take it before you leave the island, or it's gone. More accurate and longer range than the standard FF-50, but it handles much worse and can't be modified.",
      stats: [
        { label: "Class", value: "Sniper rifle" },
        { label: "Damage", value: "8.5 / 10" },
        { label: "Accuracy", value: "9.0 / 10" },
        { label: "Handling", value: "1.4 / 10" },
        { label: "Range", value: "8.5 / 10" },
        { label: "Magazine", value: "5 rounds" },
      ],
    },
  ],
  mushroom: [
    {
      kind: "boost",
      teaser: "Permanent Stamina boost",
      name: "Max Stamina increase",
      detail: "Only for the character who opens the package. Choosing Give Up forfeits it.",
    },
    {
      kind: "wearable",
      teaser: "A tattoo",
      name: "Mind Maze Left Leg tattoo",
      detail: null,
    },
  ],
  "papa-audacity": [
    {
      kind: "cash",
      teaser: "A big payout, if you time it right",
      name: "DacityCoin sale",
      detail: "About $22,000 to $25,000. Sell before the final jump in the last mission, or the payout is gone.",
    },
    {
      kind: "vehicle",
      teaser: "An off-road truck",
      name: "AudaCity Sandking",
      detail: "Best off-road. It can be registered.",
      stats: [
        { label: "Class", value: "Off-road pickup" },
        { label: "Speed", value: "3.3 / 10" },
        { label: "Acceleration", value: "4.1 / 10" },
        { label: "Road handling", value: "3.0 / 10" },
        { label: "Off-road handling", value: "6.7 / 10" },
        { label: "Strength", value: "3.2 / 10" },
      ],
    },
  ],
  dodos: [
    {
      kind: "cash",
      teaser: "Some cash by the end",
      name: "Cash",
      detail: "About $5,000 per KeenGamer. The first mission pays nothing.",
    },
  ],
  "no-paws": [
    {
      kind: "weapon",
      teaser: "A unique SMG, or cash instead",
      name: "Furry DW-9",
      detail: "You choose between the SMG and cash at the end. Nearly the same as a standard DW-9, a little less accurate and a little easier to handle. The hideout's armory stays open to you afterwards.",
      stats: [
        { label: "Class", value: "SMG, full auto" },
        { label: "Damage", value: "4.2 / 10" },
        { label: "Accuracy", value: "4.2 / 10" },
        { label: "Handling", value: "7.1 / 10" },
        { label: "Range", value: "4.0 / 10" },
        { label: "Magazine", value: "30 rounds" },
      ],
    },
    {
      kind: "cash",
      teaser: "The cash option",
      name: "Cash",
      detail: "$12,500 to $15,000 depending on the guide.",
    },
  ],
  "russo-bunkers": [
    {
      kind: "weapon",
      teaser: "A rare pistol",
      name: "Russo's 1922 Pistol",
      detail: "Same stats as the standard 1922. It's a collectible with a special stamp and can't be modified.",
      stats: [
        { label: "Class", value: "Heavy pistol" },
        { label: "Damage", value: "5.5 / 10" },
        { label: "Accuracy", value: "4.8 / 10" },
        { label: "Handling", value: "8.0 / 10" },
        { label: "Range", value: "4.6 / 10" },
        { label: "Magazine", value: "8 rounds" },
      ],
    },
    {
      kind: "weapon",
      teaser: "A rare assault rifle",
      name: "Cold War 556 Assault Rifle",
      detail: "More accurate and longer range than the standard 556, with worse handling. Can't be modified.",
      stats: [
        { label: "Class", value: "Assault rifle" },
        { label: "Damage", value: "5.0 / 10" },
        { label: "Accuracy", value: "7.5 / 10" },
        { label: "Handling", value: "4.0 / 10" },
        { label: "Range", value: "7.3 / 10" },
        { label: "Magazine", value: "30 rounds" },
      ],
    },
    {
      kind: "vehicle",
      teaser: "An old military vehicle with a cannon",
      name: "Hauners Ridgway tank",
      detail: "You can't register it or store it in a garage. It respawns at the bunker, so you can come back for it.",
      stats: [{ label: "Class", value: "Military, fires explosive shells" }],
    },
  ],
  "crab-outpost": [
    {
      kind: "weapon",
      teaser: "A legendary SMG",
      name: "Crabshack VF5",
      detail: "TheGamer says you can pick it up again from any weapons locker. A little less accurate than the standard VF5, a little easier to handle. Can't be modified.",
      stats: [
        { label: "Class", value: "SMG, full auto" },
        { label: "Damage", value: "4.2 / 10" },
        { label: "Accuracy", value: "4.2 / 10" },
        { label: "Handling", value: "7.1 / 10" },
        { label: "Range", value: "4.5 / 10" },
        { label: "Magazine", value: "30 rounds" },
      ],
    },
    {
      kind: "vehicle",
      teaser: "A jet ski",
      name: "Jet ski",
      detail: null,
    },
    {
      kind: "cash",
      teaser: "Cash in a bag and a safe",
      name: "Marked bills and safe cash",
      detail: "About $10,000 in marked bills plus $1,100 in the safe.",
    },
  ],
  "cool-dog": [
    {
      kind: "cash",
      teaser: "A little cash",
      name: "Wallet",
      detail: "About $1,218.",
    },
    {
      kind: "wearable",
      teaser: "Sunglasses",
      name: "Sunglasses",
      detail: "In a box near the overturned boat.",
    },
  ],
  "tenebrae-lux": [
    {
      kind: "unlock",
      teaser: "A hidden ending",
      name: "Tenebrae Lux secret ending",
      detail: "Game Rant says it also opens a timed challenge.",
    },
  ],
  "egg-tower": [
    {
      kind: "unlock",
      teaser: "A secret cutscene",
      name: "Secret cutscene",
      detail: "The top of the tower is also a BASE jump start point.",
    },
  ],
  "ghost-ship": [
    {
      kind: "weapon",
      teaser: "A unique blade",
      name: "Cursed Knife",
      detail: "A unique version of the combat knife. Guides disagree on whether it can be thrown.",
      stats: [{ label: "Class", value: "Knife" }],
    },
  ],
  "tallaloko-room": [
    {
      kind: "weapon",
      teaser: "A unique blade",
      name: "Tallaloko Knife",
      detail: "A unique combat knife with an ornate handle.",
      stats: [{ label: "Class", value: "Knife" }],
    },
    {
      kind: "cash",
      teaser: "Valuables worth a lot",
      name: "Valuables",
      detail: "Guides disagree on the value, from about $7,000 to $67,000. Sell them to Yasmani. The underwater safe also holds a meteorite.",
    },
  ],
  "doms-charger": [
    {
      kind: "vehicle",
      teaser: "A free muscle car",
      name: "Bravado DriveShaft Gauntlet",
      detail: "A rusty supercharged 1969 Gauntlet. Register it with Moses to keep it. The first registration can be free.",
      stats: [
        { label: "Class", value: "Muscle car, rear-wheel drive" },
        { label: "Speed", value: "6.3 / 10" },
        { label: "Acceleration", value: "6.3 / 10" },
        { label: "Road handling", value: "3.7 / 10" },
        { label: "Off-road handling", value: "3.9 / 10" },
        { label: "Strength", value: "3.0 / 10" },
      ],
    },
  ],
  "brians-penumbra": [
    {
      kind: "vehicle",
      teaser: "A free tuner car",
      name: "Maibatsu Penumbra FF",
      detail: "Needs a free garage slot. Register it with Moses to keep it. Registering means a respray, which removes the movie paint, but Vice Vinyl or Vice City Customs can restore the look. It rates well above a standard Penumbra.",
      stats: [
        { label: "Class", value: "Sports coupe, front-wheel drive" },
        { label: "Speed", value: "7.2 / 10" },
        { label: "Acceleration", value: "7.6 / 10" },
        { label: "Road handling", value: "5.8 / 10" },
        { label: "Off-road handling", value: "1.9 / 10" },
        { label: "Strength", value: "3.0 / 10" },
      ],
    },
  ],
  "vanessas-growler": [
    {
      kind: "vehicle",
      teaser: "A free sports car",
      name: "Pfister Growler (pink)",
      detail: "Claim it before the end of Chapter 3. Guides disagree on whether you need to register it.",
      stats: [
        { label: "Class", value: "Sports car, rear-wheel drive" },
        { label: "Speed", value: "5.4 / 10" },
        { label: "Acceleration", value: "6.1 / 10" },
        { label: "Road handling", value: "6.5 / 10" },
        { label: "Off-road handling", value: "3.8 / 10" },
        { label: "Strength", value: "3.0 / 10" },
      ],
    },
  ],
  marbelle: [
    {
      kind: "cash",
      teaser: "Cash and a valuable",
      name: "Cash and a Crowex Ambassador watch",
      detail: "Guides don't agree on the amount.",
    },
  ],
  guardian: [
    {
      kind: "weapon",
      teaser: "A unique weapon",
      name: "Guardian ES18",
      detail: "An engraved gold-and-silver ES18. Slightly more accurate than the standard one, worse handling. Can't be modified.",
      stats: [
        { label: "Class", value: "Burst-fire pistol" },
        { label: "Damage", value: "4.2 / 10" },
        { label: "Accuracy", value: "4.6 / 10" },
        { label: "Handling", value: "7.7 / 10" },
        { label: "Range", value: "4.8 / 10" },
        { label: "Magazine", value: "30 rounds" },
      ],
    },
  ],
  "portal-2002": [
    {
      kind: "wearable",
      teaser: "A classic shirt",
      name: "Hawaiian shirt",
      detail: null,
    },
    {
      kind: "vehicle",
      teaser: "A motorcycle",
      name: "Western Malibu Zombie Bobber",
      detail: "Some guides call it American Glory. It can be registered. It may not come back if destroyed before then.",
      stats: [
        { label: "Class", value: "Motorcycle, bobber" },
        { label: "Speed", value: "5.7 / 10" },
        { label: "Acceleration", value: "6.4 / 10" },
        { label: "Road handling", value: "5.5 / 10" },
        { label: "Off-road handling", value: "3.3 / 10" },
        { label: "Strength", value: "4.0 / 10" },
      ],
    },
    {
      kind: "unlock",
      teaser: "A vehicle paint job",
      name: "Vice Vinyl livery",
      detail: null,
    },
  ],
  "capri-cops": [
    {
      kind: "weapon",
      teaser: "A unique shotgun",
      name: "CPD Moreland 850",
      detail: "It's in the police car's trunk. Take it before you leave, or you may never get it again. More accurate than the standard Moreland 850, worse handling. Can't be modified.",
      stats: [
        { label: "Class", value: "Pump-action shotgun" },
        { label: "Damage", value: "7.5 / 10" },
        { label: "Accuracy", value: "4.9 / 10" },
        { label: "Handling", value: "4.9 / 10" },
        { label: "Range", value: "2.5 / 10" },
        { label: "Magazine", value: "8 rounds" },
      ],
    },
  ],
  pentagram: [
    {
      kind: "none",
      teaser: "No confirmed reward yet",
      name: "Nothing confirmed",
      detail: "Fan guides report no reward so far.",
    },
  ],
};

export const rewards: Record<string, Reward[]> = { ...baseRewards, ...mysteryRewards, ...lootRewards, ...encounterRewards };

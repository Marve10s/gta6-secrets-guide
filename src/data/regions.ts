export type RegionGuide = {
  name: string;
  slug: string;
  pin: { x: number; y: number; label: string | null };
  mapTile: { src: string; alt: string; width: number; height: number };
  photo: { src: string; alt: string; caption: string } | null;
};

export const regionGuides: RegionGuide[] = [
  {
    name: "Vice City",
    slug: "vice-city",
    pin: { x: 77.6, y: 51.4, label: null },
    mapTile: {
      src: "/images/map/vice-city.webp",
      width: 1000,
      height: 666,
      alt: "Official map detail: Vice City, its bay islands and Vice Beach on the east coast of Leonida.",
    },
    photo: {
      src: "/images/region-vice-city.webp",
      alt: "Downtown Vice City at night, its towers lit in pink and gold above canals and rooftops.",
      caption: "Downtown Vice City",
    },
  },
  {
    name: "South Vice-Dale County",
    slug: "south-vice-dale-county",
    pin: { x: 64, y: 69.6, label: null },
    mapTile: {
      src: "/images/map/south-vice-dale.webp",
      width: 1400,
      height: 350,
      alt: "Official map detail: South Vice-Dale, from the airport and Southside down to Peregrine Bay.",
    },
    photo: null,
  },
  {
    name: "Key Lento and Hamlet",
    slug: "key-lento-and-hamlet",
    pin: { x: 61.4, y: 83.2, label: null },
    mapTile: {
      src: "/images/map/key-lento-hamlet.webp",
      width: 1000,
      height: 667,
      alt: "Official map detail: Hamlet and the chain of keys running south to Key Lento.",
    },
    photo: {
      src: "/images/region-leonida-keys.webp",
      alt: "A seaplane over the Leonida Keys, with a long road bridge running towards Vice City on the horizon.",
      caption: "The Leonida Keys",
    },
  },
  {
    name: "Mariana County",
    slug: "mariana-county",
    pin: { x: 41, y: 70, label: null },
    mapTile: {
      src: "/images/map/mariana-county.webp",
      width: 1000,
      height: 666,
      alt: "Official map detail: Mariana County, with Grassrivers, Watson Bay and the wetlands of the south-west.",
    },
    photo: {
      src: "/images/region-grassrivers.webp",
      alt: "A wooden dock and stilt house in the Grassrivers swamp, a seaplane moored beside it and Vice City far behind.",
      caption: "Grassrivers",
    },
  },
  {
    name: "Capri",
    slug: "capri",
    pin: { x: 21.6, y: 52.4, label: null },
    mapTile: {
      src: "/images/map/capri.webp",
      width: 1400,
      height: 350,
      alt: "Official map detail: the town of Capri on Capri Sound, on the west coast of Leonida.",
    },
    photo: null,
  },
  {
    name: "Port Gellhorn",
    slug: "port-gellhorn",
    pin: { x: 39.6, y: 35.4, label: null },
    mapTile: {
      src: "/images/map/port-gellhorn.webp",
      width: 1000,
      height: 666,
      alt: "Official map detail: Port Gellhorn and Draper Island on the north-west coast.",
    },
    photo: {
      src: "/images/region-port-gellhorn.webp",
      alt: "Low houses, a water tower and palm trees in Port Gellhorn under an orange sunset.",
      caption: "Port Gellhorn",
    },
  },
  {
    name: "Lummox County",
    slug: "lummox-county",
    pin: { x: 61.8, y: 20, label: null },
    mapTile: {
      src: "/images/map/lummox-county.webp",
      width: 1000,
      height: 666,
      alt: "Official map detail: Lummox County in the north, around Mount Kalaga National Park.",
    },
    photo: {
      src: "/images/region-mount-kalaga.webp",
      alt: "A panther and several deer drinking at a forest stream in Mount Kalaga National Park.",
      caption: "Mount Kalaga National Park",
    },
  },
  {
    name: "Leonard County",
    slug: "leonard-county",
    pin: { x: 82, y: 35.8, label: null },
    mapTile: {
      src: "/images/map/leonard-county.webp",
      width: 1400,
      height: 350,
      alt: "Official map detail: Leonard County around Lake Leonida, with Waning Sands on the Atlantic coast.",
    },
    photo: null,
  },
  {
    name: "Out at sea",
    slug: "out-at-sea",
    pin: { x: 12.8, y: 60.6, label: "Out at sea" },
    mapTile: {
      src: "/images/map/out-at-sea.webp",
      width: 1000,
      height: 667,
      alt: "Official map detail: the compass rose in the open water of the Gulf of Leonida.",
    },
    photo: {
      src: "/images/region-out-at-sea.webp",
      alt: "Divers and a sea turtle over a coral reef in clear blue water.",
      caption: "A reef off the Leonida Keys",
    },
  },
  {
    name: "All over Leonida",
    slug: "all-over-leonida",
    pin: { x: 84.5, y: 12.5, label: "All over Leonida" },
    mapTile: {
      src: "/images/map/all-over-leonida.webp",
      width: 1000,
      height: 675,
      alt: "Official map detail: the Great Seal of the State of Leonida from the corner of the map.",
    },
    photo: {
      src: "/images/region-leonida-highway.webp",
      alt: "A highway running through a red-rock cutting in the hills of Mount Kalaga National Park.",
      caption: "Mount Kalaga National Park",
    },
  },
];

export const regionPicture = (guide: RegionGuide) =>
  guide.photo
    ? { src: guide.photo.src, width: 1500, height: 844 }
    : { src: guide.mapTile.src, width: guide.mapTile.width, height: guide.mapTile.height };

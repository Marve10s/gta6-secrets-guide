const solid = (d: string) => `<path fill-rule="evenodd" d="${d}"/>`;

const soft = (d: string) => `<path opacity=".5" d="${d}"/>`;

const line = (d: string, width = 3) =>
  `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const softLine = (d: string, width = 3) =>
  `<path opacity=".5" d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

const disc = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;

const ring = (cx: number, cy: number, r: number, width = 3) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="${width}"/>`;

const wheel = (cx: number, cy: number, r: number) =>
  solid(
    `M${cx} ${cy - r}a${r} ${r} 0 1 0 0 ${2 * r} ${r} ${r} 0 0 0 0 ${-2 * r}Zm0 ${r - 1.9}a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Z`,
  );

const bust = "M5 28.5c0-6.5 4.5-10 11-10s11 3.5 11 10Z";

const waves = softLine(
  "M2 29.5c2.5-1.8 5-1.8 7.5 0s5 1.8 7.5 0 5-1.8 7.5 0 5 1.8 7.5 0 5-1.8 7.5 0 5 1.8 7.5 0 5-1.8 7.5 0 5 1.8 7.5 0",
  2.2,
);

const squareIcons = {
  close: line("M8 8l16 16M24 8 8 24", 3.6),
  grid: solid("M4 4h10v10H4Zm14 0h10v10H18ZM4 18h10v10H4Zm14 0h10v10H18Z"),
  key: ring(10, 16, 6, 3.4) + line("M16 16h13M23.5 16v5M28.5 16v4", 3.4),
  signal:
    disc(16, 16, 3.2) +
    line("M10.6 10.6a7.6 7.6 0 0 0 0 10.8M21.4 10.6a7.6 7.6 0 0 1 0 10.8", 2.8) +
    softLine("M6 6a14.2 14.2 0 0 0 0 20M26 6a14.2 14.2 0 0 1 0 20", 2.8),
  boost: solid("M4 14 16 3l12 11v5.5L16 8.5 4 19.5Z") + soft("M4 25 16 14l12 11v5.5L16 19.5 4 30.5Z"),
  weapon: ring(16, 16, 8.5) + line("M16 2v5.5M16 24.5V30M2 16h5.5M24.5 16H30") + disc(16, 16, 2.4),
  vehicle:
    solid("M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26Zm0 3.6a9.4 9.4 0 1 1 0 18.8 9.4 9.4 0 0 1 0-18.8Z") +
    disc(16, 16, 3.4) +
    line("M6.5 15h7M18.5 15h7M16 19v7", 3.2),
  cash:
    soft("M8 5h21v13h-2V9H8Z") +
    solid("M3 11h22v16H3Zm11 4.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"),
  wearable: solid("M11 4 3 8l3 6.5 3-1.2V28h14V13.3l3 1.2L29 8l-8-4c-.8 2-2.6 3.2-5 3.2S11.8 6 11 4Z"),
  unlock:
    ring(16, 16, 12) +
    line("M16 4c-4 3-6 7-6 12s2 9 6 12c4-3 6-7 6-12s-2-9-6-12Z", 2.4) +
    line("M4.5 16h23", 2.4),
  none: ring(16, 16, 11.5) + line("M8 24 24 8"),
  "side-job":
    line("M11.5 10V6.5h9V10") +
    solid("M3 10h26v17H3Zm0 6.5v1.6h10v-1.6Zm16 0v1.6h10v-1.6Z") +
    solid("M14.2 15h3.6v5h-3.6Z"),
  mystery: line("M10.5 11a5.5 5.5 0 1 1 8.6 4.6c-1.9 1.3-3.1 2.4-3.1 4.9", 4.2) + disc(16, 26.6, 2.5),
  ride:
    solid("M9.5 9.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM8 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z") +
    solid("M15 14.2h14.5v3.6H27v3.4h-3.2v-3.4h-2v2.4h-3.2v-2.4H15Z"),
  loot:
    solid("M4 13.5c0-4.2 3-7.5 7-7.5h10c4 0 7 3.3 7 7.5Z") +
    solid("M4 16h9.8v3.7h4.4V16H28v11H4Z") +
    solid("M14.8 12.5h2.4v5.2h-2.4Z"),
  night:
    solid("M26 19.5A11 11 0 1 1 12.5 6a10 10 0 0 0 13.5 13.5Z") +
    solid("m24.5 3 1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2Z"),
  day:
    disc(16, 16, 6.5) +
    line("M16 2v4M16 26v4M2 16h4M26 16h4M6.1 6.1l2.8 2.8M23.1 23.1l2.8 2.8M6.1 25.9l2.8-2.8M23.1 8.9l2.8-2.8"),
  anytime: ring(16, 16, 11.5) + line("M16 9.5v7l4.5 3"),
  lucia:
    disc(15, 10, 5.5) +
    solid(bust) +
    solid("M17.5 4.2c5.5-.7 9.5 3.3 8.5 9.8l-2.7-1.3c0-3-1.8-4.7-4.8-5.2Z"),
  jason: disc(16, 10.5, 5.5) + solid(bust) + solid("M9.8 6.8h16.7a1.5 1.5 0 0 1 0 3H9.8Z"),
  either:
    disc(11.5, 11, 4.8) +
    solid("M2.5 28.5c0-5.5 3.8-8.8 9-8.8s9 3.3 9 8.8Z") +
    `<g opacity=".5">${disc(22, 9, 4.3)}${solid("M17.7 17.6c1.2-.6 2.7-.9 4.3-.9 4.8 0 8 2.8 8 7.8v1h-7.2c-.7-3.3-2.4-6-5.1-7.9Z")}</g>`,
  both:
    disc(11.5, 11, 4.8) +
    solid("M2.5 28.5c0-5.5 3.8-8.8 9-8.8s9 3.3 9 8.8Z") +
    disc(22, 9, 4.3) +
    solid("M17.7 17.6c1.2-.6 2.7-.9 4.3-.9 4.8 0 8 2.8 8 7.8v1h-7.2c-.7-3.3-2.4-6-5.1-7.9Z"),
  missable:
    solid("M7 3.5h18v3H7ZM7 25.5h18v3H7Z") +
    soft("M9.5 6.5h13c0 5.5-3.8 6.8-3.8 9.5s3.8 4 3.8 9.5h-13c0-5.5 3.8-6.8 3.8-9.5S9.5 12 9.5 6.5Z") +
    solid("M12.5 9.5h7c-.6 2.2-1.8 3.4-3.5 4.5-1.7-1.1-2.9-2.3-3.5-4.5ZM11 25.5c.5-3.2 2.7-4.7 5-5.8 2.3 1.1 4.5 2.6 5 5.8Z"),
  chapter: solid("M8 3h16v26l-8-6.5L8 29Z"),
  lock:
    line("M10.5 14v-3.5a5.5 5.5 0 0 1 11 0V14") +
    solid("M6 14h20v14H6Zm10 3.8a2.2 2.2 0 0 0-1.1 4.1v2.3h2.2v-2.3a2.2 2.2 0 0 0-1.1-4.1Z"),
  pin: solid(
    "M16 2.5c-5.5 0-10 4.3-10 9.8C6 19 16 29.5 16 29.5S26 19 26 12.3c0-5.5-4.5-9.8-10-9.8Zm0 5.8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z",
  ),
  map: solid("M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3Zm7.3-.3v19.2l1.4-.5V6.2Zm10 1.1v19.2l1.4.5V8.3Z"),
  star: solid("m16 2.5 4 8.6 9.4 1.2-6.9 6.5 1.8 9.3L16 23.5l-8.3 4.6 1.8-9.3-6.9-6.5L12 11.1Z"),
  eye:
    solid("M2 16C6 9.3 10.5 6 16 6s10 3.3 14 10c-4 6.7-8.5 10-14 10S6 22.7 2 16Zm14-6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z") +
    disc(16, 16, 2.8),
  check: line("M6 17l6.5 6.5L26 9", 4.2),
  chevron: line("M12 6l10 10-10 10", 4.2),
  home: solid("M16 3 2.5 15h4.3v13h6.7v-8.5h5V28h6.7V15h4.3Z"),
  trophy: solid(
    "M9 4h14v3h5v4a6 6 0 0 1-6 6h-.6a7 7 0 0 1-3.4 3.7V24h4v4H10v-4h4v-3.3a7 7 0 0 1-3.4-3.7H10a6 6 0 0 1-6-6V7h5Zm0 6H7v1a3 3 0 0 0 2 2.8Zm14 0v3.8a3 3 0 0 0 2-2.8v-1Z",
  ),
  wrench: solid(
    "M21.5 3a7.5 7.5 0 0 0-7.1 9.9l-9.8 9.8a3.3 3.3 0 0 0 4.7 4.7l9.8-9.8A7.5 7.5 0 0 0 28.6 8l-4.8 4.8-4.1-.5-.5-4.1L24 3.4a7.5 7.5 0 0 0-2.5-.4Z",
  ),
  steps: disc(6, 8, 2.8) + disc(6, 16, 2.8) + disc(6, 24, 2.8) + line("M13.5 8H28M13.5 16H28M13.5 24H28", 3.6),
};

const wideIcons = {
  shotgun:
    soft("M2 13 15 9.5v9L2 23Z") +
    solid("M15 9.5h17v9H15ZM32 9.5h30v4.2H32ZM32 14.8h25v3.4H32ZM38 13.5h14.5v7.5H38Z") +
    line("M25 18.5c0 3.2-1.6 4.5-4.8 4.5", 2.3),
  smg:
    softLine("M16 11H6v9.5", 2.6) +
    solid("M16 9h28v8H16ZM44 11.2h10v3.4H44ZM39 6.3h3.5V9H39Z") +
    solid("M30 17h6.5v13.5H30Z") +
    soft("M19 17h6.5L23 27.5h-6.5Z"),
  sniper:
    soft("M2 12h14v7.5H9l-2 3H2Z") +
    solid("M16 12h18v6.5H16ZM34 13.6h24v2.8H34ZM57.5 12.3H62v5.4h-4.5Z") +
    solid("M18.5 5.8h17v3.4h-17ZM15 4.5h4v6h-4ZM35 4.5h4v6h-4ZM21 9.2h2.5V12H21ZM30 9.2h2.5V12H30Z") +
    solid("M26 18.5h5v5.5h-5Z") +
    soft("M18 18.5h5L21.5 27h-5Z") +
    line("M46 16.5l-3 11.5M46 16.5l4 11.5", 2.2),
  pistol:
    solid("M12 7h40v8.5H12ZM48.5 4.8h2.8V7h-2.8ZM13 15.5h28V19H13Z") +
    line("M39 19c0 4-2.5 5.8-7 5.8", 2.3) +
    soft("M15 19h13L24.5 30.5h-13Z"),
  rifle:
    soft("M3 11h13v8L3 22.5Z") +
    solid("M16 10h22v8H16ZM38 11h14v6H38ZM52 12.6h9.5v2.6H52ZM56 8.8h2.2v3.8H56ZM20 7.4h10V10H20Z") +
    solid("M28 18h6.5L37 29.5h-6.5Z") +
    soft("M19 18h5.5l-2 9.5H17Z"),
  knife:
    soft("M9.5 12.3h14.5v7.4H9.5a3.7 3.7 0 0 1 0-7.4Z") +
    solid("M24 9h3.2v14H24Z") +
    solid("M27.2 11.5h22c5 0 9.3 2.7 11.8 7-6 1.8-12.3 2.5-19.8 2.5h-14Z"),
  suv:
    solid(
      "M4 23V9l2-2h30l8 7 13 1.5 3 3V23h-5a7 7 0 0 0-14 0H24a7 7 0 0 0-14 0ZM8 10v4.5h11V10Zm13.5 0v4.5H41L36 10Z",
    ) +
    solid("M10 4h22v1.5H10Z") +
    wheel(17, 23, 5.4) +
    wheel(48, 23, 5.4),
  pickup:
    solid(
      "M3 22v-8h22V7.5h13l7 7 13 1.5 3 3v3h-5a7.5 7.5 0 0 0-15 0H25a7.5 7.5 0 0 0-15 0ZM28 10.3v4.2h13l-4.2-4.2ZM5 16.3v1.3h17.5v-1.3Z",
    ) +
    wheel(17.5, 22.5, 5.9) +
    wheel(48.5, 22.5, 5.9),
  muscle:
    solid(
      "M3 23v-7l2-2.5h9l8-5.5h14l6 5.5h13l5 1.5 1 3v5h-6a7 7 0 0 0-14 0H23a7 7 0 0 0-14 0ZM21.5 10.2l-4 3.3h11v-3.3Zm9 0v3.3h8.2l-3.6-3.3Z",
    ) +
    solid("M46 11.8h5.5v1.7H46Z") +
    wheel(16, 23, 5.2) +
    wheel(48, 23, 5.2),
  sports:
    solid(
      "M3 23v-5.5l3-2.5 10-1 7-5h11l8 6 13.5 2.5c3 .6 5.5 1.5 5.5 4v1.5h-7a7 7 0 0 0-14 0H23a7 7 0 0 0-14 0ZM24.5 11l-6 4H38l-5-4Z",
    ) +
    wheel(16, 23, 5.2) +
    wheel(47, 23, 5.2),
  motorcycle:
    ring(11, 21.5, 6.6, 3.2) +
    ring(53, 21.5, 6.6, 3.2) +
    line("M53 21.5 44 7M38.5 6h7", 2.8) +
    line("M11 21.5l13-4.5", 2.8) +
    solid("M25 10.5c4.5-2 9.5-2 14 0l3.5 5.5H22Z") +
    soft("M9 12.5c5-1.8 10-1.5 14 .5l1.5 3H12Z") +
    solid("M23 17.5h17l-4 9h-9Z") +
    softLine("M15 28h14", 2.4),
  military:
    soft("M20 6.5h18l3 6H18Z") +
    solid("M40 8h20v3H40ZM58.5 6.8H63v5.4h-4.5ZM11 13.5h38l7 5H6Z") +
    solid(
      "M8 20h48a5 5 0 0 1 0 10H8a5 5 0 0 1 0-10Zm2 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
    ),
  jetski:
    soft("M10 13h18l4 4H8Z") +
    solid("M4 17h30l8-6h6l-3 6h9c3 0 5 1 6 2.5-4 4-9 5.5-16 5.5H14c-5 0-8.5-3-10-8Z") +
    line("M44.5 11l-2-4.5M39.5 6.5h6", 2.4) +
    waves,
  sedan:
    solid(
      "M3 23v-6l3-2.5 10-1 6-5.5h16l8 6 11 1.5 3 2.5V23h-6a7 7 0 0 0-14 0H23a7 7 0 0 0-14 0ZM23.5 10.5l-4 4h10v-4Zm8.5 0v4h10.5l-5-4Z",
    ) +
    wheel(16, 23, 5.2) +
    wheel(47, 23, 5.2),
  van:
    solid(
      "M3 23V6.5l2-2h33l10 9 10 1.5 3 3V23h-6a7 7 0 0 0-14 0H24a7 7 0 0 0-14 0ZM36.5 7.5v6H45l-6.5-6ZM33 7.5h1.3V21H33Z",
    ) +
    wheel(17, 23, 5.4) +
    wheel(48, 23, 5.4),
  truck:
    solid("M2 4h36v15.5H2Z") +
    soft("M2 20.5h39V23H2Z") +
    solid(
      "M40 23V8.5h10l6 7 4.5 1.2 1.5 2V23h-5.7a6.3 6.3 0 0 0-12.6 0ZM43 11v4.5h10.2L49.3 11Z",
    ) +
    wheel(11, 24.2, 4.8) +
    wheel(22.5, 24.2, 4.8) +
    wheel(50, 24.2, 4.8),
  bicycle:
    ring(12, 21, 7.6, 2.8) +
    ring(52, 21, 7.6, 2.8) +
    line("M12 21 24 9.5H43L30 21H12M24 9.5 30 21M43 9.5 52 21", 2.6) +
    line("M20 6.2h7.5M24 9.5l-.8-3.3M43 9.5 41.8 5h5.4", 2.6),
  boat:
    solid("M3 15.5h40l17-1.5c-3 6.5-8 10.5-15 10.5H8Z") +
    solid("M23 15.5 27.5 8h3L27 15.5Z") +
    soft("M27 15.5 30.5 8H38l6.5 7.5Z") +
    waves,
  helicopter:
    line("M9 5.5h46", 2.6) +
    solid("M30.5 5.5h3V9.5h-3Z") +
    soft("M5.5 8.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z") +
    solid(
      "M25 9H41C50 9 56 13.5 56 19 56 22 53.5 24 50 24H31C27 24 24 21.5 23 18L5 15.8V12.2L23 13.5C23.3 11 23.8 9 25 9ZM42 11.5c5 .5 9.5 3.2 10.5 7H42Z",
    ) +
    line("M28 28.7h27M34 24v4.7M47 24v4.7", 2.2),
  plane:
    solid("M3 3.5h6.5l8 10H6.5Z") +
    solid(
      "M5 13.5H40c7 0 13 1.5 18 4 1.6.9 1.6 2.4 0 3-5.5 1.6-11.5 2.5-18 2.5H21C12 23 6.5 19.5 5 13.5ZM41.5 15.2c3.8.2 7.2 1.1 10 2.8h-10Z",
    ) +
    soft("M24 19h15l-9 10.5h-6.5Z") +
    line("M60.8 12.5v13", 2.2),
  golfcart:
    solid("M11 3.5h39l2 3H9.5Z") +
    line("M13.5 6.5v9M49.5 6.5l2.2 6.5", 2) +
    soft("M8.5 8.5h5v7h-5Z") +
    solid(
      "M7 23V17l2-1.5H22V10.5h3.5V15.5H42l5-3h7l4 4V23h-4a6 6 0 0 0-12 0H24a6 6 0 0 0-12 0Z",
    ) +
    line("M43.5 14.5 40.5 10", 2) +
    wheel(18, 23.5, 4.6) +
    wheel(48, 23.5, 4.6),
};

export type SquareIconName = keyof typeof squareIcons;
export type WideIconName = keyof typeof wideIcons;
export type IconName = SquareIconName | WideIconName;

export const iconSymbols = [
  ...Object.entries(squareIcons).map(([name, body]) => ({ name, body, viewBox: "0 0 32 32" })),
  ...Object.entries(wideIcons).map(([name, body]) => ({ name, body, viewBox: "0 0 64 32" })),
];

export const isWideIcon = (name: IconName): name is WideIconName => name in wideIcons;

// Repeating SVG tiles (frieze, toran) used as CSS backgrounds.

const GOLD = "#B8892E";

/** Turn an SVG string into a CSS url() for repeating backgrounds. */
export const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// --------------------------------------------------------------------------
// Carved stone frieze: one 120×110 tile, tiles seamlessly along x.
// Double gold lines + bead row, a scalloped jharokha arch, lotus buds
// on the tile seams (drawn at x=0 and x=120 so the halves meet).
// --------------------------------------------------------------------------
const lotusBud = (x: number) => `
  <path d="M${x} 100 V74"/>
  <path d="M${x} 52 C${x + 7} 58 ${x + 7} 68 ${x} 74 C${x - 7} 68 ${x - 7} 58 ${x} 52 Z"/>
  <path d="M${x} 74 C${x - 6} 74 ${x - 11} 69 ${x - 12} 62"/>
  <path d="M${x} 74 C${x + 6} 74 ${x + 11} 69 ${x + 12} 62"/>
  <path d="M${x} 88 C${x - 5} 84 ${x - 10} 84 ${x - 13} 88"/>
  <path d="M${x} 88 C${x + 5} 84 ${x + 10} 84 ${x + 13} 88"/>`;

const beads = Array.from(
  { length: 10 },
  (_, i) => `<circle cx="${6 + i * 12}" cy="18" r="1.7"/>`,
).join("");

export const friezeTile = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="110" viewBox="0 0 120 110">
<g fill="none" stroke="${GOLD}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M0 6 H120 M0 10.5 H120"/>
  <path d="M0 100 H120 M0 104 H120 M0 108 H120"/>
  <path d="M24 100 V66 C24 52 30 42 40 36 C48 31 54 28 60 22 C66 28 72 31 80 36 C90 42 96 52 96 66 V100"/>
  <path d="M30 100 V68 a6 6 0 0 1 4 -10 a7 7 0 0 1 8 -9 a8 8 0 0 1 10 -7 a8 8 0 0 1 16 0 a8 8 0 0 1 10 7 a7 7 0 0 1 8 9 a6 6 0 0 1 4 10 V100"/>
  <path d="M60 22 V16 M56 14 C58 10 62 10 64 14"/>
  <circle cx="60" cy="12" r="1.6"/>
  ${lotusBud(0)}
  ${lotusBud(120)}
</g>
<g fill="${GOLD}">${beads}</g>
</svg>`;

// --------------------------------------------------------------------------
// Toran: one 64×44 tile. A sagging cord with two mango leaves and a bell.
// --------------------------------------------------------------------------
const mangoLeaf = (x: number, y: number) =>
  `<path d="M${x} ${y} C${x + 6} ${y + 6} ${x + 5} ${y + 17} ${x} ${y + 25} C${x - 5} ${y + 17} ${x - 6} ${y + 6} ${x} ${y} Z M${x} ${y + 3} V${y + 21}"/>`;

export const toranTile = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="44" viewBox="0 0 64 44">
<g fill="none" stroke="${GOLD}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
  <path d="M0 2.5 H64"/>
  <path d="M0 3 Q32 17 64 3"/>
  ${mangoLeaf(16, 8)}
  ${mangoLeaf(48, 8)}
  <path d="M32 10 V22"/>
  <path d="M26.5 34 Q26.5 23.5 32 23 Q37.5 23.5 37.5 34 Z M25.5 34 H38.5"/>
</g>
<g fill="${GOLD}"><circle cx="32" cy="36.8" r="1.5"/><circle cx="0" cy="3" r="1.8"/><circle cx="64" cy="3" r="1.8"/></g>
</svg>`;

// Yantra lattice (96×96): bhupura gates meet the neighbouring tiles, so the
// pattern reads as one continuous woven texture rather than separate stamps.
export const yantraTile = (
  color = "#E2B85C",
) => `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
<g fill="none" stroke="${color}" stroke-width="0.8" stroke-linejoin="round">
  <path d="M14 14 H40 V8 H56 V14 H82 V40 H88 V56 H82 V82 H56 V88 H40 V82 H14 V56 H8 V40 H14 Z"/>
  <path d="M48 0 V8 M48 88 V96 M0 48 H8 M88 48 H96"/>
  <circle cx="48" cy="48" r="24"/>
  <path d="M48 30 L63.6 57 L32.4 57 Z M48 66 L63.6 39 L32.4 39 Z"/>
  <path d="M0 0 L14 14 M96 0 L82 14 M0 96 L14 82 M96 96 L82 82"/>
</g>
<circle cx="48" cy="48" r="1.5" fill="${color}"/>
</svg>`;

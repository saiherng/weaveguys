// Six real weaves. True means the vertical thread passes over the horizontal one at that crossing.
// lib/ribbon.ts has the same rules, in the same order, for the 3D ribbon.
export const patterns: ((column: number, row: number) => boolean)[] = [
  (i, j) => (i + j) % 2 === 1, // plain
  (i, j) => (i + j) % 4 > 1, // 2/2 twill
  (i, j) => ((i >> 1) + (j >> 1)) % 2 === 1, // basket
  (i, j) => ((i % 16 < 8 ? i % 16 : 15 - (i % 16)) + j) % 4 > 1, // herringbone
  (i, j) => (i * 2 + j) % 5 > 0, // satin
  (i, j) => (i + Math.floor(j / 3)) % 2 === 1, // rib
];

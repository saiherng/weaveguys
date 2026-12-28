// Where the ribbon sits for each section. A section picks one with data-pose="name".
// x and y are fractions of half the screen, s is scale, shape is 0 W, 1 cloth, 2 loop, 3 coil.
export type Pose = { x: number; y: number; s: number; rx: number; ry: number; rz: number; shape: number; opacity: number };

const pose = (x: number, y: number, s: number, rx: number, ry: number, rz: number, shape: number, opacity = 1): Pose => ({ x, y, s, rx, ry, rz, shape, opacity });

const wide = {
  hero: pose(0.42, -0.36, 1.08, 0.3, -0.5, 0.04, 0),
  cloth: pose(0.74, -0.02, 1.95, 1.32, 0.22, -1.42, 1),
  end: pose(0.7, 0.1, 1.2, 0.42, -0.7, 0.1, 0),
  services: pose(0.8, 0.2, 1.5, 1.1, -0.4, -0.85, 1),
  work: pose(0.5, 0.1, 1.15, 0.2, 0.6, -0.12, 0),
  project: pose(0.64, 0.36, 0.74, 0.4, 0.5, -0.2, 0, 0.8),
  contact: pose(0.5, 0.1, 0.95, 0.35, -0.35, -0.1, 2),
  account: pose(0.56, 0.04, 0.95, 0.3, -0.5, 0, 2),
  legal: pose(0.66, 0.15, 0.62, 0.3, -0.5, 0, 0, 0.7),
};
export type PoseName = keyof typeof wide | 'off';

const narrow: Partial<Record<PoseName, Partial<Pose>>> = {
  cloth: { opacity: 0.22 },
  services: { x: 0.3, y: 0.72, s: 0.56, ry: 0.5, rz: 0.25, opacity: 0.5 },
  account: { x: 0, y: 0.52, s: 0.42 },
};

const get = (name: string | undefined, small: boolean): Pose | null => {
  const p = wide[name as keyof typeof wide];
  if (!p || !small) return p ?? null;
  const cloth = p.shape === 1;
  return { ...p, x: cloth ? 0.3 : 0.1, y: Math.max(0.44, p.y + 0.3), s: p.s * (cloth ? 0.55 : 0.5), ...narrow[name as PoseName] };
};

/** Blends the poses of the two sections around the current scroll position. Null when the ribbon is off screen. */
export function currentPose(sections: ArrayLike<HTMLElement>): (Pose & { from: number; to: number; mix: number; first: boolean }) | null {
  if (!sections.length) return null;
  const vh = innerHeight, small = innerWidth <= 900;
  let i = 0, t = 0;
  for (let n = 1; n < sections.length; n++) {
    const top = sections[n].getBoundingClientRect().top;
    if (top < vh) { i = n; t = Math.min(1, (vh - top) / (vh * 0.85)); }
  }
  let a = get(sections[Math.max(0, i - 1)].dataset.pose, small), b = get(sections[i].dataset.pose, small);
  if (!i) a = b;
  if (!a && !b) return null;
  if (!a) a = { ...b!, opacity: 0, y: b!.y - 0.5 };
  if (!b) b = { ...a, opacity: 0, y: a.y + 0.5 };
  t = t * t * (3 - 2 * t);
  const mix = (k: keyof Pose) => a[k] + (b[k] - a[k]) * t;
  return { x: mix('x'), y: mix('y'), s: mix('s'), rx: mix('rx'), ry: mix('ry'), rz: mix('rz'), opacity: mix('opacity'), shape: b.shape, from: a.shape, to: b.shape, mix: a.shape === b.shape ? 0 : t, first: i === 0 };
}

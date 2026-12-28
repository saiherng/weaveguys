// Small signals between components that do not share a parent.
type Events = { pattern: number; entrance: void; 'signed-in': boolean };
export const send = <K extends keyof Events>(name: K, detail: Events[K]) => { window.dispatchEvent(new CustomEvent(`wg:${name}`, { detail })); };
export const listen = <K extends keyof Events>(name: K, fn: (detail: Events[K]) => void) => {
  const h = (e: Event) => fn((e as CustomEvent).detail);
  window.addEventListener(`wg:${name}`, h);
  return () => window.removeEventListener(`wg:${name}`, h);
};
export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

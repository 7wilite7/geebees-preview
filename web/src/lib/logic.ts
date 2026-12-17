import { C, eur } from './content';

/* Delivery: straight-line distance x 1.3, rounded UP to 0.1 km so the shown distance and its band always agree. */
export const km = (a: [number, number], b: [number, number]) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2;
  return Math.ceil(2 * 6371 * Math.asin(Math.sqrt(h)) * 1.3 * 10) / 10;
};
export const kmTxt = (k: number) => String(+k.toFixed(1));
export const band = (k: number) => C.bands.findIndex((b) => k <= b[0]);
export const feeTxt = (i: number) => (C.bands[i][0] > 1e8 ? 'from ' : '') + eur(C.bands[i][1]);
export const areaKm = (i: number) => km(C.kitchen, [C.areas[i][1], C.areas[i][2]]);

/* Dates */
export const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fmtLong = (d: Date) => d.toLocaleDateString('en-IE', { weekday: 'long', day: 'numeric', month: 'short' });
export const fmtShort = (d: Date) => d.toLocaleDateString('en-IE', { weekday: 'short', day: 'numeric', month: 'short' });

/** The next open Saturday/Sunday. Orders after Wednesday go into the following weekend; closed dates are skipped. */
export function weekendDays(now = new Date()): Date[] {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  let add = (6 - day + 7) % 7;
  if (day === 4 || day === 5) add += 7;
  if (day === 6) add = 7;
  if (day === 0) add = 6;
  for (let w = 0; w < 8; w++) {
    const sat = new Date(d);
    sat.setDate(d.getDate() + add + w * 7);
    const sun = new Date(sat);
    sun.setDate(sat.getDate() + 1);
    const open = [sat, sun].filter((x) => !C.closed.includes(ymd(x)));
    if (open.length) return open;
  }
  return [];
}
/** The Wednesday cut-off for a given weekend day. */
export const cutoff = (d: Date) => {
  const c = new Date(d);
  c.setDate(c.getDate() - ((c.getDay() + 4) % 7));
  return c;
};

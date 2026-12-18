import { C, eur } from './content';

/* Delivery: straight-line distance x 1.3, rounded UP to 0.1 km so the shown distance and its band always agree. */
export const km = (a: [number, number], b: [number, number]) => {
  const r = Math.PI / 180;
  const h = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2;
  return Math.ceil(2 * 6371 * Math.asin(Math.sqrt(h)) * 1.3 * 10) / 10;
};
export const kmTxt = (k: number) => String(+k.toFixed(1));
/** "under 1 km" or "about 7.5 km". */
export const distTxt = (k: number) => (k < 1 ? 'under 1 km' : `about ${kmTxt(k)} km`);
export const band = (k: number) => C.bands.findIndex((b) => k <= b[0]);
/** A band's fee as text. Over 20 km there's no fixed fee: the price is agreed with the customer. */
export const feeTxt = (i: number, short = false) => {
  const f = C.bands[i][1];
  return f === null ? (short ? 'Agreed' : 'Agreed with you') : eur(f);
};
export const areaKm = (i: number) => km(C.kitchen, [C.areas[i][1], C.areas[i][2]]);

/* Dates */
export const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fmtLong = (d: Date) => d.toLocaleDateString('en-IE', { weekday: 'long', day: 'numeric', month: 'short' });
export const fmtShort = (d: Date) => d.toLocaleDateString('en-IE', { weekday: 'short', day: 'numeric', month: 'short' });

/** Orders need 72 hours' notice: a day can be picked only if it starts at least 72 hours from now. */
export const NOTICE_HOURS = 72;
/** The last day to order for a weekend day: 72 hours before it starts, so Saturday is "by Tuesday night"
 *  and Sunday "by Wednesday night". The order must be in by 23:59 on the day returned. */
export const cutoff = (d: Date) => {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  c.setDate(c.getDate() - NOTICE_HOURS / 24 - 1);
  return c;
};
/** The next open Saturday/Sunday with at least 72 hours' notice. Closed dates are skipped. */
export function weekendDays(now = new Date()): Date[] {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  const sat = new Date(d);
  sat.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
  for (let w = 0; w < 9; w++) {
    const s = new Date(sat);
    s.setDate(sat.getDate() + w * 7);
    const sun = new Date(s);
    sun.setDate(s.getDate() + 1);
    const open = [s, sun].filter((x) => x.getTime() - now.getTime() >= NOTICE_HOURS * 3600e3 && !C.closed.includes(ymd(x)));
    if (open.length) return open;
  }
  return [];
}

import raw from '../content.json';

export type Variant = [string, number];
export interface Item {
  id: string; n: string; p: number; a: string; d?: string; tags?: string[]; var?: Variant[]; from?: boolean; box?: boolean;
}
export interface Section { c: string; s: string; d?: string; items: Item[] }
export type Review = [string, string, number];
export type Area = [string, number, number, string];

export interface Content {
  base: string; preview: boolean; phone: string; phoneShow: string; email: string; insta: string; tiktok: string; newsletter: string;
  kitchen: [number, number]; kitchenConfirmed: boolean; closed: string[]; bands: [number, number | null][]; bandLabels: string[];
  areas: Area[]; deposit: number; menu: Section[]; box: { main: string[]; s1: string[]; s2: string[] }; reviews: Review[];
  allergens: string[]; dishAllergens: Record<string, string[] | null>; serves: Record<string, string | null>;
  startHere: [string, string][]; events: [string, string][]; eventTypes: string[]; faq: [string, string][]; lateText: string;
  cancellation: string | null; lateRule: string | null; business: Record<string, string | null>; policiesReviewed: boolean;
  policies: Record<'terms' | 'privacy' | 'cookies', { title: string; pageTitle: string; desc: string; body: string }>; photos: Record<string, string>;
  /** [left, top, size, photo width, photo height] in pixels: a square crop for round thumbnails. */
  photoCrops: Record<string, [number, number, number, number, number]>;
  analytics: { goatcounter: string | null }; missing: string[];
  /** Bracketed stand-ins for details the owner still has to send. Empty in a launch build. */
  placeholders: Record<string, string>; placeholderPhotos: string[]; googleProfile: string | null;
}

export const C = raw as unknown as Content;
export const ITEMS: Record<string, Item & { cat: string }> = Object.fromEntries(
  C.menu.flatMap((m) => m.items.map((it) => [it.id, { ...it, cat: m.s }]))
);
export const PLATTERS = C.menu.find((m) => m.s === 'platters')!.items;
export const photo = (key: string) => C.photos[key] ?? null;
/** Preview-only label for a dish picture that isn't final, or null once the owner's own photo is in. */
export const photoNote = (key: string) =>
  !C.preview ? null : C.placeholderPhotos.includes(key) ? 'Placeholder photo' : photo(key) ? null : 'Photo to be added';

export const eur = (n: number) => {
  const v = Math.round(n * 100) / 100;
  return '€' + (Number.isInteger(v) ? String(v) : v.toFixed(2));
};
export const priceLabel = (it: Item) =>
  it.var ? [...new Set(it.var.map((v) => eur(v[1])))].join(' / ') : (it.from ? 'from ' : '') + eur(it.p);

export const waLink = (text?: string) => `https://wa.me/${C.phone}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const mailLink = (subject: string, body: string) =>
  `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { C, ITEMS, eur } from '@/lib/content';
import { areaKm, band, feeTxt, fmtLong, weekendDays } from '@/lib/logic';

export interface Line { key: string; id: string; n: string; o: string; p: number; q: number }
export interface OrderForm { method: 'delivery' | 'collect'; area: string; day: number; pay: string; name: string; notes: string }

const BLANK: OrderForm = { method: 'delivery', area: '', day: 0, pay: 'Card', name: '', notes: '' };

interface Cart {
  lines: Line[]; form: OrderForm; days: Date[]; open: boolean; toastMsg: string; toastId: number;
  count: number; subtotal: number; fee: number | null; feeLabel: string; total: number;
  add: (id: string, o?: string, p?: number) => void; setQty: (key: string, d: number) => void;
  setForm: (f: Partial<OrderForm>) => void; setOpen: (v: boolean) => void; toast: (m: string) => void;
  countOf: (id: string) => number; message: () => string; clear: () => void;
}

const Ctx = createContext<Cart | null>(null);
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart outside provider');
  return c;
};

/** Saved lines are checked against today's menu: prices follow the menu and removed dishes drop out. */
function reconcile(saved: Line[]): Line[] {
  return saved.flatMap((l) => {
    const it = ITEMS[l.id];
    if (!it || it.cat === 'platters') return [];
    let p = it.p;
    if (it.var) {
      // A line saved before this dish had options gets its first option (e.g. "On its own").
      const v = it.var.find((x) => x[0] === l.o) ?? (l.o === '' ? it.var[0] : undefined);
      if (!v) return [];
      p = v[1];
      l = { ...l, o: v[0], key: `${l.id}|${v[0]}` };
    }
    return [{ ...l, n: it.n, p, q: Math.max(1, Math.min(99, Math.round(l.q) || 1)) }];
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [form, setFormState] = useState<OrderForm>(BLANK);
  const [days, setDays] = useState<Date[]>([]);
  const [open, setOpen] = useState(false);
  const [toastMsg, setToast] = useState('');
  const [toastId, setToastId] = useState(0);
  const loaded = useRef(false);

  // Read storage and dates after hydration so the prerendered HTML and first client render match.
  useEffect(() => {
    try {
      setLines(reconcile(JSON.parse(localStorage.getItem('gb-cart') || '[]')));
      const f = JSON.parse(localStorage.getItem('gb-form') || '{}');
      setFormState({ ...BLANK, ...f, day: 0, notes: '' });
    } catch { /* storage unavailable or corrupt: start empty */ }
    setDays(weekendDays());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem('gb-cart', JSON.stringify(lines));
      const { method, area, pay, name } = form;
      localStorage.setItem('gb-form', JSON.stringify({ method, area, pay, name }));
    } catch { /* ignore */ }
  }, [lines, form]);

  const toast = useCallback((m: string) => { setToast(m); setToastId((n) => n + 1); }, []);

  const add = useCallback((id: string, o = '', p?: number) => {
    const it = ITEMS[id];
    const price = p ?? it.p;
    const key = `${id}|${o}`;
    setLines((ls) => {
      const ex = ls.find((l) => l.key === key);
      return ex ? ls.map((l) => (l.key === key ? { ...l, q: Math.min(99, l.q + 1) } : l)) : [...ls, { key, id, n: it.n, o, p: price, q: 1 }];
    });
    toast(`${it.n} added`);
  }, [toast]);

  const setQty = useCallback((key: string, d: number) =>
    setLines((ls) => ls.flatMap((l) => (l.key !== key ? [l] : l.q + d < 1 ? [] : [{ ...l, q: Math.min(99, l.q + d) }]))), []);

  const setForm = useCallback((f: Partial<OrderForm>) => setFormState((s) => ({ ...s, ...f })), []);

  const v = useMemo<Cart>(() => {
    const count = lines.reduce((a, l) => a + l.q, 0);
    const subtotal = lines.reduce((a, l) => a + l.p * l.q, 0) + C.deposit * lines.filter((l) => ITEMS[l.id]?.cat === 'drinks').reduce((a, l) => a + l.q, 0);
    const bi = form.area === '' ? -1 : band(areaKm(+form.area));
    const fee = form.method === 'collect' ? 0 : bi < 0 ? null : C.bands[bi][1];
    const agreed = form.method === 'delivery' && bi >= 0 && C.bands[bi][1] === null;
    const feeLabel = form.method === 'collect' ? 'Free' : bi < 0 ? 'Choose your area' : feeTxt(bi);
    const total = subtotal + (fee ?? 0);
    const message = () => {
      const day = days[form.day] ?? days[0];
      return [
        `Hi GeeBee's, I'd like to order for ${day ? fmtLong(day) : 'the weekend'}:`, '',
        ...lines.map((l) => `${l.q} × ${l.n}${l.o ? ` (${l.o})` : ''} – ${eur(l.p * l.q)}`), '',
        form.method === 'delivery' ? `Delivery to ${C.areas[+form.area]?.[0]} (${agreed ? 'over 20 km, fee to agree with you' : `estimated fee ${feeLabel}`})` : 'Collection',
        `Paying by ${form.pay}`,
        agreed ? `Estimated total ${eur(total)} plus delivery` : `Estimated total ${eur(total)}`,
        ...(form.notes.trim() ? [`Allergies or notes: ${form.notes.trim()}`] : []), '',
        `Name: ${form.name.trim()}`
      ].join('\n');
    };
    return {
      lines, form, days, open, toastMsg, toastId, count, subtotal, fee, feeLabel, total,
      add, setQty, setForm, setOpen, toast, message,
      countOf: (id) => lines.filter((l) => l.id === id).reduce((a, l) => a + l.q, 0),
      clear: () => setLines([])
    };
  }, [lines, form, days, open, toastMsg, toastId, add, setQty, setForm, toast]);

  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

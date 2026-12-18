import { useEffect, useRef, useState } from 'react';
import { Copy, Mail, Minus, Plus, MessageCircle } from 'lucide-react';
import { C, ITEMS, eur, mailLink, waLink } from '@/lib/content';
import { fmtLong, fmtShort } from '@/lib/logic';
import { useCart } from '@/store/cart';
import { Sheet } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/field';
import { DishArt } from '@/components/brand/Brand';
import { cn } from '@/lib/utils';

/** "Goes well with" ideas, using only dishes and prices already on the menu. */
function useSuggestions() {
  const { lines } = useCart();
  const has = (c: string) => lines.some((l) => ITEMS[l.id]?.cat === c);
  const hasId = (i: string) => lines.some((l) => l.id === i);
  const out: [string, string][] = [];
  if (has('stews') && !hasId('white')) out.push(['white', 'To go with your stew']);
  if ((has('rice') || has('stews')) && !has('sides') && !hasId('box')) out.push(['plantain', 'Sweet fried plantain'], ['gizdodo', "The chef's favourite"]);
  if (!has('drinks')) out.push(['water', 'Add a drink'], ['coke', '']);
  return out.filter(([i]) => ITEMS[i]).slice(0, 3);
}

export function SendBlock({ text, subject }: { text: string; subject: string }) {
  const { toast } = useCart();
  return (
    <div className="grid gap-2">
      <Button asChild variant="wa" size="lg"><a href={waLink(text)} target="_blank" rel="noopener"><MessageCircle />Send on WhatsApp</a></Button>
      <div className="grid grid-cols-2 gap-2">
        <Button asChild variant="soft"><a href={mailLink(subject, text)}><Mail />Email instead</a></Button>
        <Button variant="soft" onClick={async () => { try { await navigator.clipboard.writeText(text); toast('Copied'); } catch { toast('Copy not available here'); } }}><Copy />Copy</Button>
      </div>
      <p className="text-center text-[13px] text-muted">WhatsApp {C.phoneShow} · {C.email}</p>
    </div>
  );
}

export function OrderSheet({ menuHref }: { menuHref: string }) {
  const c = useCart();
  const { lines, form, days, setForm, open, setOpen } = c;
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<'area' | 'name' | null>(null);
  const areaRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const sug = useSuggestions();
  useEffect(() => { if (open) setMsg(null); }, [open]);
  useEffect(() => { if (form.day >= days.length && days.length) setForm({ day: 0 }); }, [days, form.day, setForm]);

  const place = () => {
    if (form.method === 'delivery' && form.area === '') { setErr('area'); c.toast('Choose your area for delivery'); areaRef.current?.focus(); return; }
    if (!form.name.trim()) { setErr('name'); c.toast('Add your name'); nameRef.current?.focus(); return; }
    if (!days.length) { c.toast('No delivery days open right now. Message us on WhatsApp.'); return; }
    setErr(null);
    setMsg(c.message());
  };

  const day = days[form.day] ?? days[0];
  let body, footer;
  if (msg) {
    body = (
      <div className="rounded-3xl bg-lilac p-5 text-plum dark:bg-white/5 dark:text-fg">
        <h3 className="poster text-[26px]">Ready to send</h3>
        <p className="mt-2 text-[15px]">Tap WhatsApp to open it with everything typed out. Nothing is sent until you press send there. We'll reply within 24 hours to confirm.</p>
        <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-card p-4 font-sans text-[14.5px] leading-relaxed text-fg">{msg}</pre>
      </div>
    );
    footer = (<><SendBlock text={msg} subject={`Order for ${day ? fmtLong(day) : 'the weekend'}`} /><Button variant="link" className="mx-auto h-9" onClick={() => setMsg(null)}>Change my order</Button></>);
  } else if (!lines.length) {
    body = (
      <div className="grid place-items-center gap-4 py-16 text-center">
        <DishArt a="box" className="w-48" />
        <p className="poster text-[28px]">Nothing here yet</p>
        <p className="text-muted">Build a Tee-Time Box or add anything from the menu.</p>
      </div>
    );
    footer = <Button asChild size="lg"><a href={menuHref} onClick={() => setOpen(false)}>Browse the menu</a></Button>;
  } else {
    body = (
      <div className="grid gap-6">
        <ul className="grid gap-1">
          {lines.map((l) => (
            <li key={l.key} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-b border-line py-3 line">
              <b className="leading-tight">{l.n}</b>
              <b className="tabular-nums">{eur(l.p * l.q)}</b>
              <span className="text-[14px] text-muted">{l.o || eur(l.p) + ' each'}</span>
              <div className="flex items-center gap-1 justify-self-end">
                <button type="button" onClick={() => c.setQty(l.key, -1)} aria-label={`One less ${l.n}`} className="grid size-9 place-items-center rounded-full bg-lilac text-plum hover:bg-yellow dark:bg-white/10 dark:text-fg"><Minus className="size-4" /></button>
                <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">{l.q}</span>
                <button type="button" onClick={() => c.setQty(l.key, 1)} aria-label={`One more ${l.n}`} className="grid size-9 place-items-center rounded-full bg-lilac text-plum hover:bg-yellow dark:bg-white/10 dark:text-fg"><Plus className="size-4" /></button>
              </div>
            </li>
          ))}
        </ul>

        {sug.length > 0 && (
          <div>
            <p className="kicker text-muted">Goes well with</p>
            <div className="mt-2 grid gap-2">
              {sug.map(([i, why]) => (
                <button key={i} type="button" data-sug={i} onClick={() => c.add(i)} className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-line px-4 py-2.5 text-left transition hover:border-purple">
                  <span><b>{ITEMS[i].n}</b>{why && <small className="block text-muted">{why}</small>}</span>
                  <b className="shrink-0 text-purple dark:text-yellow">+ {eur(ITEMS[i].p)}</b>
                </button>
              ))}
            </div>
          </div>
        )}

        <div role="radiogroup" aria-label="Delivery or collection" className="grid grid-cols-2 rounded-full bg-lilac p-1 dark:bg-white/10">
          {(['delivery', 'collect'] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={form.method === m} onClick={() => setForm({ method: m })}
              className={cn('h-11 rounded-full font-bold transition', form.method === m ? 'bg-purple text-white shadow' : 'text-plum dark:text-fg')}>
              {m === 'delivery' ? 'Delivery' : 'Collection'}
            </button>
          ))}
        </div>

        {form.method === 'delivery' ? (
          <Field label="Your area" hint={!C.kitchenConfirmed ? 'Fees are estimates until we confirm.' : undefined}>
            <Select ref={areaRef} value={form.area} aria-invalid={err === 'area'} onChange={(e) => { setErr(null); setForm({ area: e.target.value }); }}>
              <option value="">Choose your area…</option>
              <optgroup label="Dublin">{C.areas.map((a, i) => a[3] === 'D' && <option key={i} value={i}>{a[0]}</option>)}</optgroup>
              <optgroup label="Kildare">{C.areas.map((a, i) => a[3] === 'K' && <option key={i} value={i}>{a[0]}</option>)}</optgroup>
            </Select>
          </Field>
        ) : <p className="text-[15px] text-muted">The collection point is confirmed with your order.</p>}

        <div className="grid grid-cols-2 gap-3">
          <Field label="Day">
            <Select value={form.day} onChange={(e) => setForm({ day: +e.target.value })}>
              {days.map((d, i) => <option key={i} value={i}>{fmtShort(d)}</option>)}
            </Select>
          </Field>
          <Field label="Paying by">
            <Select value={form.pay} onChange={(e) => setForm({ pay: e.target.value })}>
              <option>Card</option><option>Revolut transfer</option><option>Cash</option>
            </Select>
          </Field>
        </div>
        <Field label="Your name"><Input ref={nameRef} autoComplete="name" value={form.name} aria-invalid={err === 'name'} onChange={(e) => { setErr(null); setForm({ name: e.target.value }); }} /></Field>
        <Field label="Allergies or notes" hint="Nothing is spicy unless you ask. Want it spicy? Say so here."><Textarea rows={2} placeholder="Tell us about any allergy, or ask for it spicy" value={form.notes} onChange={(e) => setForm({ notes: e.target.value })} /></Field>

        <dl className="grid gap-1.5 rounded-3xl bg-plum p-5 text-white">
          <div className="flex justify-between"><dt>Food and drinks</dt><dd className="tabular-nums">{eur(c.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{c.feeLabel}</dd></div>
          <div className="mt-2 flex items-end justify-between border-t border-white/20 pt-3"><dt className="font-bold">Estimated total</dt><dd className="poster text-[34px] text-yellow tabular-nums">{eur(c.total)}</dd></div>
        </dl>
        <p className="text-[14px] text-muted">Nothing is charged now. We confirm the final total and send payment details within 24 hours.</p>
      </div>
    );
    footer = <Button size="lg" onClick={place}>Review and send order</Button>;
  }

  return (
    <Sheet open={open} onOpenChange={setOpen} title="Your order" description={day ? `For ${fmtLong(day)}` : 'Weekend delivery and collection'} footer={footer}>
      {body}
    </Sheet>
  );
}

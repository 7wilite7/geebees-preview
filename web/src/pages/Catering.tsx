import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, MessageCircle, Plus } from 'lucide-react';
import SplitText from '@/components/bits/SplitText';
import AnimatedContent from '@/components/bits/AnimatedContent';
import { C, PLATTERS, eur, photo, photoNote, waLink } from '@/lib/content';
import { ymd } from '@/lib/logic';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/field';
import { Faq } from '@/components/ui/accordion';
import { DishArt, Doodle, Sticker } from '@/components/brand/Brand';
import { Bubbles } from '@/sections/Info';
import { SendBlock } from '@/components/layout/OrderSheet';
import { scrollToId } from '@/components/layout/SmoothScroll';
import { useCart } from '@/store/cart';
import { cn } from '@/lib/utils';

type F = Record<'type' | 'guests' | 'date' | 'time' | 'area' | 'what' | 'allergy' | 'name' | 'phone' | 'email' | 'notes', string>;
const EMPTY: F = { type: '', guests: '', date: '', time: '', area: '', what: '', allergy: '', name: '', phone: '', email: '', notes: '' };

function daysAway(d: string) {
  if (!d) return null;
  const n = new Date(); n.setHours(0, 0, 0, 0);
  return Math.round((new Date(d + 'T00:00').getTime() - n.getTime()) / 864e5);
}
const lateNote = (a: number | null) => a !== null && a >= 0 && a < 14
  ? `Your date is ${a} day${a === 1 ? '' : 's'} away, under our 14 days' notice. We'll tell you if we can take it. If we can, a 25% late charge applies to the whole bill.` : '';

function EnquiryForm({ plats, setPlats }: { plats: string[]; setPlats: (f: (p: string[]) => string[]) => void }) {
  const { toast } = useCart();
  const [f, setF] = useState<F>(EMPTY);
  const [bad, setBad] = useState<keyof F | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [min, setMin] = useState('');
  const refs = useRef<Partial<Record<keyof F, HTMLElement | null>>>({});
  const outRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = new Date(); t.setDate(t.getDate() + 1); setMin(ymd(t));
    const dish = new URLSearchParams(location.search).get('dish');
    if (dish && !PLATTERS.some((p) => p.n === dish)) setF((s) => ({ ...s, what: dish.slice(0, 80) }));
  }, []);

  const set = (k: keyof F) => (e: { target: { value: string } }) => { setF((s) => ({ ...s, [k]: e.target.value })); if (bad === k) setBad(null); };
  const reg = (k: keyof F) => ({ ref: (el: HTMLElement | null) => { refs.current[k] = el; }, value: f[k], onChange: set(k), 'aria-invalid': bad === k, id: `c-${k}` });
  const fail = (k: keyof F, t: string) => { setBad(k); toast(t); refs.current[k]?.focus(); return true; };
  const late = lateNote(daysAway(f.date));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = Object.fromEntries(Object.entries(f).map(([k, x]) => [k, x.trim()])) as F;
    const g = Number(v.guests), a = daysAway(v.date), ph = v.phone.replace(/[\s()-]/g, '');
    if (a === null && fail('date', 'Choose your event date')) return;
    if (a! < 1 && fail('date', 'Choose a date from tomorrow onwards')) return;
    if ((!Number.isInteger(g) || g < 1) && fail('guests', 'Enter the number of guests')) return;
    if (!v.area && fail('area', 'Add your delivery area or Eircode')) return;
    if (!v.name && fail('name', 'Add your name')) return;
    if (!v.email && !ph && fail('phone', 'Add a phone number or an email')) return;
    if (ph && !/^\+?\d{7,15}$/.test(ph) && fail('phone', 'Check your phone number')) return;
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) && fail('email', 'Check your email address')) return;
    const d = new Date(v.date + 'T00:00');
    const food = [...PLATTERS.filter((p) => plats.includes(p.id)).map((p) => p.n), v.what].filter(Boolean).join('; ') || 'Open to suggestions';
    setMsg([
      "Hi GeeBee's, I'd like a catering quote.", '',
      `Event: ${v.type || 'Not specified'}`,
      `Date: ${d.toLocaleDateString('en-IE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`,
      `Preferred delivery time: ${v.time || 'Flexible'}`, `Guests: ${g}`, `Area: ${v.area}`, '',
      `Food: ${food}`, `Allergies or dietary needs: ${v.allergy || 'None given'}`, ...(v.notes ? [`Other notes: ${v.notes}`] : []), '',
      `Name: ${v.name}`, ...(ph ? [`Phone: ${v.phone}`] : []), ...(v.email ? [`Email: ${v.email}`] : [])
    ].join('\n'));
    setTimeout(() => { outRef.current?.scrollIntoView({ block: 'nearest' }); outRef.current?.querySelector('a')?.focus(); }, 50);
  };

  const sub = (t: string) => <legend className="mb-4 font-display text-[24px] font-extrabold uppercase">{t}</legend>;
  return (
    <form id="catForm" noValidate onSubmit={submit} className="grid gap-8">
      <fieldset className="grid gap-4 sm:grid-cols-2">
        {sub('Your event')}
        <Field label="Event type"><Select {...reg('type')}><option value="">Choose…</option>{C.eventTypes.map((t) => <option key={t}>{t}</option>)}</Select></Field>
        <Field label="Number of guests" req><Input {...reg('guests')} type="number" inputMode="numeric" min={1} step={1} /></Field>
        <Field label="Event date" req><Input {...reg('date')} type="date" min={min} /></Field>
        <Field label="Preferred delivery time"><Input {...reg('time')} type="time" /></Field>
        <Field label="Delivery area or Eircode" req className="sm:col-span-2"><Input {...reg('area')} autoComplete="postal-code" /></Field>
        {late && <p role="status" className="rounded-2xl bg-yellow/30 p-4 text-[15px] font-semibold sm:col-span-2" id="cLate">{late}</p>}
      </fieldset>
      <fieldset className="grid gap-3">
        {sub('Food')}
        <div className="grid gap-2 sm:grid-cols-3">
          {PLATTERS.map((p) => {
            const on = plats.includes(p.id);
            return (
              <label key={p.id} className={cn('relative flex cursor-pointer items-center gap-3 rounded-2xl border-[2.5px] p-3 font-bold transition', on ? 'border-purple bg-purple text-white' : 'border-line bg-card hover:border-purple/60')}>
                <input type="checkbox" name="cPlat" value={p.id} data-n={p.n} checked={on} onChange={() => setPlats((s) => (on ? s.filter((x) => x !== p.id) : [...s, p.id]))} className="peer absolute inset-0 cursor-pointer appearance-none rounded-2xl" />
                <span className={cn('grid size-6 shrink-0 place-items-center rounded-md border-2', on ? 'border-yellow bg-yellow text-plum' : 'border-current/40')}>{on && <Check className="size-4" />}</span>
                <span className="leading-tight">{p.n}<small className="block font-semibold opacity-75">from {eur(p.p)}</small></span>
                <span className="pointer-events-none absolute -inset-1 rounded-[20px] ring-purple peer-focus-visible:ring-[3px]" />
              </label>
            );
          })}
        </div>
        <Field label="Anything else from the menu?"><Input {...reg('what')} placeholder="e.g. suya wings, plantain, drinks" /></Field>
        <Field label="Allergies or dietary needs"><Textarea {...reg('allergy')} rows={2} /></Field>
      </fieldset>
      <fieldset className="grid gap-4 sm:grid-cols-2">
        {sub('Your details')}
        <Field label="Your name" req className="sm:col-span-2"><Input {...reg('name')} autoComplete="name" /></Field>
        <Field label="Phone"><Input {...reg('phone')} type="tel" autoComplete="tel" /></Field>
        <Field label="Email"><Input {...reg('email')} type="email" autoComplete="email" /></Field>
        <p className="-mt-2 text-[14px] text-muted sm:col-span-2">Give a phone number or an email (or both) so we can send your quote.</p>
        <Field label="Anything else we should know?" className="sm:col-span-2"><Textarea {...reg('notes')} rows={3} /></Field>
      </fieldset>
      <Button type="submit" size="lg" className="justify-self-start">Prepare my enquiry <ArrowRight /></Button>
      <div ref={outRef} id="catMsg" aria-live="polite">
        {msg && (
          <div className="grid gap-4 rounded-[28px] bg-lilac p-6 text-plum dark:bg-white/5 dark:text-fg">
            <p><b>Your enquiry is ready to send.</b> Nothing is sent until you press send in WhatsApp or email.{late && ' ' + late}</p>
            <pre className="whitespace-pre-wrap rounded-2xl bg-card p-4 font-sans text-[14.5px] text-fg">{msg}</pre>
            <SendBlock text={msg} subject={`Catering enquiry: ${f.type || 'event'}, ${new Date(f.date + 'T00:00').toLocaleDateString('en-IE')}`} />
          </div>
        )}
      </div>
    </form>
  );
}

export function CateringPage() {
  const { toast } = useCart();
  const [plats, setPlats] = useState<string[]>([]);
  useEffect(() => {
    const q = new URLSearchParams(location.search), pre = q.get('platter'), dish = q.get('dish');
    const hit = PLATTERS.find((p) => p.id === pre) ?? PLATTERS.find((p) => p.n === dish);
    if (hit) setPlats([hit.id]);
  }, []);
  const addPlat = (id: string) => {
    setPlats((s) => (s.includes(id) ? s : [...s, id]));
    toast(`${PLATTERS.find((p) => p.id === id)!.n} added to your enquiry`);
    scrollToId('enquire');
  };
  const steps: [string, string][] = [['Send your enquiry', 'Takes two minutes. Nothing is booked yet.'], ['Get your quote', 'Within 24 hours, delivery included.'], ['Pay a 50% deposit', 'Your date is confirmed. The balance is due 48 hours before.']];

  return (
    <>
      <section className="relative overflow-hidden bg-purple text-white" aria-labelledby="ch">
        <div className="wrap relative grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="kicker text-white">Catering · Dublin and Kildare</p>
            <h1 id="ch" className="poster mt-4 text-[clamp(46px,7vw,100px)]">
              <span className="sr-only">Nigerian catering for your event</span>
              <span aria-hidden><SplitText text="Party trays," tag="span" className="!block" textAlign="left" delay={26} trigger="load" /><SplitText text="cooked fresh" tag="span" className="!block text-yellow" textAlign="left" delay={26} trigger="load" /></span>
            </h1>
            <p className="mt-6 max-w-[52ch] text-[18px] text-white/90">Trays of the same jollof, fried rice and gizzard dodo our weekend customers order, cooked fresh for your party, family gathering or work event.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="yellow" size="lg" onClick={() => scrollToId('enquire')}>Get a quote <ArrowRight /></Button>
              <Button asChild variant="ghost" size="lg" className="text-white"><a href={waLink("Hi GeeBee's, I have a question about catering.")} target="_blank" rel="noopener"><MessageCircle />Ask on WhatsApp</a></Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[380px]" aria-hidden>
            <Sticker size={380} tone="yellow" className="!aspect-square !h-auto !w-full" text="✦ 14 DAYS' NOTICE ✦ PARTY PLATTERS ✦ EST 2023 " />
            <Doodle kind="pepper" className="absolute -left-4 bottom-4 w-[24%] animate-[bob_5s_ease-in-out_infinite] [--r:-12deg]" />
            <Doodle kind="star" className="absolute -top-2 right-2 w-[16%] animate-[bob_4s_ease-in-out_infinite]" />
          </div>
        </div>
      </section>

      <section className="bg-bg py-20" aria-labelledby="ph">
        <div className="wrap">
          <h2 id="ph" className="poster text-[clamp(44px,7vw,88px)]">Party platters</h2>
          <p className="mt-3 max-w-[60ch] text-muted">Prices are a starting point. Your quote depends on guest numbers, the trays you choose and delivery.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLATTERS.map((p, i) => (
              <AnimatedContent key={p.id} distance={40} delay={i * 0.08}>
                <article className="flex h-full flex-col rounded-[28px] border-[3px] border-plum bg-card p-5 shadow-[8px_8px_0_#2a0838] dark:border-white/15 dark:shadow-[8px_8px_0_#8a1cf2]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-lilac dark:bg-white/5"><DishArt a={p.a} photo={photo(p.id)} alt={p.n} />{photoNote(p.id) && <span className="absolute left-2 top-2 rounded-full bg-plum/85 px-2.5 py-1 text-[12px] font-bold text-white">{photoNote(p.id)}</span>}</div>
                  <h3 className="mt-5 font-display text-[26px] font-extrabold uppercase leading-tight">{p.n}</h3>
                  <p className="poster mt-1 text-[30px] text-purple dark:text-yellow">from {eur(p.p)}</p>
                  <p className="mt-2 text-muted">{p.d}</p>
                  <p className="mt-3 text-[14px]">{C.serves[p.id] ? <b>{C.serves[p.id]}</b> : <span className="tbc">Serving size to be confirmed</span>}</p>
                  <p className="text-[14px]">{C.dishAllergens[p.id] ? `Contains: ${C.dishAllergens[p.id]!.join(', ')}` : <span className="tbc">{C.placeholders.allergens ?? 'Allergens not yet confirmed'}</span>}</p>
                  <Button variant={plats.includes(p.id) ? 'soft' : 'purple'} className="mt-5" data-plat={p.id} onClick={() => addPlat(p.id)}>
                    {plats.includes(p.id) ? <><Check />In your enquiry</> : <><Plus />Add to my enquiry</>}
                  </Button>
                </article>
              </AnimatedContent>
            ))}
          </div>
          {C.preview && <p className="mt-6 text-[13.5px] text-muted">Preview: platter allergens and photos are waiting for the chef to confirm.</p>}
        </div>
      </section>

      <section className="bg-plum py-20 text-white" aria-labelledby="eh">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="eh" className="poster text-[clamp(40px,6vw,76px)]">Where we've cooked</h2>
            <p className="mt-3 text-white/75">Birthdays, family parties and public events across Dublin and Kildare.</p>
            <ul className="mt-8 grid gap-3">
              {C.events.map(([t, d]) => (
                <li key={t} className="rounded-2xl border-2 border-white/15 p-5"><b className="font-display text-[21px] uppercase">{t}</b><p className="mt-1 text-white/75">{d}</p></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="poster text-[clamp(40px,6vw,76px)] text-yellow">Book in three steps</h2>
            <ol className="mt-8 grid gap-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-5"><span className="poster text-[64px] leading-[0.8] text-yellow">{i + 1}</span><div><b className="font-display text-[22px] uppercase">{t}</b><p className="text-white/80">{d}</p></div></li>
              ))}
            </ol>
            <dl className="on-dark mt-8 grid gap-2 rounded-2xl bg-white/8 p-5 text-[15px]">
              <div><dt className="inline font-bold text-yellow">14 days' notice. </dt><dd className="inline">{C.lateText}</dd></div>
              <div><dt className="inline font-bold text-yellow">50% deposit </dt><dd className="inline">confirms your date once you accept our quote.</dd></div>
              <div><dt className="inline font-bold text-yellow">48 hours before </dt><dd className="inline">your event, the balance is due.</dd></div>
              <div><dt className="inline font-bold text-yellow">Minimum order. </dt><dd className="inline">The platter's listed price: €50 for Jollof or Fried Rice, €60 for Gizzard Dodo. Portions and price are set for your event.</dd></div>
              <div><dt className="inline font-bold text-yellow">Cancellation. </dt><dd className="inline">{C.cancellation ?? <span className="tbc">Terms to be confirmed. Ask us before you pay a deposit.</span>}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-20 bg-bg py-20 md:py-28" aria-labelledby="qh">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="qh" className="poster text-[clamp(44px,7vw,88px)]">Catering enquiry</h2>
            <p className="mt-4 text-muted">Fields marked * are needed for a quote. We reply within 24 hours.</p>
            <p className="mt-4 text-muted">Prefer to talk? WhatsApp <a className="font-bold underline" href={waLink()} target="_blank" rel="noopener">{C.phoneShow}</a> or email <a className="font-bold underline" href={`mailto:${C.email}`}>{C.email}</a>.</p>
          </div>
          <EnquiryForm plats={plats} setPlats={setPlats} />
        </div>
      </section>

      <section className="bg-lilac py-20 text-plum dark:bg-[#1d0727] dark:text-fg" aria-labelledby="fh">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="fh" className="poster text-[clamp(44px,7vw,88px)]">Questions</h2>
          <Faq items={C.faq} />
        </div>
      </section>
      <Bubbles picks={[9, 3, 8]} title="What guests say" />
    </>
  );
}

import { useMemo, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import AnimatedContent from '@/components/bits/AnimatedContent';
import { C, eur, PLATTERS } from '@/lib/content';
import { areaKm, band, distTxt, feeTxt, kmTxt } from '@/lib/logic';
import { href } from '@/lib/nav';
import { Button } from '@/components/ui/button';
import { Field, Select } from '@/components/ui/field';
import { Doodle, Sticker } from '@/components/brand/Brand';
import { cn } from '@/lib/utils';

export const STEPS: [string, string][] = [
  ['Order any time', "Build your order here and send it on WhatsApp or by email, or DM us on Instagram. Give us at least 72 hours: order by Tuesday night for Saturday, or Wednesday night for Sunday."],
  ['We confirm', 'Within 24 hours we reply with your total, delivery fee and delivery or collection time.'],
  ['You pay', 'Once your order is confirmed: by card, Revolut transfer, or cash on delivery or collection.'],
  ['Saturday or Sunday', 'Delivered to your door or ready to collect, subject to availability.']
];

export function HowItWorks({ id = 'how' }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-20 bg-purple py-20 text-white md:py-28" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 id={`${id}-h`} className="poster text-[clamp(44px,7vw,92px)]">How ordering<br /><span className="text-yellow">works</span></h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative border-t-[3px] border-yellow pt-5"><AnimatedContent distance={40} delay={i * 0.1} duration={0.7}>
                <span className="poster block text-[96px] leading-[0.8] text-yellow" aria-hidden>{i + 1}</span>
                <h3 className="mt-4 font-display text-[26px] font-extrabold uppercase">{t}</h3>
                <p className="mt-2 text-white/85">{d}</p>
            </AnimatedContent></li>
          ))}
        </ol>
        <p className="mt-12 max-w-[70ch] rounded-2xl bg-night/25 p-5 text-[15px] text-white">
          We don't offer refunds, and orders can't be cancelled once confirmed because we buy ingredients and cook for them. If something is wrong with the food, contact us.
        </p>
      </div>
    </section>
  );
}

export function Delivery() {
  const [area, setArea] = useState('');
  const k = area === '' ? null : areaKm(+area);
  const bi = k === null ? -1 : band(k);
  const pos = useMemo(() => {
    if (k === null || bi < 0) return null;
    const lo = bi === 0 ? 0 : C.bands[bi - 1][0];
    const hi = C.bands[bi][0] > 1e8 ? lo + 30 : C.bands[bi][0];
    return ((bi + Math.min(1, (k - lo) / (hi - lo))) / C.bands.length) * 100;
  }, [k, bi]);
  const originNote = C.kitchenConfirmed
    ? 'Distances are estimated road distances from our kitchen in Celbridge. Your exact fee is confirmed when we reply.'
    : 'Distances are estimated from Dublin city centre, not our kitchen, until the kitchen location is confirmed. Your exact fee is confirmed when we reply.';

  return (
    <section id="delivery" className="scroll-mt-20 bg-bg py-20 md:py-28" aria-labelledby="del-h">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <p className="kicker text-purple dark:text-yellow">One fee per order</p>
            <h2 id="del-h" className="poster mt-3 text-[clamp(44px,7vw,92px)]">Delivery fees</h2>
          </div>
          <p className="text-[17px] text-muted">
            Set by distance from our kitchen in Celbridge and confirmed when we reply. Fees aren't negotiable. Over 20 km, we agree the price with you. Collection is free. Delivering in Kildare? <a className="font-bold text-purple underline underline-offset-4 dark:text-yellow" href={href('kildare')}>See Kildare towns</a>.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto pb-2" tabIndex={0} role="group" aria-label="Delivery fee scale, scrolls sideways on small screens">
          <div className="relative min-w-[640px] pt-12">
            {pos !== null && (
              <div className="absolute top-0 z-10 -translate-x-1/2 transition-[left] duration-500 ease-out" style={{ left: `${pos}%` }} aria-hidden>
                <span className="flex items-center gap-1 rounded-full bg-plum px-3 py-1.5 text-[13px] font-bold text-yellow whitespace-nowrap"><MapPin className="size-3.5" />{k! < 1 ? 'under 1' : kmTxt(k!)} km</span>
                <span className="mx-auto block h-3 w-[3px] bg-plum" />
              </div>
            )}
            <ol className="grid grid-cols-7 overflow-hidden rounded-2xl border-[3px] border-plum dark:border-white/20" aria-label="Delivery fee by distance">
              {C.bands.map((b, i) => (
                <li key={i} className={cn('border-r-[3px] border-plum px-2 py-4 text-center transition-colors last:border-r-0 dark:border-white/20',
                  bi === i ? 'bg-yellow text-plum' : i % 2 ? 'bg-lilac text-plum dark:bg-white/5 dark:text-fg' : 'bg-card')}>
                  <span className="poster block text-[30px]">{feeTxt(i, true)}</span>
                  <span className="mt-1 block text-[12.5px] font-semibold leading-tight opacity-80">{C.bandLabels[i]}{C.bands[i][1] === null && ', price agreed with you'}</span>
                </li>
              ))}
            </ol>
            <div className="mt-2 grid grid-cols-7 text-[12px] font-bold text-muted" aria-hidden>
              {C.bands.map((b, i) => <span key={i} className="text-right">{b[0] < 1e8 ? `${b[0]} km` : ''}</span>)}
            </div>
          </div>
        </div>
        <p className="mt-3 text-[14px] text-muted">A distance exactly on a band's limit pays that band's fee: 3 km is €3, 3.1 km is €4.</p>

        <div className="mt-10 grid gap-6 rounded-[28px] bg-lilac p-6 text-plum dark:bg-white/5 dark:text-fg md:grid-cols-[1fr_auto] md:items-end md:p-8">
          <Field label="Check your area" className="max-w-md">
            <Select id="dArea" value={area} onChange={(e) => setArea(e.target.value)}>
              <option value="">Choose your area…</option>
              <optgroup label="Dublin">{C.areas.map((a, i) => a[3] === 'D' && <option key={i} value={i}>{a[0]}</option>)}</optgroup>
              <optgroup label="Kildare">{C.areas.map((a, i) => a[3] === 'K' && <option key={i} value={i}>{a[0]}</option>)}</optgroup>
            </Select>
          </Field>
          <p id="dOut" aria-live="polite" className="text-[17px] md:text-right">
            {k === null ? 'Pick an area to see the estimated fee.' : <><b>{C.areas[+area][0]}</b> is {distTxt(k)} away: <b className="poster text-[30px] text-purple dark:text-yellow">{feeTxt(bi)}</b></>}
          </p>
          {originNote && <p className="text-[14px] text-muted md:col-span-2">{originNote}</p>}
        </div>
      </div>
    </section>
  );
}

export function Bubbles({ picks, title = 'What customers send us', sub }: { picks: number[]; title?: string; sub?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-plum py-20 text-white md:py-28" aria-labelledby="rev-h">
      <Doodle kind="star" className="absolute right-[6%] top-14 size-14 rotate-12 opacity-90" />
      <div className="wrap">
        <h2 id="rev-h" className="poster text-[clamp(44px,7vw,92px)]">{title}</h2>
        <p className="mt-3 text-white/75">{sub ?? 'Messages from our Instagram, shared without names.'}</p>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {picks.map((ix, i) => {
            const [q, when, big] = C.reviews[ix];
            return (
              <li key={ix} className={cn('flex flex-col', i % 2 ? 'md:mt-14 md:items-end' : 'items-start')}>
                <AnimatedContent distance={30} delay={(i % 2) * 0.12} duration={0.6} scale={0.96} className={cn('flex flex-col', i % 2 ? 'md:items-end' : 'items-start')}>
                  <blockquote className={cn('relative max-w-[520px] rounded-[26px] px-6 py-5 text-[18px] leading-snug',
                    i % 2 ? 'rounded-br-md bg-yellow text-plum' : 'rounded-bl-md bg-white text-plum', big && 'text-[21px] font-semibold')}>
                    <p>“{q}”</p>
                  </blockquote>
                  <span className="mt-2 px-2 text-[13px] text-white/70">Instagram customer · {when}</span>
                </AnimatedContent>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function CateringTeaser() {
  return (
    <section className="relative overflow-hidden bg-yellow py-20 text-plum md:py-24" aria-labelledby="cat-h">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="kicker">Catering and party platters</p>
          <h2 id="cat-h" className="poster mt-3 text-[clamp(48px,8vw,108px)]">Feeding a crowd?</h2>
          <p className="mt-4 max-w-[52ch] text-[18px]">Trays of jollof, fried rice and gizzard dodo for birthdays, family gatherings and work events. Book with 14 days' notice.</p>
          <Button asChild size="lg" className="mt-7"><a href={href('catering')}>Plan your catering <ArrowRight /></a></Button>
        </div>
        <ul className="grid gap-3">
          {PLATTERS.map((p, i) => (
            <li key={p.id} className={cn('flex items-center justify-between rounded-2xl border-[3px] border-plum bg-white px-5 py-4 shadow-[6px_6px_0_#2a0838]', i === 1 && 'lg:ml-6 lg:-mr-3', i === 2 && 'lg:ml-12 lg:-mr-6')}>
              <span className="font-display text-[20px] font-extrabold uppercase">{p.n}</span>
              <span className="poster text-[24px] text-purple">from {eur(p.p)}</span>
            </li>
          ))}
        </ul>
      </div>
      <Sticker size={150} className="absolute -bottom-10 -right-6 hidden md:block" text="✦ PARTY TRAYS ✦ DUBLIN & KILDARE " />
    </section>
  );
}

export function Allergens() {
  const dishes = C.menu.flatMap((m) => (m.s === 'drinks' ? [] : m.items));
  const anyKnown = dishes.some((d) => C.dishAllergens[d.id]);
  return (
    <section id="allergens" className="scroll-mt-20 bg-bg py-20 md:py-28" aria-labelledby="all-h">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="all-h" className="poster text-[clamp(44px,7vw,84px)]">Allergens</h2>
          <p className="mt-4 text-[17px] text-muted">Our kitchen handles the 14 major allergens. If you have any allergy, including one not listed, tell us when you order and we'll check before cooking.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {C.allergens.map((a) => <li key={a} className="rounded-full border-2 border-line px-3 py-1.5 text-[14px] font-semibold">{a}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-[26px] font-extrabold uppercase">Allergens by dish</h3>
          {!anyKnown && <p className="mt-2 text-[15px] text-muted">The chef is confirming which allergens each dish contains. Until this table is complete, please ask us before ordering if you have any allergy.</p>}
          <dl className="mt-5 grid overflow-hidden rounded-2xl border-2 border-line sm:grid-cols-2">
            {dishes.map((d) => {
              const a = C.dishAllergens[d.id];
              return (
                <div key={d.id} className="flex items-center justify-between gap-3 border-b-2 border-line px-4 py-3 text-[15px] odd:bg-card sm:odd:border-r-2">
                  <dt className="font-semibold">{d.n}</dt>
                  <dd className={cn('text-right', !a && 'tbc')}>{a ? (a.length ? a.join(', ') : 'None of the 14') : C.placeholders.allergens ?? 'To be confirmed'}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}

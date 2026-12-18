import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import SplitText from '@/components/bits/SplitText';
import Magnet from '@/components/bits/Magnet';
import { Button } from '@/components/ui/button';
import { Doodle, Sticker } from '@/components/brand/Brand';
import { href } from '@/lib/nav';
import { cutoff, fmtShort, weekendDays } from '@/lib/logic';
import { scrollToId } from '@/components/layout/SmoothScroll';

export function Availability({ className = '' }: { className?: string }) {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const d = weekendDays();
    if (!d.length) return setT('Message us for the next open weekend');
    // The deadline that keeps every listed day open is the earliest one: Saturday's if Saturday is listed.
    const c = cutoff(d[0]);
    setT(`Now taking orders for ${d.map(fmtShort).join(' & ')} · order by ${c.toLocaleDateString('en-IE', { weekday: 'short', day: 'numeric', month: 'short' })}, 23:59`);
  }, []);
  return (
    <p className={`inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[14px] font-semibold ring-1 ring-white/20 ${className}`} id="avail">
      <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-wa opacity-75 motion-reduce:hidden" /><span className="relative inline-flex size-2.5 rounded-full bg-wa" /></span>
      {t ?? 'Weekend delivery and collection, every Saturday and Sunday'}
    </p>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-plum text-white grain" aria-labelledby="hero-h">
      <div className="wrap relative grid items-center gap-10 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-[1.35fr_1fr]">
        <div className="relative z-10">
          <Availability />
          <h1 id="hero-h" className="poster mt-7 text-[clamp(46px,6.8vw,98px)]">
            <span className="sr-only">Home-cooked Nigerian food, made fresh for your weekend</span>
            <span aria-hidden className="block">
              <SplitText text="Home-cooked" tag="span" className="!block" textAlign="left" splitType="chars" delay={28} duration={0.9} effect="rise" trigger="load" />
              <SplitText text="Nigerian food" tag="span" className="!block text-yellow" textAlign="left" splitType="chars" delay={28} duration={0.9} effect="rise" trigger="load" />
              <SplitText text="for your weekend" tag="span" className="!block text-[0.62em]" textAlign="left" splitType="words" delay={80} duration={0.9} effect="rise" trigger="load" />
            </span>
          </h1>
          <p className="mt-7 max-w-[50ch] text-[18px] text-white/85">
            Jollof, stews, gizzard dodo and hot honey suya wings from Chef Mayokun's kitchen. Delivered across Dublin and Kildare, or ready to collect, every Saturday and Sunday.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet padding={60} magnetStrength={4}>
              <Button variant="yellow" size="lg" onClick={() => scrollToId('box')}>Order for the weekend <ArrowRight /></Button>
            </Magnet>
            <Button asChild variant="ghost" size="lg" className="text-white"><a href={href('catering')}><CalendarCheck />Catering for an event</a></Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px]" aria-hidden>
          <div className="absolute inset-[6%] rounded-full bg-purple/40 blur-3xl" />
          <Sticker size={460} className="!size-full" />
          <Doodle kind="chilli" className="absolute -left-[4%] top-[8%] w-[22%] animate-[bob_5s_ease-in-out_infinite] [--r:-24deg]" />
          <Doodle kind="plantain" className="absolute -right-[2%] top-[56%] w-[24%] animate-[bob_6s_ease-in-out_infinite_.8s] [--r:14deg]" />
          <Doodle kind="star" className="absolute right-[6%] top-[2%] w-[13%] animate-[bob_4.5s_ease-in-out_infinite_.3s]" />
          <Doodle kind="leaf" className="absolute bottom-[2%] left-[10%] w-[15%] animate-[bob_5.5s_ease-in-out_infinite_1.2s] [--r:-10deg]" />
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-night/40">
        <dl className="wrap grid gap-6 py-7 sm:grid-cols-3">
          {[
            ['72 hours\' notice', 'Order by Tuesday night for Saturday, or Wednesday night for Sunday. We reply within 24 hours.'],
            ['Delivery from €2', 'Charged by distance. Free to collect.'],
            ['Cash, card or Revolut', 'Nothing to pay now. You pay once we confirm your order.']
          ].map(([k, v]) => (
            <div key={k}><dt className="poster text-[24px] text-yellow">{k}</dt><dd className="mt-1.5 text-[15px] text-white/80">{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function DishLoop() {
  const dishes = ['Jollof rice', 'Ayamase', 'Gizzard dodo', 'Hot honey suya wings', 'Egusi', 'Efo riro', 'Fried rice', 'Plantain'];
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {dishes.map((d) => <li key={d} className="flex items-center gap-8 whitespace-nowrap"><span>{d}</span><span className="text-purple" aria-hidden>✦</span></li>)}
    </ul>
  );
  return (
    <div className="relative z-10 -my-4 rotate-[-1.5deg] overflow-hidden border-y-[3px] border-plum bg-yellow py-4 text-plum" aria-label="On the menu">
      <div className="poster flex w-max animate-[marquee_38s_linear_infinite] text-[clamp(28px,4vw,52px)] motion-reduce:animate-none">
        {row(false)}{row(true)}
      </div>
    </div>
  );
}

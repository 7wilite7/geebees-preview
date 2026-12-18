import { ArrowRight } from 'lucide-react';
import SplitText from '@/components/bits/SplitText';
import ScrollReveal from '@/components/bits/ScrollReveal';
import AnimatedContent from '@/components/bits/AnimatedContent';
import { C, PLATTERS, eur, photo } from '@/lib/content';
import { areaKm, band, distTxt, feeTxt } from '@/lib/logic';
import { href, type Page } from '@/lib/nav';
import { Button } from '@/components/ui/button';
import { Doodle, Sticker } from '@/components/brand/Brand';
import { Bubbles, HowItWorks } from '@/sections/Info';
import { cn } from '@/lib/utils';

function Crumb({ here }: { here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] text-white">
      <a href={href('home')} className="underline-offset-4 hover:underline">Home</a> <span aria-hidden>/</span> <span aria-current="page">{here}</span>
    </nav>
  );
}

export function StoryPage() {
  const family: [string, string, string, [string, string] | null][] = [
    ['The name', "GeeBee's", 'Named for his mother, Gee Bee. The cooking is the food she raised him on.', null],
    ['The combo', 'Tee-Time Box', 'Our combo of one main and two sides, named after his little sister.', [href('home', 'box'), 'Build a Tee-Time Box']],
    ['The favourite', 'Gizzard Dodo', "Peppered gizzard with sweet fried plantain. Chef Mayokun's own favourite on the menu.", [href('home', 'menu'), 'See the menu']]
  ];
  const chef = photo('chef');
  return (
    <>
      <section className="relative overflow-hidden bg-plum text-white grain" aria-labelledby="sh">
        <div className="wrap grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Crumb here="Our story" />
            <h1 id="sh" className="poster mt-6 text-[clamp(46px,7vw,100px)]">
              <span className="sr-only">Named after Mum, cooked like home</span>
              <span aria-hidden><SplitText text="Named after Mum," tag="span" className="!block" textAlign="left" delay={24} trigger="load" /><SplitText text="cooked like home" tag="span" className="!block text-yellow" textAlign="left" delay={24} trigger="load" /></span>
            </h1>
            <p className="mt-6 max-w-[50ch] text-[18px] text-white/85">GeeBee's is Chef Mayokun Alli's kitchen, cooking the Nigerian food he grew up on for Dublin and Kildare.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[360px]">
            {chef ? (
              <figure className="rotate-2 rounded-[28px] border-[6px] border-white bg-white shadow-2xl"><img src={chef} alt="Chef Mayokun Alli" className="aspect-[4/5] w-full rounded-[22px] object-cover" /></figure>
            ) : (
              <div className="relative" aria-hidden>
                <Sticker size={360} className="!aspect-square !h-auto !w-full" text="✦ CHEF MAYOKUN ALLI ✦ COOKING SINCE AGE NINE " />
                <Doodle kind="leaf" className="absolute -bottom-2 -left-2 w-[22%] animate-[bob_5s_ease-in-out_infinite]" />
              </div>
            )}
            {!chef && C.preview && <p className="mt-3 text-center text-[13px] text-white/60">Preview: portrait of Chef Mayokun goes here</p>}
          </div>
        </div>
      </section>

      <section className="bg-bg py-24 md:py-32" aria-label="The story">
        <div className="wrap max-w-[1000px]">
          <ScrollReveal baseOpacity={0.12} enableBlur blurStrength={3} baseRotation={0} textClassName="font-display !text-[clamp(30px,4.4vw,54px)] font-extrabold leading-[1.08] tracking-tight">
            GeeBee's started in 2023, but the idea goes back to Chef Mayokun Alli at nine years old, when he first turned on a stove.
          </ScrollReveal>
          <p className="mt-10 max-w-[62ch] text-[19px] text-muted">
            The name honours his mother, Gee Bee, who raised him on food and family. Every weekend he cooks fresh for that weekend's orders, and the aim has stayed simple: to bless the bellies of people everywhere with Nigerian food made with love.
          </p>
          <p className="poster mt-10 text-[clamp(48px,8vw,96px)] text-purple dark:text-yellow">Bless your belly</p>
        </div>
      </section>

      <section className="bg-lilac py-20 text-plum dark:bg-[#1d0727] dark:text-fg" aria-labelledby="fam">
        <div className="wrap">
          <h2 id="fam" className="poster text-[clamp(44px,7vw,84px)]">Family on the menu</h2>
          <p className="mt-3 max-w-[56ch]">Three things on our menu and in our name come straight from the chef's family.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {family.map(([k, t, d, link], i) => (
              <AnimatedContent key={t} distance={40} delay={i * 0.1}>
                <article className={cn('flex h-full flex-col rounded-[28px] border-[3px] border-plum p-7 dark:border-white/15', ['bg-white text-plum', 'bg-yellow text-plum', 'bg-purple text-white'][i])}>
                  <p className="kicker opacity-90">{k}</p>
                  <h3 className="poster mt-3 text-[40px]">{t}</h3>
                  <p className="mt-3 flex-1">{d}</p>
                  {link && <a href={link[0]} className="mt-5 inline-flex items-center gap-1.5 font-bold underline underline-offset-4">{link[1]} <ArrowRight className="size-4" /></a>}
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>
      <Bubbles picks={C.reviews.map((_, i) => i)} />
    </>
  );
}

export function KildarePage() {
  const towns = C.areas.map((a, i) => [a, i] as const).filter(([a]) => a[3] === 'K');
  return (
    <>
      <section className="relative overflow-hidden bg-purple text-white" aria-labelledby="kh">
        <div className="wrap py-14 md:py-20">
          <Crumb here="Kildare" />
          <h1 id="kh" className="poster mt-6 max-w-[14ch] text-[clamp(48px,8.5vw,116px)]">Nigerian food delivered across <span className="text-yellow">Co. Kildare</span></h1>
          <p className="mt-6 max-w-[58ch] text-[18px] text-white/90">Jollof, egusi, ayamase, gizzard dodo and suya wings, cooked fresh in our kitchen and delivered to Kildare every Saturday and Sunday. Party platters too.</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Kildare towns we deliver to">
            {towns.map(([a]) => <li key={a[0]} className="rounded-full bg-white/12 px-3 py-1.5 text-[14px] font-semibold">{a[0]}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="yellow" size="lg"><a href={href('home', 'box')}>Order for the weekend <ArrowRight /></a></Button>
            <Button asChild variant="ghost" size="lg" className="text-white"><a href={href('catering')}>Kildare catering</a></Button>
          </div>
        </div>
        <Sticker size={220} tone="yellow" className="absolute -right-10 top-10 hidden lg:block" text="✦ LEIXLIP ✦ MAYNOOTH ✦ NAAS ✦ NEWBRIDGE " />
      </section>

      <section className="bg-bg py-20" aria-labelledby="kt">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="kt" className="poster text-[clamp(40px,6vw,76px)]">Delivery to Kildare towns</h2>
            <p className="mt-4 text-muted">Estimated fees, confirmed when we reply to your order. Collection is free. Your town not listed? Message us and we'll check.</p>
            <div className="mt-8 rounded-[28px] bg-yellow p-6 text-plum">
              <h3 className="font-display text-[24px] font-extrabold uppercase">Ordering for a group?</h3>
              <p className="mt-2">Weekend orders pay one delivery fee per order, so ordering together with family or housemates keeps it down. For parties, delivery is included in your catering quote.</p>
            </div>
          </div>
          <div>
            <table className="w-full overflow-hidden rounded-2xl border-2 border-line text-left">
              <caption className="sr-only">Estimated delivery distance and fee for Kildare towns</caption>
              <thead className="bg-plum text-white"><tr><th className="px-4 py-3">Town</th><th className="px-4 py-3">Distance</th><th className="px-4 py-3 text-right">Delivery</th></tr></thead>
              <tbody>
                {towns.map(([a, i]) => { const k = areaKm(i); return (
                  <tr key={a[0]} className="border-t-2 border-line odd:bg-card"><th scope="row" className="px-4 py-3 font-semibold">{a[0]}</th><td className="px-4 py-3">{distTxt(k)}</td><td className="px-4 py-3 text-right font-bold">{feeTxt(band(k))}</td></tr>
                ); })}
              </tbody>
            </table>
            <p className="mt-3 text-[14px] text-muted">{C.kitchenConfirmed ? 'Estimated road distances from our kitchen in Celbridge. Over 20 km, we agree the delivery price with you.' : 'Distances are estimated from Dublin city centre, not our kitchen, until the kitchen location is confirmed. Your exact fee is confirmed when we reply.'}</p>
            <ul className="mt-8 grid gap-2">
              {PLATTERS.map((p) => <li key={p.id} className="flex justify-between rounded-xl bg-lilac px-4 py-3 text-plum dark:bg-white/5 dark:text-fg"><span className="font-semibold">{p.n}</span><b>from {eur(p.p)}</b></li>)}
            </ul>
            <Button asChild className="mt-4"><a href={href('catering')}>Plan an event in Kildare <ArrowRight /></a></Button>
          </div>
        </div>
      </section>
      <HowItWorks id="how-k" />
      <Bubbles picks={[0, 2, 6]} title="What customers say" />
    </>
  );
}

/** Inline formatting in the owner's legal text: **bold** labels and the support address as a link. The words are never changed. */
function Inline({ t }: { t: string }) {
  return <>{t.split(/(\*\*[^*]+\*\*|support@geebees\.me)/).map((s, j) =>
    s.startsWith('**') ? <b key={j} className="text-fg">{s.slice(2, -2)}</b>
      : s === 'support@geebees.me' ? <a key={j} href="mailto:support@geebees.me" className="font-semibold text-purple underline dark:text-yellow">{s}</a>
      : s)}</>;
}

/** Renders the owner's text line by line: "# " and "## " are headings, "- " lines form a list, anything else is a paragraph. */
function LegalBody({ body }: { body: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) out.push(<ul key={`u${out.length}`} className="grid list-disc gap-2 pl-6 text-muted marker:text-purple dark:marker:text-yellow">{list.map((l, i) => <li key={i}><Inline t={l} /></li>)}</ul>);
    list = [];
  };
  for (const line of body.split('\n')) {
    if (line.startsWith('- ')) { list.push(line.slice(2)); continue; }
    flush();
    if (line.startsWith('## ')) out.push(<h3 key={out.length} className="mt-4 font-display text-[21px] font-extrabold uppercase">{line.slice(3)}</h3>);
    else if (line.startsWith('# ')) out.push(<h2 key={out.length} className="mt-8 font-display text-[28px] font-extrabold uppercase">{line.slice(2)}</h2>);
    else if (line.trim()) out.push(<p key={out.length} className="text-muted"><Inline t={line} /></p>);
  }
  flush();
  return <>{out}</>;
}

export function PolicyPage({ which }: { which: 'terms' | 'privacy' | 'cookies' }) {
  const p = C.policies[which];
  return (
    <>
      <section className="bg-plum text-white">
        <div className="wrap py-14 md:py-20">
          <Crumb here={p.title} />
          <h1 className="poster mt-6 text-[clamp(48px,8vw,104px)]">{p.title}</h1>
        </div>
      </section>
      <section className="bg-bg py-16">
        <div className="wrap max-w-[760px]">
          <div className="grid gap-4 text-[17px] leading-relaxed">
            <LegalBody body={p.body} />
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-plum py-24 text-white md:py-32">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="poster text-[clamp(100px,18vw,220px)] leading-[0.8] text-yellow">404</p>
          <h1 className="poster mt-4 text-[clamp(40px,6vw,72px)]">This page wandered off</h1>
          <p className="mt-4 text-white/80">It may have moved. Try the menu or catering instead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="yellow" size="lg"><a href={href('home', 'menu')}>Go to the menu</a></Button>
            <Button asChild variant="ghost" size="lg" className="text-white"><a href={href('catering')}>Catering</a></Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[220px] sm:max-w-[320px]" aria-hidden><Sticker size={320} className="!aspect-square !h-auto !w-full" text="✦ LOST? ✦ STILL HUNGRY? " /></div>
      </div>
    </section>
  );
}

export const TITLES: Record<Page, [string, string]> = {
  home: ["GeeBee's | Nigerian food delivery in Dublin and Kildare", "Home-cooked Nigerian food from Chef Mayokun's kitchen: jollof, stews, gizzard dodo and suya wings, delivered across Dublin and Kildare every weekend."],
  catering: ["Nigerian catering in Dublin and Kildare | GeeBee's", 'Party platters of jollof, fried rice and gizzard dodo for birthdays, family gatherings and work events. Book with 14 days\' notice.'],
  story: ["Our story | GeeBee's, Nigerian home cooking in Dublin", "How Chef Mayokun Alli started GeeBee's, named after his mother, cooking the Nigerian food he grew up on."],
  kildare: ["Nigerian food delivery and catering in Kildare | GeeBee's", 'Weekend delivery of jollof, egusi, ayamase and suya wings to Leixlip, Celbridge, Maynooth, Naas, Newbridge and across Co. Kildare.'],
  terms: [C.policies.terms.pageTitle, C.policies.terms.desc],
  privacy: [C.policies.privacy.pageTitle, C.policies.privacy.desc],
  cookies: [C.policies.cookies.pageTitle, C.policies.cookies.desc],
  '404': ["Page not found | GeeBee's", 'This page could not be found.']
};

import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import ClickSpark from '@/components/bits/ClickSpark';
import AnimatedContent from '@/components/bits/AnimatedContent';
import { C, ITEMS, eur, photo, photoNote, priceLabel, type Item } from '@/lib/content';
import { useCart } from '@/store/cart';
import { DishArt } from '@/components/brand/Brand';
import { href } from '@/lib/nav';
import { cn } from '@/lib/utils';

function Allergen({ id }: { id: string }) {
  const a = C.dishAllergens[id];
  if (a === undefined) return null;
  return a ? <span className="text-[13px] opacity-75">Contains: {a.length ? a.join(', ') : 'none of the 14 major allergens'}</span>
    : <span className="text-[13px] font-semibold text-[#ffcf8a]">{C.placeholders.allergens ?? 'Allergens to be confirmed'}</span>;
}

function AddButton({ id, label = 'Add', o, p, className }: { id: string; label?: string; o?: string; p?: number; className?: string }) {
  const { add, countOf } = useCart();
  const n = countOf(id);
  return (
    <ClickSpark sparkColor={['#ffd84d', '#ffffff']} sparkCount={8} sparkRadius={22} className="rounded-full">
      <button type="button" data-id={id} onClick={() => add(id, o, p)} aria-label={`Add ${ITEMS[id].n}${o ? `, ${o}` : ''} to order`}
        className={cn('relative inline-flex h-11 items-center gap-1.5 rounded-full bg-yellow px-4 font-bold text-plum transition hover:-translate-y-0.5 active:scale-95', className)}>
        <Plus className="size-4" />{label}
        {n > 0 && <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-purple text-[12px] text-white ring-2 ring-plum" aria-label={`${n} in order`}>{n}</span>}
      </button>
    </ClickSpark>
  );
}

function Row({ it }: { it: Item }) {
  const [vi, setVi] = useState(0);
  const isPlatter = it.from;
  const isDrink = ITEMS[it.id].cat === 'drinks';
  return (
    <li className="group grid grid-cols-[auto_1fr] gap-4 border-b border-dashed border-white/20 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
      <div className={cn('size-[76px] shrink-0 overflow-hidden rounded-full bg-white/8 ring-2 ring-white/10 transition group-hover:ring-yellow sm:size-[88px]', isDrink && 'bg-transparent')}>
        <DishArt a={it.a} photo={photo(it.id)} alt={it.n} crop={C.photoCrops[it.id]} className={photo(it.id) ? (isDrink ? 'object-contain p-1' : '') : 'scale-[1.35] [&>svg]:translate-y-[4%]'} />
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-[23px] font-extrabold uppercase leading-tight tracking-tight">{it.n}</h3>
          <span className="hidden flex-1 border-b-2 border-dotted border-white/25 sm:block" aria-hidden />
          <span className="poster text-[24px] text-yellow">{it.var ? eur(it.var[vi][1]) : priceLabel(it)}</span>
        </div>
        {it.d && <p className="mt-1 text-[15px] text-white/75">{it.d}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {it.tags?.map((t) => <span key={t} className="rounded-full bg-purple px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-wider">{t}</span>)}
          {!isDrink && <Allergen id={it.id} />}
          {!isDrink && photoNote(it.id) && <span className="rounded-full border border-dashed border-white/40 px-2 py-0.5 text-[12px] text-white/75">{photoNote(it.id)}</span>}
          {isPlatter && <span className="text-[13px] opacity-75">{C.serves[it.id] ?? 'Serving size to be confirmed'}</span>}
        </div>
        {it.var && (
          <div role="radiogroup" aria-label={`${it.n} options`} className="mt-3 inline-flex flex-wrap gap-0.5 rounded-[22px] bg-white/10 p-1">
            {it.var.map(([v, p], i) => (
              <button key={v} type="button" role="radio" aria-checked={vi === i} onClick={() => setVi(i)}
                className={cn('h-9 whitespace-nowrap rounded-full px-3.5 text-[14px] font-bold transition', vi === i ? 'bg-white text-plum' : 'text-white/85 hover:text-white')}>
                {v} · {eur(p)}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="col-span-2 sm:col-span-1 sm:justify-self-end">
        {isPlatter
          ? <a href={`${href('catering')}?platter=${it.id}#enquire`} className="inline-flex h-11 items-center gap-1.5 rounded-full border-2 border-yellow px-4 font-bold text-yellow transition hover:bg-yellow hover:text-plum">Enquire <ArrowRight className="size-4" /></a>
          : <AddButton id={it.id} o={it.var?.[vi][0] ?? ''} p={it.var?.[vi][1]} />}
      </div>
    </li>
  );
}

export function StartHere() {
  return (
    <section className="bg-bg py-20" aria-labelledby="start-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="start-h" className="poster text-[clamp(40px,6vw,72px)]">New here?<br /><span className="text-purple dark:text-yellow">Start with these.</span></h2>
          <p className="max-w-[36ch] text-muted">Three dishes our regulars come back for. Add one, or build a Tee-Time Box.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {C.startHere.map(([id, why], i) => {
            const it = ITEMS[id];
            return (
              <AnimatedContent key={id} distance={50} delay={i * 0.08} duration={0.7}>
                <article className={cn('relative flex h-full flex-col overflow-hidden rounded-[28px] border-[3px] border-plum p-6 dark:border-white/15',
                  ['bg-yellow text-plum', 'bg-purple text-white', 'bg-plum text-white'][i])}>
                  <p className="kicker">{why}</p>
                  <div className={cn('relative mx-auto my-4 aspect-[4/3] w-full max-w-[300px]', photo(it.id) && 'overflow-hidden rounded-2xl ring-[3px] ring-plum/80')}><DishArt a={it.a} photo={photo(it.id)} alt={it.n} />{photoNote(it.id) && <span className="absolute left-2 top-2 rounded-full bg-plum/85 px-2.5 py-1 text-[12px] font-bold text-white">{photoNote(it.id)}</span>}</div>
                  <div className="mt-auto flex items-end justify-between gap-3">
                    <div><h3 className="poster text-[34px]">{it.n}</h3><p className="poster mt-1 text-[26px] opacity-90">{it.var ? `from ${eur(it.p)}` : eur(it.p)}</p></div>
                    <AddButton id={id} o={it.var?.[0][0] ?? ''} p={it.var?.[0][1]} className={i === 0 ? 'bg-plum text-yellow' : ''} />
                  </div>
                </article>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function MenuBoard() {
  const tabs = C.menu.filter((m) => m.s !== 'box');
  const [tab, setTab] = useState(tabs[0].s);
  const cur = tabs.find((t) => t.s === tab)!;
  return (
    <section id="menu" className="scroll-mt-20 bg-bg pb-24" aria-labelledby="menu-h">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[36px] bg-plum px-5 py-10 text-white shadow-[0_30px_60px_-20px_rgba(42,8,56,.6)] sm:px-10 md:py-14">
          <div className="absolute inset-0 grain opacity-60" aria-hidden />
          <div className="relative">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="kicker text-yellow">Cooked to order for the weekend</p>
                <h2 id="menu-h" className="poster mt-2 text-[clamp(56px,9vw,120px)]">The menu</h2>
              </div>
              <p className="max-w-[34ch] text-[15px] text-white/75">Prices in euro. Everything is homemade, fresh for Saturday and Sunday. Nothing is spicy unless you ask: add it to your order notes.</p>
            </div>
            <div className="rule mt-6 text-yellow" />

            <div role="tablist" aria-label="Menu sections" className="-mx-1 mt-7 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
              {tabs.map((t) => (
                <button key={t.s} id={`tab-${t.s}`} role="tab" type="button" aria-selected={tab === t.s} aria-controls={`panel-${t.s}`} onClick={() => setTab(t.s)}
                  className={cn('h-11 shrink-0 rounded-full px-5 font-display text-[17px] font-extrabold uppercase tracking-wide transition',
                    tab === t.s ? 'bg-yellow text-plum' : 'bg-white/10 text-white hover:bg-white/20')}>
                  {t.c}
                </button>
              ))}
            </div>

            <div id={`panel-${cur.s}`} role="tabpanel" aria-labelledby={`tab-${cur.s}`} className="mt-4">
              {cur.d && <p className="mb-2 rounded-2xl bg-white/8 px-4 py-3 text-[15px] text-white/85">{cur.d}</p>}
              <ul key={cur.s} className="grid animate-[fade-in_.3s_ease-out] gap-x-12 lg:grid-cols-2">
                {cur.items.map((it) => <Row key={it.id} it={it} />)}
              </ul>
            </div>
            {C.preview && <p className="mt-8 text-[13.5px] text-white/65">Preview: anything in [brackets] or marked as a placeholder is waiting for the owner. Dishes without a photo are illustrated for now.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

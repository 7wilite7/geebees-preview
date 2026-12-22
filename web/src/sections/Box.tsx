import { useRef, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import ClickSpark from '@/components/bits/ClickSpark';
import { C, ITEMS, eur } from '@/lib/content';
import { useCart } from '@/store/cart';
import { DishArt, Sticker } from '@/components/brand/Brand';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ART: Record<string, string> = {
  'Jollof Rice': 'jollof', 'Fried Rice': 'fried', Chicken: 'meat', Beef: 'meat', 'Gizzard Dodo': 'gizdodo',
  Coleslaw: 'slaw', Plantain: 'plantain', Corn: 'corn'
};
const GROUPS = [
  ['bx-main', 'Choose your main', C.box.main],
  ['bx-s1', 'Choose a protein side', C.box.s1],
  ['bx-s2', 'Choose a second side', C.box.s2]
] as const;

function Slot({ v, label, className }: { v?: string; label: string; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden rounded-[18px] border-[3px] border-plum bg-[#f4efe6] transition-colors', className)}>
      {v ? (
        <div key={v} className="absolute inset-0 animate-[fade-in_.35s_ease-out]">
          <DishArt a={ART[v]} className="absolute left-1/2 top-1/2 w-[210%] -translate-x-1/2 -translate-y-[46%]" />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-plum/25 m-2 rounded-xl">
          <span className="px-2 text-center text-[13px] font-bold uppercase tracking-wider text-plum/75">{label}</span>
        </div>
      )}
      {v && <span className="absolute bottom-2 left-2 rounded-full bg-plum px-2.5 py-1 text-[12px] font-bold text-white">{v}</span>}
    </div>
  );
}

export function BoxBuilder() {
  const box = ITEMS.box;
  const { add, countOf, toast } = useCart();
  const [pick, setPick] = useState<Record<string, string>>({});
  const refs = useRef<Record<string, HTMLInputElement | null>>({});
  const done = GROUPS.every(([g]) => pick[g]);
  const n = countOf('box');

  const onAdd = () => {
    const miss = GROUPS.findIndex(([g]) => !pick[g]);
    if (miss > -1) { toast(GROUPS[miss][1]); refs.current[GROUPS[miss][0]]?.focus(); return; }
    add('box', GROUPS.map(([g]) => pick[g]).join(', '));
  };

  return (
    <section id="box" className="relative scroll-mt-24 overflow-hidden bg-lilac py-20 text-plum dark:bg-[#1d0727] dark:text-fg md:py-28" aria-labelledby="box-h">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-[520px] rounded-[30px] border-[3px] border-plum bg-white p-3 shadow-[10px_10px_0_#2a0838] dark:shadow-[10px_10px_0_#8a1cf2]">
            <div className="grid aspect-[4/3] grid-cols-[1.15fr_1fr] grid-rows-2 gap-3">
              <Slot v={pick['bx-main']} label="Main" className="row-span-2" />
              <Slot v={pick['bx-s1']} label="Protein" />
              <Slot v={pick['bx-s2']} label="Side" />
            </div>
          </div>
          <div className={cn('absolute -right-2 -top-8 transition-opacity sm:-right-6', done ? 'opacity-100' : 'opacity-0')} aria-hidden>
            {done && <div className="animate-[stamp_.5s_cubic-bezier(.2,1.4,.4,1)_both]"><Sticker size={128} text="✦ TEE-TIME BOX ✦ READY TO GO " /></div>}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="kicker text-purple dark:text-yellow">Our combo · named after the chef's little sister</p>
          <h2 id="box-h" className="poster mt-3 text-[clamp(50px,8vw,104px)]">Tee-Time Box</h2>
          <p className="mt-3 flex items-baseline gap-3 text-[18px]"><span className="poster text-[44px] text-purple dark:text-yellow">{eur(box.p)}</span>One main and two sides, packed in one box.</p>

          <div className="mt-7 grid gap-5">
            {GROUPS.map(([g, label, opts], gi) => (
              <fieldset key={g}>
                <legend className="mb-2 flex items-center gap-2 font-bold"><span className="grid size-7 place-items-center rounded-full bg-plum text-[14px] text-yellow dark:bg-yellow dark:text-plum">{gi + 1}</span>{label}</legend>
                <div className="flex flex-wrap gap-2">
                  {opts.map((o, oi) => (
                    <label key={o} className={cn('relative flex h-12 cursor-pointer items-center gap-2 rounded-full border-[2.5px] px-5 font-bold transition',
                      pick[g] === o ? 'border-plum bg-plum text-yellow dark:border-yellow dark:bg-yellow dark:text-plum' : 'border-plum/25 bg-white hover:border-plum dark:border-white/20 dark:bg-white/5 dark:hover:border-yellow')}>
                      <input ref={oi === 0 ? (el) => { refs.current[g] = el; } : undefined} type="radio" name={g} value={o} checked={pick[g] === o}
                        onChange={() => setPick((p) => ({ ...p, [g]: o }))} className="peer absolute inset-0 cursor-pointer appearance-none rounded-full focus-visible:outline-none" />
                      {pick[g] === o && <Check className="size-4" />}{o}
                      <span className="pointer-events-none absolute -inset-1 rounded-full ring-purple peer-focus-visible:ring-[3px]" />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <p className="mt-5 text-[14px] text-muted">{C.dishAllergens.box ? `Contains: ${C.dishAllergens.box.join(', ')}` : <span className="tbc">{C.placeholders.allergens ?? 'Allergens not yet confirmed.'} Ask us before ordering.</span>}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <ClickSpark sparkColor={['#ffd84d', '#8a1cf2']} sparkCount={10} sparkRadius={26} className="rounded-full">
              <Button size="lg" onClick={onAdd} data-id="box"><Plus />Add Tee-Time Box · {eur(box.p)}</Button>
            </ClickSpark>
            {n > 0 && <span className="rounded-full bg-yellow px-3 py-1.5 text-[14px] font-bold text-plum" data-marks>{n} in order</span>}
          </div>
        </div>
      </div>
    </section>
  );
}

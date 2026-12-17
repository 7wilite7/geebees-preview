import { useEffect, useState } from 'react';
import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { C } from '@/lib/content';
import { cn } from '@/lib/utils';
import { href, homeHash, type Page } from '@/lib/nav';
import { useCart } from '@/store/cart';
import { Sticker } from '@/components/brand/Brand';

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem('gb-theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  };
  return (
    <button type="button" onClick={flip} className={cn('grid size-11 place-items-center rounded-full transition hover:bg-white/10', className)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark}>
      {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}

export function Header({ page }: { page: Page }) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const links: [string, string, boolean][] = [
    ['Menu', homeHash(page, 'menu'), false],
    ['Tee-Time Box', homeHash(page, 'box'), false],
    ['Catering', href('catering'), page === 'catering'],
    ['Our story', href('story'), page === 'story'],
    ['Delivery', homeHash(page, 'delivery'), false]
  ];
  return (
    <>
      {C.preview && (
        <aside aria-label="Preview notice" className="bg-yellow px-4 py-2 text-center text-[13.5px] font-semibold text-plum">
          Website preview for GeeBee's. Nothing is ordered unless you press send in the WhatsApp or email message this site prepares.
        </aside>
      )}
      <header className={cn('sticky top-0 z-40 text-white transition-[background-color,box-shadow] duration-300', scrolled ? 'bg-plum/95 shadow-[0_8px_30px_rgba(20,3,28,.35)] backdrop-blur' : 'bg-plum')}>
        <div className="wrap flex h-[72px] items-center gap-3">
          <a href={href('home')} className="flex items-center gap-2.5">
            <Sticker size={46} spin={false} decorative text="✦ BLESS YOUR BELLY ✦ EST 2023 " />
            <span className="font-display text-[26px] font-black lowercase leading-none tracking-tight text-yellow">geebee's<span className="sr-only"> home</span></span>
          </a>
          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
            {links.map(([t, h, cur]) => (
              <a key={t} href={h} aria-current={cur ? 'page' : undefined} className={cn('rounded-full px-3.5 py-2 text-[15px] font-semibold transition hover:bg-white/10', cur && 'bg-white/10 text-yellow')}>
                {t}
              </a>
            ))}
          </nav>
          <ThemeToggle className="ml-auto lg:ml-1" />
          <button type="button" onClick={() => setOpen(true)} className="group relative flex h-11 items-center gap-2 rounded-full bg-yellow pl-4 pr-1.5 font-bold text-plum transition hover:-translate-y-0.5" aria-label={`Your order, ${count} item${count === 1 ? '' : 's'}`}>
            <ShoppingBag className="size-[18px]" />
            <span className="hidden sm:inline">Order</span>
            <span className="grid h-8 min-w-8 place-items-center rounded-full bg-plum px-2 text-[14px] text-yellow tabular-nums">{count}</span>
          </button>
          <button type="button" className="grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden" aria-expanded={menu} aria-controls="mnav" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((m) => !m)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="mnav" aria-label="Mobile" hidden={!menu} className="border-t border-white/10 bg-plum lg:hidden">
          <div className="wrap grid py-3">
            {links.map(([t, h]) => (
              <a key={t} href={h} onClick={() => setMenu(false)} className="poster border-b border-white/10 py-4 text-[30px] last:border-0">
                {t}
              </a>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

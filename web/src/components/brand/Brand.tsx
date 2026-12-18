import { useId, type CSSProperties, type ReactElement } from 'react';
import { cn } from '@/lib/utils';
import { art } from './art';

const DOTS = 56;
// Fixed pseudo-random delays so the server-rendered HTML and the browser agree.
const delay = (i: number, span: number) => ((i * 7919) % 97) / 97 * span;
const SPARK = 'M0,-10 C1.2,-2 2,-1.2 10,0 C2,1.2 1.2,2 0,10 C-1.2,2 -2,1.2 -10,0 C-2,-1.2 -1.2,-2 0,-10 Z';

/**
 * The GeeBee's packaging sticker: a purple disc, yellow wordmark and the "Bless Your Belly" ring.
 * Animated: the ring turns, the stars in it twinkle, the dotted border shimmers, sparkles flash at
 * the edge and a shine sweeps across the wordmark. All of it stops under "reduce motion".
 */
export function Sticker({ size = 160, className, spin = true, decorative = false, tone = 'purple', text = "BLESS YOUR BELLY ✦ EST 2023 ✦ GEEBEE'S ✦ " }: {
  size?: number; className?: string; spin?: boolean; decorative?: boolean; tone?: 'purple' | 'yellow'; text?: string;
}) {
  const id = useId().replace(/:/g, '');
  const [disc, ink, dots, glint] = tone === 'yellow' ? ['#ffd84d', '#2a0838', '#2a0838', '#8a1cf2'] : ['#8a1cf2', '#fff', '#ffd84d', '#ffd84d'];
  const parts = text.split('✦');
  return (
    <div className={cn('gb-sticker relative shrink-0 select-none', className)} style={{ width: size, height: size, '--glint': glint, '--ink': ink } as CSSProperties}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': "GeeBee's sticker: Bless Your Belly, established 2023" })}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <circle cx="100" cy="100" r="98" fill={disc} />
        <circle cx="100" cy="100" r="62" fill="#2a0838" />
        <g fill={dots}>
          {Array.from({ length: DOTS }, (_, i) => {
            const a = (i / DOTS) * Math.PI * 2;
            return <circle key={i} className="gb-dot" cx={(100 + 95.5 * Math.cos(a)).toFixed(2)} cy={(100 + 95.5 * Math.sin(a)).toFixed(2)} r="1.25" style={{ animationDelay: `${delay(i, 3).toFixed(2)}s` }} />;
          })}
        </g>
      </svg>
      <svg viewBox="0 0 200 200" className={cn('absolute inset-0 size-full', spin && 'animate-[spin-slow_22s_linear_infinite] motion-reduce:animate-none')} aria-hidden>
        <defs><path id={id} d="M100,100 m-79,0 a79,79 0 1,1 158,0 a79,79 0 1,1 -158,0" /></defs>
        <text fill={ink} fontFamily="League Spartan, sans-serif" fontWeight="800" fontSize="17">
          <textPath href={`#${id}`} textLength="494" lengthAdjust="spacing">
            {parts.map((t, i) => (
              <tspan key={i}>{t}{i < parts.length - 1 && <tspan className="gb-star" style={{ animationDelay: `${(i * 0.9).toFixed(1)}s` }}>✦</tspan>}</tspan>
            ))}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <clipPath id={`${id}w`}><text x="100" y="108" textAnchor="middle" fontFamily="League Spartan, sans-serif" fontWeight="900" fontSize="27" letterSpacing="-0.5">geebees</text></clipPath>
        </defs>
        <text x="100" y="108" textAnchor="middle" fill="#ffd84d" fontFamily="League Spartan, sans-serif" fontWeight="900" fontSize="27" letterSpacing="-0.5">geebees</text>
        <g clipPath={`url(#${id}w)`}><rect className="gb-shine" x="40" y="70" width="16" height="60" fill="#fff" opacity=".85" /></g>
        {[[166, 30, 0], [24, 150, 1.4], [178, 150, 2.6]].map(([x, y, d]) => (
          <path key={x} className="gb-spark" d={SPARK} transform={`translate(${x} ${y})`} fill="#fff" style={{ animationDelay: `${d}s` }} />
        ))}
      </svg>
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn('font-display font-black lowercase tracking-[-0.03em]', className)}>geebee's</span>;
}

/** Simple graphic food shapes used as decoration. They are drawings, not photos of the food. */
export function Doodle({ kind, className, style }: { kind: 'chilli' | 'plantain' | 'pepper' | 'star' | 'leaf' | 'drop'; className?: string; style?: CSSProperties }) {
  const p: Record<string, ReactElement> = {
    chilli: (
      <g>
        <path d="M30 22c-2-10 6-16 12-14" stroke="#2f6e26" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M30 22c18-6 34 6 34 30 0 28-22 50-50 52 18-14 26-34 20-56-2-10-6-20-4-26z" fill="#e2341d" stroke="#2a0838" strokeWidth="4" strokeLinejoin="round" />
        <path d="M40 36c8 2 12 10 10 20" stroke="#ff8a6e" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    ),
    plantain: (
      <g>
        <ellipse cx="50" cy="50" rx="40" ry="26" fill="#f2a83a" stroke="#2a0838" strokeWidth="4" transform="rotate(-18 50 50)" />
        <ellipse cx="50" cy="48" rx="28" ry="15" fill="#ffd84d" transform="rotate(-18 50 50)" />
        <ellipse cx="44" cy="44" rx="7" ry="3" fill="#c4661c" opacity=".6" transform="rotate(-18 50 50)" />
      </g>
    ),
    pepper: (
      <g>
        <path d="M50 16c0-8 6-12 12-10" stroke="#2f6e26" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M22 44c0-18 14-28 28-28s28 10 28 28c0 26-12 44-28 44S22 70 22 44z" fill="#e2341d" stroke="#2a0838" strokeWidth="4" />
        <path d="M50 18v70" stroke="#2a0838" strokeWidth="3" opacity=".35" />
        <path d="M32 34c2-6 8-10 12-10" stroke="#ff8a6e" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    ),
    star: <path d="M50 4l10 30 32 2-25 19 9 31-26-18-26 18 9-31L8 36l32-2z" fill="#ffd84d" stroke="#2a0838" strokeWidth="4" strokeLinejoin="round" />,
    leaf: <path d="M14 82C14 40 44 14 88 14c0 46-28 72-74 68zM20 76l50-48" fill="#4f9a3c" stroke="#2a0838" strokeWidth="4" strokeLinejoin="round" />,
    drop: <path d="M50 8c18 26 30 42 30 58a30 30 0 0 1-60 0c0-16 12-32 30-58z" fill="#8a1cf2" stroke="#2a0838" strokeWidth="4" />
  };
  return (
    <svg viewBox="0 0 100 100" className={cn('pointer-events-none', className)} style={style} aria-hidden>
      {p[kind]}
    </svg>
  );
}

/** Dish illustration, or the real photo once one is supplied. */
export function DishArt({ a, photo, alt, className, crop }: { a: string; photo?: string | null; alt?: string; className?: string; crop?: [number, number, number, number, number] }) {
  if (photo && crop) {
    // Show just the square [left, top, size] of the photo, scaled to fill the box, so the plate sits in the middle.
    const [x, y, s, w, h] = crop;
    return (
      <div className={cn('relative size-full overflow-hidden', className)}>
        <img src={photo} alt={alt ?? ''} loading="lazy" decoding="async" className="absolute max-w-none"
          style={{ width: `${(w / s) * 100}%`, height: `${(h / s) * 100}%`, left: `${(-x / s) * 100}%`, top: `${(-y / s) * 100}%` }} />
      </div>
    );
  }
  if (photo) return <img src={photo} alt={alt ?? ''} loading="lazy" decoding="async" className={cn('size-full object-cover', className)} />;
  return <div className={cn('[&>svg]:size-full', className)} aria-hidden dangerouslySetInnerHTML={{ __html: art(a) }} />;
}

import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { C, waLink } from '@/lib/content';
import { href, homeHash, type Page } from '@/lib/nav';
import { Button } from '@/components/ui/button';
import { Doodle } from '@/components/brand/Brand';

export function Footer({ page }: { page: Page }) {
  const year = new Date().getFullYear();
  // Real details once the owner sends them; bracketed placeholders in the preview until then.
  const name = C.business.legal_name ?? C.placeholders.legal_name;
  const address = C.business.address ?? C.placeholders.address;
  return (
    <footer id="contact" className="relative overflow-hidden bg-night pt-20 text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="kicker text-yellow">Get in touch</p>
          <h2 className="poster mt-3 text-[clamp(44px,7vw,92px)]">Hungry?<br />Message us.</h2>
          <p className="mt-5 max-w-[46ch] text-white/80">Message any time. We reply within 24 hours.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="wa" size="lg"><a href={waLink()} target="_blank" rel="noopener"><MessageCircle />WhatsApp us</a></Button>
            <Button asChild variant="ghost" size="lg" className="text-white"><a href={`mailto:${C.email}`}><Mail />Email</a></Button>
          </div>
          <p className="mt-6 text-white/80">New dishes and offers first? <a className="font-bold text-yellow underline underline-offset-4" href={C.newsletter} target="_blank" rel="noopener">Join the newsletter</a>.</p>
        </div>
        <dl className="grid content-start gap-x-8 gap-y-5 text-[15px] sm:grid-cols-2">
          {[
            ['WhatsApp', C.phoneShow, waLink()],
            ['Email', C.email, `mailto:${C.email}`],
            ['Instagram', '@geebees__', C.insta],
            ['TikTok', '@geebees__', C.tiktok]
          ].map(([k, v, h]) => (
            <div key={k} className="border-t border-white/15 pt-3">
              <dt className="kicker text-white/60">{k}</dt>
              <dd className="mt-1"><a href={h} className="group inline-flex items-center gap-1 font-semibold hover:text-yellow" {...(h.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>{v}<ArrowUpRight className="size-4 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" /></a></dd>
            </div>
          ))}
          {(C.googleProfile || C.placeholders.google) && (
            <div className="border-t border-white/15 pt-3 sm:col-span-2">
              <dt className="kicker text-white/60">Google reviews</dt>
              <dd className="mt-1 font-semibold">{C.googleProfile ? <a href={C.googleProfile} target="_blank" rel="noopener" className="hover:text-yellow">Read or leave a review</a> : C.placeholders.google}</dd>
            </div>
          )}
          <div className="border-t border-white/15 pt-3 sm:col-span-2">
            <dt className="kicker text-white/60">Delivering</dt>
            <dd className="mt-1 font-semibold">Co. Dublin and Co. Kildare, Saturdays and Sundays</dd>
          </div>
        </dl>
      </div>

      <div className="relative mt-20" aria-hidden>
        <Doodle kind="chilli" className="absolute left-[8%] top-[-30px] size-16 rotate-[-20deg] sm:size-24" />
        <Doodle kind="plantain" className="absolute right-[10%] top-[-10px] size-14 rotate-12 sm:size-20" />
        <p className="poster select-none whitespace-nowrap text-center text-[25vw] lowercase leading-[0.78] tracking-[-0.05em] text-purple">geebee's</p>
      </div>

      <div className="relative bg-purple">
        <div className="wrap flex flex-col gap-3 py-6 text-[14px] text-white sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} GeeBee's · Home-cooked Nigerian food · Dublin and Kildare</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            <a href={homeHash(page, 'allergens')} className="hover:text-yellow">Allergens</a>
            <a href={href('kildare')} className="hover:text-yellow">Kildare</a>
            <a href={href('terms')} className="hover:text-yellow">Terms</a>
            <a href={href('privacy')} className="hover:text-yellow">Privacy</a>
            <a href={href('cookies')} className="hover:text-yellow">Cookies</a>
          </nav>
        </div>
        {(name || address) && <p className="wrap pb-5 text-[13px] text-white/85">{[name, address].filter(Boolean).join(' · ')}</p>}
      </div>
    </footer>
  );
}

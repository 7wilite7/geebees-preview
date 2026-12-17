import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/utils';

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger animations stay in step. Off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.05, anchors: { offset: -84 } });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}

export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const l = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (l) l.scrollTo(el, { offset: -84 });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

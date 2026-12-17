# GeeBee's v2 (React redesign)

This folder holds the redesigned site. It builds into `../v2/`, so the current preview keeps working at the main address and the new design is at `/v2/` beside it.

## Content comes from build.py

Menu, prices, delivery bands, areas, reviews, policies and the owner checklist are still edited in `../build.py`. Running it writes `src/content.json`, which v2 reads. Nothing about the business is typed into the React code.

```
cd web
npm install
npm run content     # runs ../build.py, refreshes src/content.json
npm run build       # client build, server build, then prerenders every page into ../v2
npm run dev         # local dev server
npm run typecheck
```

`npm run build` prerenders every page to plain HTML with its own title, description, canonical and social tags, so the pages load and read without JavaScript. React then takes over for the basket, Tee-Time Box builder and forms.

## Stack

- Vite, React 19, TypeScript, Tailwind CSS v4
- GSAP with ScrollTrigger, and Lenis for smooth scrolling (both switch off under "reduce motion")
- Radix primitives in the shadcn/ui pattern (`src/components/ui`): the order sheet, FAQ accordion, buttons and fields
- React Bits components in `src/components/bits`: SplitText, ClickSpark, Magnet, AnimatedContent and ScrollReveal. Licence: MIT + Commons Clause (see the LICENSE there). Using them in this site is allowed; selling them on as components is not.
- League Spartan for display type, Figtree for body text, both self-hosted through Fontsource

## Photos

Put owner photos in `../photos/` named as in `../PHOTOS.md` (for example `jollof.jpg`). `build.py` makes a compressed `.webp` of each one, and the site swaps the illustration for the photo automatically.

## Analytics

Off. To turn on GoatCounter (cookieless, so no consent banner is needed), set `ANALYTICS = {"goatcounter": "your-code"}` in `build.py` and rebuild.

## Forms and spam

There is no server and no form endpoint. The order and catering forms build a message that the customer sends themselves on WhatsApp or by email, so there's nothing for a bot to submit to. If a real form endpoint is added later, it will need spam protection (a honeypot field plus a service such as Cloudflare Turnstile).

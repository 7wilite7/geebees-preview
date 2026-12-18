# GeeBee's site: launch checklist

The site's content lives in `build.py`. Edit the data at the top of that file (menu, prices, areas, closed dates, owner information), then run `python3 build.py`. It writes `web/src/content.json` and builds the React site in `web/` into the repo root (run `npm install` in `web/` once first).

Every build prints what is still outstanding. With `PREVIEW = False` the build stops and writes nothing until the list is empty, so a launch version can't go out with allergens, policies or the kitchen location missing.

## Confirmed from Instagram (@geebees__, checked 17 Dec 2026)
The Policy, Menu and Reviews highlights and the posts grid confirm, and the site now matches:
- Every menu price, including wings at 3 for €5 / 5 for €8 and Coke at €2.20.
- Delivery bands and fees, and that fees "are non negotiable".
- Catering terms: 14 days' notice, "may carry a 25% late charge", 50% deposit, balance 48 hours before delivery, enquiries by email or WhatsApp.
- Ordering by Instagram DM or the website. Saturday and Sunday collection and delivery, subject to availability. Cash, card and Revolut.
- Refunds: "We currently don't offer refunds but feel free to get in touch with us if there's ever any problems with a purchase."
- Allergens: the same 14-item list plus "give us a heads-up" note. No per-dish allergen information exists anywhere yet.
- "Everyone's favourite Tee Time Box" (Instagram caption), which backs the "Popular" tag.
- Events: Winner Stays On at Airlie Park (customer DM, Sep 2025) and Maynooth University campus (post, Sep 2025). Both are on the catering page, marked for the owner to confirm.

## Found on the current www.geebees.me (checked 17 Dec 2026)
- **Terms of Service, Privacy Policy and Cookie Policy** (last updated 7 Nov 2024). Now carried over word for word as terms.html, privacy.html and cookies.html, with a preview note.
- **Re-turn deposit:** "all drinks carry an additional 15c charge". Not used, because the Instagram menu prices drinks without it (see below).
- **Newsletter:** a Mailchimp sign-up (eepurl.com/i3Ja6A). Now linked from the contact section.
- **support@geebees.me** is the contact address in the policies.
- **Address:** "Dublin, Ireland" only.

### Where the two sources disagree
Rule agreed on 17 Dec 2026: **Instagram overrules anything that contradicts it.** So the site uses:
| Item | Instagram (used) | Old geebees.me (dropped) |
|---|---|---|
| Jollof Rice, Fried Rice | €12 | €10 |
| Plantain | €4 | €5 |
| Drinks | Coke €2.20, Diet Coke / Sprite / Fanta €2, Water €1.50 | €2.35 / €2.15 / €1.65 including a 15c deposit |
| Lemon-lime drink | Sprite | Sprite Zero |
| Refunds | "We currently don't offer refunds" | Terms section 5: refund if cancelled before dispatch |

Two of these still need the owner's attention:
- **Re-turn deposit.** Re-turn's rules require the deposit on eligible cans and bottles, so the Instagram drink prices may need updating, not the website. `DRS_DEPOSIT` in build.py switches it back on.
- **Terms section 5** still says refunds are possible before dispatch. It has to be updated to match the Instagram policy (flagged on the Terms page).

### Problems on the current geebees.me (worth fixing even before the new site launches)
- The contact page shows a template "Hotline +44123456789" that isn't GeeBee's number.
- It lists ordering hours (weekdays 08:00–13:00, weekends 09:00–13:00) that contradict the weekend-only cooking and Wednesday cut-off.
- The menu has leftover template links ("Menu Style One/Two/Three", Login, Create Account).

### What the carried-over policies get wrong for the new site
- **Cookies:** the policy describes performance, functional and analytics cookies. The new site sets no cookies and runs no analytics. It only keeps the basket in the visitor's browser.
- **Privacy:** it mentions accounts and automatically collected data such as IP addresses, which the new site doesn't have. It also lacks things GDPR expects a privacy notice to include: who the data controller is (name and address), the legal basis for using data, how long it's kept, people's rights (access, deletion and so on), and the right to complain to the Data Protection Commission. Orders now go through WhatsApp and email, which the policy doesn't mention.
- **Terms:** they say orders are "placed on this website". Orders are now sent by WhatsApp or email and confirmed by GeeBee's. The refund section conflicts with Instagram, which wins. Catering deposits, late charges and cancellations aren't covered.
These need the owner (ideally with an adviser) to update them. I haven't rewritten legal text.

Not found in either source: kitchen location, per-dish allergens, platter serving sizes, cancellation terms for catering deposits, a full business address.

## Owner must supply

Owner's answers of 18 Dec 2026 (branch `owner-answers`, handoff/OWNER-ANSWERS.md) are applied: kitchen in Celbridge, fixed fees up to 20 km and agreed above, 72 hours' notice, replies within 24 hours, €10 rice with a €2 chicken or beef add-on, the meat add-on on stews except Ayamase, no refunds, portions set per event (€50 minimum), the owner's Terms, Privacy and Cookie text word for word, and five dish photos. Ticked items below are done.

### Legal and food safety
- [ ] **Allergens for every dish**, from the 14 major allergens, as `DISH_ALLERGENS` in build.py. The Tee-Time Box entry should cover every main and side it can contain. Platters too. Irish law requires this information for food sold at a distance.
- [x] **Refund wording.** Instagram says "we currently don't offer refunds". Irish consumer law doesn't let a business take away a customer's statutory rights (for example, if food is faulty or not as described), so the final wording is worth checking with the CCPC guidance or an adviser. The site uses a softer version for now.
- [x] **Update the carried-over Terms, Privacy and Cookies** (in `policies/`) for the points above, then set `POLICIES_REVIEWED = True`.
- [ ] **Business name and a geographic address** for the footer → `BUSINESS`.
- [x] **Catering cancellation and refund terms** → `CATERING_CANCELLATION`.
- [x] **The exact 25% late-booking rule** (applies to bookings made less than 14 days ahead, on the whole bill): does it apply to every booking inside 14 days, or only some? On the food total or the whole bill? → `LATE_CHARGE_RULE`.

### Menu
- [x] Check every drafted dish description, and the "Signature", "Hot" and "Spicy" tags.
- [x] Platter sizes: prices say "from €50/€60" and a 2024 post teased "XL platters". What sizes exist, and what does each cost?
- [ ] Wings: are they always served with the tomato, onion and cucumber shown in the photos? If so, the description can say so.
- [x] Is the Mcino water partnership (Jan 2024) still running? No (owner, 18 Dec 2026).
- [x] Platter serving estimates (e.g. "Serves 10–12") → `SERVES`.
- [x] Bestsellers: the "Start here" picks (Jollof, Ayamase, Gizzard Dodo) are based on what the site already says. Swap them for real top sellers if the order numbers say otherwise → `START_HERE`.
- [x] Holiday and closed dates → `CLOSED`.

### Delivery
- [x] **Kitchen location** (area or Eircode routing key) → set `KITCHEN` to its coordinates and `KITCHEN_CONFIRMED = True`. Until then, every fee is an estimate from Dublin city centre, and the site says so.
- [x] Review the bands once the real origin is in. From city centre, every Kildare town lands in the top "from €15" band, so the Kildare page shows the same open-ended fee for the whole county.
- [x] Minimum order: for catering, the platter's listed price (€50, or €60 for Gizzard Dodo). No minimum is set for weekend orders.
- [x] Distances are straight-line × 1.3, a rough guide to road distance. Confirm you're happy to quote from that, or give fixed fees per area.

### Photos
- [ ] See PHOTOS.md for the full shot list (19 shots).

## Going live on geebees.me
1. Clear everything above, then in build.py set `BASE = "https://www.geebees.me"` and `PREVIEW = False` and run `python3 build.py`. That removes the preview banner and notes, removes noindex, opens robots.txt, and points the canonical address, sitemap and share image at geebees.me.
2. Point the domain at the host (GitHub Pages custom domain, or upload these files to the current host).
3. Check every page loads over https://www.geebees.me and the WhatsApp links open.
4. Send a test order and a test catering enquiry to the business WhatsApp and email.
5. Submit sitemap.xml in Google Search Console.
6. Create or claim the Google Business Profile. Add the website link and a review link.
7. Run PageSpeed Insights on the home page. Aim for 90+ on mobile.

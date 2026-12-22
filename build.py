#!/usr/bin/env python3
"""Builds the GeeBee's site. Edit the data below, then run: python3 build.py (it writes web/src/content.json and builds the pages)
Before launch: set BASE to the live address and PREVIEW to False (see LAUNCH.md)."""
import json, os, subprocess

BASE = "https://7wilite7.github.io/geebees-preview"   # launch: "https://www.geebees.me"
PREVIEW = True                                       # launch: False

PHONE_INTL = "353899749444"
PHONE_SHOW = "+353 89 974 9444"
EMAIL = "info@geebees.me"
INSTA = "https://www.instagram.com/geebees__/"
TIKTOK = "https://www.tiktok.com/@geebees__"
KITCHEN = [53.3400, -6.5390]   # Celbridge, Co. Kildare (owner, 18 Dec 2026). Area only: never publish the address.
CLOSED = ["2026-12-25", "2026-12-26", "2027-01-01"]  # owner: closed these days; other dates at the caterer's discretion
# [up to km, fee]. Over 20 km there is no fixed fee (None): the price is agreed with the customer.
BANDS = [[1, 2], [3, 3], [5, 4], [10, 5], [15, 8], [20, 10], [1e9, None]]
def _blabel(i):
    if i == 0: return f"Up to {BANDS[0][0]:g} km"
    if BANDS[i][0] > 1e8: return f"Over {BANDS[i-1][0]:g} km"
    return f"Over {BANDS[i-1][0]:g}, up to {BANDS[i][0]:g} km"
BAND_LABELS = [_blabel(i) for i in range(len(BANDS))]
AREAS = [["Dublin 1 / city centre", 53.352, -6.26, "D"], ["Dublin 2", 53.338, -6.255, "D"], ["Phibsborough (D7)", 53.36, -6.273, "D"],
         ["Drumcondra (D9)", 53.37, -6.255, "D"], ["Ballsbridge (D4)", 53.329, -6.231, "D"], ["Rathmines (D6)", 53.322, -6.265, "D"],
         ["Clontarf (D3)", 53.365, -6.205, "D"], ["Crumlin (D12)", 53.323, -6.31, "D"], ["Finglas (D11)", 53.39, -6.3, "D"],
         ["Coolock (D17)", 53.392, -6.2, "D"], ["Sandyford (D18)", 53.277, -6.215, "D"], ["Clondalkin (D22)", 53.32, -6.395, "D"],
         ["Tallaght (D24)", 53.288, -6.373, "D"], ["Blanchardstown (D15)", 53.388, -6.377, "D"], ["Dún Laoghaire", 53.294, -6.135, "D"],
         ["Lucan", 53.357, -6.449, "D"], ["Swords", 53.46, -6.218, "D"], ["Balbriggan", 53.612, -6.182, "D"],
         ["Leixlip", 53.366, -6.496, "K"], ["Celbridge", 53.34, -6.539, "K"], ["Maynooth", 53.381, -6.592, "K"],
         ["Kilcock", 53.4, -6.67, "K"], ["Clane", 53.291, -6.686, "K"], ["Naas", 53.216, -6.666, "K"], ["Sallins", 53.247, -6.665, "K"],
         ["Newbridge", 53.181, -6.797, "K"], ["Kildare town", 53.157, -6.911, "K"], ["Athy", 52.991, -6.987, "K"]]

MENU = [
 {"c": "Tee-Time Box", "s": "box", "d": "Our combo, named after the chef's little sister. Build your own.", "items": [
  {"id": "box", "n": "Tee-Time Box", "p": 20, "a": "box", "d": "One main and two sides in one box.", "box": True}]},
 {"c": "Rice", "s": "rice", "items": [
  {"id": "jollof", "n": "Jollof Rice", "p": 10, "a": "jollof", "d": "Long-grain rice slow-cooked in a smoky tomato and pepper base. Add chicken or beef for €2.", "var": [["On its own", 10], ["With chicken", 12], ["With beef", 12]], "tags": ["Most popular"]},
  {"id": "fried", "n": "Fried Rice", "p": 10, "a": "fried", "d": "Nigerian-style fried rice with mixed vegetables. Add chicken or beef for €2.", "var": [["On its own", 10], ["With chicken", 12], ["With beef", 12]]},
  {"id": "white", "n": "White Rice", "p": 3, "a": "white", "d": "Plain long-grain rice. Add it to any stew."}]},
 {"c": "Stews", "s": "stews", "d": "Stews come without meat: add chicken or beef for €2 (Ayamase already has meat and egg). Add White Rice (€3) if you want something to go with your stew.", "items": [
  {"id": "egusi", "n": "Egusi", "p": 12, "a": "egusi", "d": "Ground melon seed soup with leafy greens.", "var": [["On its own", 12], ["With chicken", 14], ["With beef", 14]]},
  {"id": "efo", "n": "Efo Riro", "p": 12, "a": "efo", "d": "Rich Yoruba spinach stew cooked down with peppers.", "var": [["On its own", 12], ["With chicken", 14], ["With beef", 14]]},
  {"id": "ayamase", "n": "Ayamase", "p": 12, "a": "ayamase", "d": "Green pepper \"designer stew\" with meat and boiled egg. A party favourite."},
  {"id": "stew", "n": "Red Stew", "p": 10, "a": "stew", "d": "Classic Nigerian tomato and pepper stew.", "var": [["On its own", 10], ["With chicken", 12], ["With beef", 12]]}]},
 {"c": "Sides", "s": "sides", "items": [
  {"id": "wings", "n": "Hot Honey Suya Chicken Wings", "p": 5, "a": "wings", "d": "Suya-spiced wings finished with hot honey.", "var": [["3 wings", 5], ["5 wings", 8]]},
  {"id": "gizdodo", "n": "Gizzard Dodo", "p": 6, "a": "gizdodo", "d": "Peppered gizzard tossed with sweet fried plantain. The chef's own favourite.", "tags": ["Most popular"]},
  {"id": "plantain", "n": "Plantain", "p": 4, "a": "plantain", "d": "Sweet fried plantain (dodo)."},
  {"id": "corn", "n": "Corn", "p": 5, "a": "corn", "d": "Corn on the cob."},
  {"id": "slaw", "n": "Coleslaw", "p": 5, "a": "slaw", "d": "Creamy homemade coleslaw."},
  {"id": "meat", "n": "Chicken or Beef", "p": 3, "a": "meat", "d": "An extra portion of protein.", "var": [["Chicken", 3], ["Beef", 3]]}]},
 {"c": "Drinks", "s": "drinks", "items": [
  {"id": "coke", "n": "Coke", "p": 2.2, "a": "coke"}, {"id": "diet", "n": "Diet Coke", "p": 2, "a": "diet"},
  {"id": "sprite", "n": "Sprite", "p": 2, "a": "sprite"}, {"id": "fanta", "n": "Fanta", "p": 2, "a": "fanta"}, {"id": "water", "n": "Water", "p": 1.5, "a": "water"}]},
 {"c": "Party platters", "s": "platters", "d": "For events and big orders, booked through catering with 14 days' notice.", "items": [
  {"id": "pj", "n": "Jollof Rice Platter", "p": 50, "from": True, "a": "platter", "d": "A full tray of jollof for your event."},
  {"id": "pf", "n": "Fried Rice Platter", "p": 50, "from": True, "a": "platterf", "d": "A full tray of fried rice."},
  {"id": "pg", "n": "Gizzard Dodo Platter", "p": 60, "from": True, "a": "gizdodo", "d": "Peppered gizzard and sweet plantain by the tray."}]}]
BOX = {"main": ["Jollof Rice", "Fried Rice"], "s1": ["Chicken", "Beef", "Gizzard Dodo"], "s2": ["Coleslaw", "Plantain", "Corn"]}

# ---------- owner-confirmed information ----------
# None means "not confirmed yet". The site says so wherever it matters, and the
# build refuses to make a launch version (PREVIEW = False) until each is filled in.
KITCHEN_CONFIRMED = True    # Celbridge confirmed by the owner, 18 Dec 2026

# Allergens per dish: a list of names from ALLERGENS, [] for "none of the 14", None for "not confirmed".
DISH_ALLERGENS = {it["id"]: None for m in MENU for it in m["items"] if m["s"] != "drinks"}

# Platter portions. The owner sets portions and price for each event (18 Dec 2026), so there is no fixed serving size.
SERVES = {k: "Portions set for your event" for k in ("pj", "pf", "pg")}

# Catering terms the owner still has to confirm (shown as "to be confirmed" in the preview).
CATERING_CANCELLATION = "We don't offer refunds, and bookings can't be cancelled once confirmed. If something is wrong with the food, contact us."
LATE_CHARGE_RULE = "Bookings made less than 14 days before your event carry a 25% late charge on the whole bill."   # owner, 18 Dec 2026

# Policy pages: a URL or page path for each, once the owner supplies the text.
POLICIES = {"Terms": "terms.html", "Privacy": "privacy.html", "Cookies": "cookies.html"}
# policies/legal.json holds the Terms, Privacy and Cookie text. It started as the owner's text (handoff, 18 Dec 2026) and was
# corrected the same day to match how this site works and to add what GDPR and consumer law expect. The owner should sign it off.
POLICIES_REVIEWED = True
NEWSLETTER = "https://eepurl.com/i3Ja6A"   # Mailchimp sign-up linked from the current geebees.me
# Re-turn deposit per drink. The old geebees.me charged 15c, but the Instagram menu (which takes
# precedence over the old website) lists drinks without it, so it's off. Set to 0.15 to show it again.
DRS_DEPOSIT = 0
# Visitor stats: the owner declined (18 Dec 2026), so this stays off. (GoatCounter would need no cookie banner.)
ANALYTICS = {"goatcounter": None}

# Business details for the footer and structured data.
BUSINESS = {"legal_name": None, "address": None}   # trading name/company and a geographic address

# ---------- placeholders (22 Dec 2026) ----------
# Stand-ins shown in the preview until the owner sends the real thing. Never put guesses here: they stay in [brackets]
# so nobody mistakes them for facts. Everything below still counts as missing, so a launch build is refused.
# To replace one: fill in the real value above (BUSINESS, DISH_ALLERGENS, GOOGLE_PROFILE) and the placeholder disappears.
PLACEHOLDERS = {"legal_name": "[Business name to be added]", "address": "[Business address to be added]",
                "allergens": "[Allergens to be added]", "google": "[Google reviews link to be added]"}
GOOGLE_PROFILE = None   # link to the owner's Google Business Profile (optional: doesn't block launch)
# Photos taken from GeeBee's own Instagram as stand-ins. Remove an id once the owner sends or approves the photo.
PLACEHOLDER_PHOTOS = ["gizdodo", "slaw", "plantain", "pj", "pg"]

# "Where to start" picks. Jollof and Gizzard Dodo are the owner's most popular dishes (18 Dec 2026).
START_HERE = [("jollof", "Our most popular dish"),
              ("ayamase", "“Everyone loved the ayamase” · customer, Jul 2025"),
              ("gizdodo", "Most popular, and Chef Mayokun's own favourite")]

# Square crops for the round menu thumbnails, as [left, top, size] in pixels of the photo, for photos where the
# plate isn't in the middle. Photos not listed are cropped from the centre.
PHOTO_CROPS = {"jollof": [47, 55, 490], "fried": [18, 100, 500]}
def photo_crop(key, box):
    """The crop plus the photo's own width and height, which the site needs to scale it."""
    from PIL import Image
    return box + list(Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), photo(key))).size)

# Real photographs. Drop files into photos/ named after the dish id (e.g. photos/jollof.jpg)
# or photos/hero.jpg, photos/chef.jpg, photos/chef-cooking.jpg. See PHOTOS.md.
def optimise_photos(max_side=1600, quality=80):
    """Make a compressed .webp next to any photo that doesn't have one. photo() then prefers the .webp."""
    folder = os.path.join(os.path.dirname(os.path.abspath(__file__)), "photos")
    if not os.path.isdir(folder):
        return
    try:
        from PIL import Image, ImageOps
    except ImportError:
        print("Pillow not installed: photos are used as they are, uncompressed.")
        return
    for f in sorted(os.listdir(folder)):
        stem, ext = os.path.splitext(f)
        out = os.path.join(folder, stem + ".webp")
        if ext.lower() not in (".jpg", ".jpeg", ".png") or os.path.exists(out):
            continue
        im = ImageOps.exif_transpose(Image.open(os.path.join(folder, f)))
        im.thumbnail((max_side, max_side))
        im.convert("RGB").save(out, "WEBP", quality=quality, method=6)
        print(f"Compressed photos/{f} -> photos/{stem}.webp")

optimise_photos()

def photo(name):
    for ext in ("webp", "jpg", "jpeg", "png"):
        if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), "photos", f"{name}.{ext}")):
            return f"photos/{name}.{ext}"
    return None

REVIEWS = [["One of the best gizdodo I've ever had.", "Dec 2023", 1],
 ["The food was fantastic, bursting with delicious flavours in every bite. The communication during the meal was smooth too. You really went above and beyond.", "Dec 2023", 0],
 ["Food was absolutely amazing, so fresh, nothing to fault at all! I will definitely be ordering again.", "Dec 2023", 0],
 ["Everyone loved the ayamase. The food was 10/10, no lie.", "Jul 2025", 1],
 ["I'm even sad I'm about to finish the soup.", "Nov 2024", 0],
 ["Was even supposed to post it, but once I started eating I couldn't stop.", "Dec 2023", 0],
 ["I don't usually say this about a lot of food businesses, but everyone needs to try this one!", "Jan 2026", 1],
 ["Food was making sense. I'll definitely be ordering again.", "Dec 2023", 0],
 ["Honestly thank you for the food!! Everyone really enjoyed it, hoping to order more in the future.", "Dec 2023", 0],
 ["I seen your catering at the event Winner Stays On in Airlie Park and wanted to say I absolutely loved it!", "Sep 2025", 1],
 ["The food was amazing wowwww omg!!! You'll deffo be getting orders from me again.", "Mar 2025", 0]]
# Reviews above are taken word for word (lightly trimmed) from the Reviews highlight on @geebees__.

ALLERGENS = ["Celery", "Cereals containing gluten", "Crustaceans", "Eggs", "Fish", "Lupin", "Milk", "Molluscs", "Mustard",
             "Peanuts", "Sesame", "Soybeans", "Sulphur dioxide and sulphites", "Tree nuts"]


HERE = os.path.dirname(os.path.abspath(__file__))

ITEMS = {it["id"]: dict(it, cat=m["s"]) for m in MENU for it in m["items"]}
PLATTERS = next(m for m in MENU if m["s"] == "platters")["items"]

# ---------- launch readiness ----------
missing = []
if not KITCHEN_CONFIRMED: missing.append("Kitchen location (KITCHEN, then KITCHEN_CONFIRMED = True)")
missing += [f"Allergens: {ITEMS[i]['n']}" for i, a in DISH_ALLERGENS.items() if a is None]
missing += [f"Serving size: {ITEMS[i]['n']}" for i, v in SERVES.items() if not v]
missing += [f"Policy page: {k}" for k, v in POLICIES.items() if not v]
if not POLICIES_REVIEWED: missing.append("Policies updated to match this site (POLICIES_REVIEWED = True)")
if not CATERING_CANCELLATION: missing.append("Catering cancellation and refund terms")
if not LATE_CHARGE_RULE: missing.append("Exact rule for the 25% late-booking charge")
missing += [f"Business detail: {k}" for k, v in BUSINESS.items() if not v]
no_photo = [it["n"] for it in ITEMS.values() if it["cat"] != "drinks" and not photo(it["id"])] + [n for n in ("hero", "chef") if not photo(n)]
if no_photo: missing.append(f"Photos missing ({len(no_photo)}): " + ", ".join(no_photo))
if PLACEHOLDER_PHOTOS: missing.append(f"Placeholder photos to approve or replace ({len(PLACEHOLDER_PHOTOS)}): " + ", ".join(ITEMS[i]["n"] for i in PLACEHOLDER_PHOTOS))
if missing:
    print(f"\nNot ready to launch. {len(missing)} item(s) outstanding:\n  - " + "\n  - ".join(missing))
    if not PREVIEW:
        raise SystemExit("\nPREVIEW is False but owner information is missing. Nothing was written. Fill it in above first.")

# ---------- catering copy ----------
late_txt = LATE_CHARGE_RULE or "Bookings made inside 14 days may carry a 25% late charge. We'll tell you in your quote."
FAQ = [("How much notice do you need?", "At least 14 days. We can sometimes take later bookings. " + late_txt),
       ("How do I book?", "Send an enquiry with your date, guest numbers and area. We reply within 24 hours with a quote. A 50% deposit confirms the booking and the balance is due 48 hours before delivery."),
       ("What if I need to cancel?", CATERING_CANCELLATION or "Our cancellation and refund terms are being finalised. Ask us before paying your deposit and we'll explain them."),
       ("How many people does a platter feed?", "We set portions and price for each event. The minimum order is the platter's listed price: €50 for Jollof or Fried Rice, €60 for Gizzard Dodo. Tell us your guest numbers and what else you're serving, and we'll recommend how many trays you need in your quote."),
       ("What kind of events do you cater?", "All kinds, from birthdays and family gatherings to bridal showers. Tell us about yours in the enquiry."),
       ("Do you deliver to Kildare?", "Yes, across Co. Dublin and Co. Kildare. Delivery for catering is charged by distance and included in your quote."),
       ("Can you cater for allergies?", "Tell us about every allergy in your enquiry and we'll confirm what's safe before you book."),
       ("Can I order more than one dish?", "Yes. Tick every platter you're interested in and add anything else from the menu in your enquiry, and we'll put together one quote.")]

EVENTS = [("Winner Stays On, Airlie Park", "Catering for the tournament, 2025"),
          ("Maynooth University campus", "Jollof rice and suya wings on campus, Sept 2025"),
          ("Birthdays and family parties", "Jollof, gizzard dodo and corn trays for parties at home")]

EVENT_TYPES = ["Birthday", "Bridal shower", "Wedding or engagement", "Naming ceremony or christening", "Family gathering", "Work event", "Church or community event", "Other"]

# ---------- content for the site (web/) ----------
# The React site in web/ reads everything from this JSON, so build.py stays the one place to edit.
# The owner's legal text, word for word: [heading, page title, description, body]. In the body, "# " and "## "
# start headings, "- " starts a list item and **bold** marks a label. The site renders these as they are.
LEGAL = json.load(open(os.path.join(HERE, "policies", "legal.json")))
SITE = {
    "base": BASE, "preview": PREVIEW, "phone": PHONE_INTL, "phoneShow": PHONE_SHOW, "email": EMAIL, "insta": INSTA, "tiktok": TIKTOK,
    "newsletter": NEWSLETTER, "kitchen": KITCHEN, "kitchenConfirmed": KITCHEN_CONFIRMED, "closed": CLOSED, "bands": BANDS,
    "bandLabels": BAND_LABELS, "areas": AREAS, "deposit": DRS_DEPOSIT, "menu": MENU, "box": BOX, "reviews": REVIEWS,
    "allergens": ALLERGENS, "dishAllergens": DISH_ALLERGENS, "serves": SERVES, "startHere": START_HERE, "events": EVENTS,
    "eventTypes": EVENT_TYPES, "faq": FAQ, "lateText": late_txt, "cancellation": CATERING_CANCELLATION,
    "lateRule": LATE_CHARGE_RULE, "business": BUSINESS, "policiesReviewed": POLICIES_REVIEWED,
    "policies": {k: {"title": v[0], "pageTitle": v[1], "desc": v[2], "body": v[3]} for k, v in LEGAL.items()},
    "photos": {k: photo(k) for k in list(ITEMS) + ["hero", "chef", "chef-cooking", "catering"] if photo(k)},
    "photoCrops": {k: photo_crop(k, v) for k, v in PHOTO_CROPS.items() if photo(k)},
    "analytics": ANALYTICS, "missing": missing,
    "placeholders": PLACEHOLDERS if PREVIEW else {}, "placeholderPhotos": PLACEHOLDER_PHOTOS, "googleProfile": GOOGLE_PROFILE,
}
os.makedirs(os.path.join(HERE, "web", "src"), exist_ok=True)
with open(os.path.join(HERE, "web", "src", "content.json"), "w") as fh:
    json.dump(SITE, fh, ensure_ascii=False, indent=1)

# ---------- build the site ----------
# The site itself is the React app in web/. It reads content.json and prerenders every page into this folder.
web = os.path.join(HERE, "web")
if os.path.isdir(os.path.join(web, "node_modules")):
    subprocess.run(["npm", "run", "build"], cwd=web, check=True)
else:
    print("\nContent written to web/src/content.json. To build the pages: cd web && npm install && npm run build")

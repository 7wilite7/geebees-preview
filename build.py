#!/usr/bin/env python3
"""Builds the GeeBee's site. Edit the data below, then run: python3 build.py
Before launch: set BASE to the live address and PREVIEW to False (see LAUNCH.md)."""
import json, math, html, os, hashlib

BASE = "https://7wilite7.github.io/geebees-preview"   # launch: "https://www.geebees.me"
PREVIEW = True                                       # launch: False

PHONE_INTL = "353899749444"
PHONE_SHOW = "+353 89 974 9444"
EMAIL = "info@geebees.me"
INSTA = "https://www.instagram.com/geebees__/"
TIKTOK = "https://www.tiktok.com/@geebees__"
KITCHEN = [53.3473, -6.2591]   # placeholder: Dublin city centre until the kitchen area is confirmed
CLOSED = ["2026-12-25", "2026-12-26", "2027-01-01"]  # placeholder holiday dates
BANDS = [[1, 2], [3, 3], [5, 4], [10, 5], [15, 8], [20, 10], [1e9, 15]]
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
 {"c": "Tee-Time Box", "s": "box", "d": "Our popular combo, named after the chef's little sister. Build your own.", "items": [
  {"id": "box", "n": "Tee-Time Box", "p": 20, "a": "box", "d": "One main and two sides in one box.", "box": True, "tags": ["Popular"]}]},
 {"c": "Rice", "s": "rice", "items": [
  {"id": "jollof", "n": "Jollof Rice", "p": 12, "a": "jollof", "d": "Long-grain rice slow-cooked in a smoky tomato and pepper base.", "tags": ["Signature"]},
  {"id": "fried", "n": "Fried Rice", "p": 12, "a": "fried", "d": "Nigerian-style fried rice with mixed vegetables."},
  {"id": "white", "n": "White Rice", "p": 3, "a": "white", "d": "Plain long-grain rice. Add it to any stew."}]},
 {"c": "Stews", "s": "stews", "d": "Add White Rice (€3) if you want something to go with your stew.", "items": [
  {"id": "egusi", "n": "Egusi", "p": 12, "a": "egusi", "d": "Ground melon seed soup with leafy greens."},
  {"id": "efo", "n": "Efo Riro", "p": 12, "a": "efo", "d": "Rich Yoruba spinach stew cooked down with peppers."},
  {"id": "ayamase", "n": "Ayamase", "p": 12, "a": "ayamase", "d": "Green pepper \"designer stew\". A party favourite.", "tags": ["Hot"]},
  {"id": "stew", "n": "Red Stew", "p": 10, "a": "stew", "d": "Classic Nigerian tomato and pepper stew."}]},
 {"c": "Sides", "s": "sides", "items": [
  {"id": "wings", "n": "Hot Honey Suya Chicken Wings", "p": 5, "a": "wings", "d": "Suya-spiced wings finished with hot honey.", "var": [["3 wings", 5], ["5 wings", 8]], "tags": ["Spicy"]},
  {"id": "gizdodo", "n": "Gizzard Dodo", "p": 6, "a": "gizdodo", "d": "Peppered gizzard tossed with sweet fried plantain. The chef's own favourite.", "tags": ["Chef's pick"]},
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
KITCHEN_CONFIRMED = False   # True once KITCHEN holds the real kitchen (or Eircode routing area) coordinates

# Allergens per dish: a list of names from ALLERGENS, [] for "none of the 14", None for "not confirmed".
DISH_ALLERGENS = {it["id"]: None for m in MENU for it in m["items"] if m["s"] != "drinks"}

# Platter serving estimates, e.g. "Serves 10–12". None until the chef confirms.
SERVES = {"pj": None, "pf": None, "pg": None}

# Catering terms the owner still has to confirm (shown as "to be confirmed" in the preview).
CATERING_CANCELLATION = None   # e.g. "Deposits are refundable up to ... days before your event."
LATE_CHARGE_RULE = None        # e.g. "Bookings made inside 14 days carry a 25% charge on the food total."

# Policy pages: a URL or page path for each, once the owner supplies the text.
POLICIES = {"Terms": "terms.html", "Privacy": "privacy.html", "Cookies": "cookies.html"}
# The three texts in policies/ are carried over word for word from www.geebees.me (last updated 7 Nov 2024).
# They don't fully match how this site works yet (see LAUNCH.md). Set True once the owner has updated them.
POLICIES_REVIEWED = False
NEWSLETTER = "https://eepurl.com/i3Ja6A"   # Mailchimp sign-up linked from the current geebees.me
# Re-turn deposit per drink. The old geebees.me charged 15c, but the Instagram menu (which takes
# precedence over the old website) lists drinks without it, so it's off. Set to 0.15 to show it again.
DRS_DEPOSIT = 0
# Cookie-free visitor stats for the v2 site. GoatCounter is free and sets no cookies, so no consent banner is
# needed. Create an account at goatcounter.com and put the site code here, e.g. "geebees".
ANALYTICS = {"goatcounter": None}

# Business details for the footer and structured data.
BUSINESS = {"legal_name": None, "address": None}   # trading name/company and a geographic address

# "Where to start" picks. Each reason comes from something already on the site.
# Swap these for real bestsellers once the owner has the order numbers.
START_HERE = [("jollof", "Our signature dish"),
              ("ayamase", "“Everyone loved the ayamase” · customer, Jul 2025"),
              ("gizdodo", "Chef Mayokun's own favourite")]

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

e = lambda s: html.escape(str(s), quote=True)
HERE = os.path.dirname(os.path.abspath(__file__))
ver = lambda f: hashlib.md5(open(os.path.join(HERE, f), "rb").read()).hexdigest()[:8]
eur = lambda n: "€" + (str(int(n)) if float(n).is_integer() else f"{n:.2f}")

def km(a, b):
    r = math.pi / 180
    h = math.sin((b[0] - a[0]) * r / 2) ** 2 + math.cos(a[0] * r) * math.cos(b[0] * r) * math.sin((b[1] - a[1]) * r / 2) ** 2
    # Straight-line distance x 1.3 as a rough road-distance estimate, rounded UP to 0.1 km so the
    # distance we show and the fee band it falls in always agree (app.js does the same).
    return math.ceil(2 * 6371 * math.asin(math.sqrt(h)) * 1.3 * 10) / 10

def band(k):
    return next(i for i, b in enumerate(BANDS) if k <= b[0])


def fee_txt(i):
    return ("from " if BANDS[i][0] > 1e8 else "") + eur(BANDS[i][1])

def write(name, s):
    open(os.path.join(HERE, name), "w").write(s)

def km_txt(k):
    return f"{k:.1f}".rstrip("0").rstrip(".")

ITEMS = {it["id"]: dict(it, cat=m["s"]) for m in MENU for it in m["items"]}
PLATTERS = next(m for m in MENU if m["s"] == "platters")["items"]
PREVIEW_NOTE = lambda t, style="": f'<p class="note"{style}>{t}</p>' if PREVIEW else ""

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
if missing:
    print(f"\nNot ready to launch. {len(missing)} item(s) outstanding:\n  - " + "\n  - ".join(missing))
    if not PREVIEW:
        raise SystemExit("\nPREVIEW is False but owner information is missing. Nothing was written. Fill it in above first.")

PAGES = [("index.html", "Menu"), ("catering.html", "Catering"), ("our-story.html", "Our story"), ("kildare.html", "Kildare")]

def head(file, title, desc, extra=""):
    url = BASE + "/" + ("" if file == "index.html" else file)
    hp = photo("hero")
    return f"""<!DOCTYPE html>
<html lang="en-IE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{'<meta name="robots" content="noindex, nofollow">' if PREVIEW else ''}
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GeeBee's">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IE">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#8a1cf2">
<link rel="icon" href="logo.png">
<link rel="preload" href="fonts/league-spartan-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/quicksand-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css?v={ver('styles.css')}">
{extra}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{'<div class="pv">Website preview for GeeBee&#39;s. Nothing is ordered unless you press send in the WhatsApp or email message this site prepares.</div>' if PREVIEW else ''}
<header><div class="wrap">
<a class="logo" href="./" aria-label="GeeBee's home">geebee's</a>
<nav aria-label="Main">{''.join(f'<a href="{h}"' + (' class="dk"' if t.endswith('|dk') else '') + (' aria-current="page"' if h == file else '') + f'>{t.split("|")[0]}</a>' for h, t in [("index.html#menu" if file != "index.html" else "#menu", "Menu"), ("index.html#how" if file != "index.html" else "#how", "How it works|dk"), ("index.html#delivery" if file != "index.html" else "#delivery", "Delivery|dk"), ("catering.html", "Catering"), ("our-story.html", "Our story"), ("index.html#allergens" if file != "index.html" else "#allergens", "Allergens|dk"), ("#contact", "Contact")])}</nav>
<button class="cartb" id="cartOpen" type="button" aria-label="Open your order">Your order · <span id="cartCount">0</span></button>
</div></header>
<main id="main">
"""

CONTACT = f"""<section class="band ct" id="contact"><div class="wrap">
<div><h2>Get in touch</h2><p class="lead" style="margin:0 0 18px">Message any time. We reply within 24–48 hours, usually sooner.</p><a class="btn wa" href="https://wa.me/{PHONE_INTL}">Message us on WhatsApp</a>
<p style="margin:18px 0 0">New dishes and offers first? <a href="{NEWSLETTER}" rel="noopener">Join the newsletter</a>.</p></div>
<div class="ways">
<a href="https://wa.me/{PHONE_INTL}">WhatsApp <span>{PHONE_SHOW}</span></a>
<a href="mailto:{EMAIL}">Email <span>{EMAIL}</span></a>
<a href="{INSTA}">Instagram <span>@geebees__</span></a>
<a href="{TIKTOK}">TikTok <span>@geebees__</span></a>
<div>Delivering <span>Co. Dublin and Co. Kildare</span></div>
</div></div></section>
"""

def policies_line():
    have = [(k, v) for k, v in POLICIES.items() if v]
    links = " · ".join(f'<a href="{e(v)}">{e(k)}</a>' for k, v in have)
    biz = " · ".join(e(v) for v in (BUSINESS["legal_name"], BUSINESS["address"]) if v)
    out = ""
    if biz: out += "<br>" + biz
    if links: out += "<br>" + links
    todo = [t for t, gap in (("business name and address", not biz), ("updated policies", not POLICIES_REVIEWED or len(have) < len(POLICIES))) if gap]
    if todo and PREVIEW:
        out += f'<br><span class="tbc">Preview: {" and ".join(todo)} still to come from the owner.</span>'
    return out

def foot():
    return f"""</main>
<footer class="band"><div class="wrap">
<div style="display:flex;gap:14px;align-items:center"><img src="logo.png" alt="GeeBee's logo" width="72" height="72"><div>© {2026} GeeBee's · Home-cooked Nigerian food · Dublin and Kildare{policies_line()}</div></div>
<div><a href="./#menu">Menu</a> · <a href="catering.html">Catering</a> · <a href="our-story.html">Our story</a> · <a href="kildare.html">Kildare</a> · <a href="./#allergens">Allergens</a></div>
</div></footer>
<div class="mbar" id="mbar"><button type="button" id="mbarBtn"><span>View your order</span><span id="mbarTot"></span></button></div>
<div class="dr" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drT">
<div class="sh" id="shade"></div>
<div class="pn"><div class="top"><div class="dt" id="drT">Your order</div><button class="x" id="cartClose" type="button" aria-label="Close">×</button></div>
<div class="sc" id="drBody"></div><div class="ft" id="drFoot"></div></div>
</div>
<div class="toast" id="toast" role="status"></div>
<script src="data.js?v=DATAVER"></script>
<script src="app.js?v={ver('app.js')}"></script>
</body>
</html>
"""

HERO_SVG = open(os.path.join(os.path.dirname(__file__), "hero.svg")).read()
ORIGIN_NOTE = "" if KITCHEN_CONFIRMED else "Distances are estimated from Dublin city centre, not our kitchen, until the kitchen location is confirmed. Your exact fee is confirmed when we reply."

def fees_block():
    return "".join(f'<div class="fee"><span>{BAND_LABELS[i]}</span><div class="bar" style="width:{b[1]/BANDS[-1][1]*100:.0f}%"></div><strong>{fee_txt(i)}</strong></div>' for i, b in enumerate(BANDS))

def allergen_line(i):
    if i not in DISH_ALLERGENS: return ""
    a = DISH_ALLERGENS[i]
    if a is None: return '<div class="al tbc">Allergens not yet confirmed. Ask us before ordering.</div>'
    return f'<div class="al">Contains: {e(", ".join(a))}</div>' if a else '<div class="al">None of the 14 major allergens</div>'

def pic(key, art, alt, label=True, cls="pic"):
    ph = photo(key)
    if ph: return f'<div class="{cls}"><img src="{ph}" alt="{e(alt)}" loading="lazy" width="800" height="600"></div>'
    return f'<div class="{cls}" data-art="{art}">' + ('<small>Illustration</small>' if PREVIEW and label else '') + '</div>'

def add_btn(it, label="Add to order"):
    return f'<button class="add" type="button" data-id="{it["id"]}" data-n="{e(it["n"])}" data-p="{it["p"]}"{" data-var=1" if it.get("var") else ""}>{label}</button>'

def card(m, it):
    price = " / ".join(dict.fromkeys(eur(v[1]) for v in it["var"])) if it.get("var") else ("from " if it.get("from") else "") + eur(it["p"])
    opts = ""
    if it.get("var"):
        opts = f'<div class="opts"><label>Choose<select id="v-{it["id"]}">' + "".join(f'<option value="{e(v[0])}" data-p="{v[1]}">{e(v[0])} · {eur(v[1])}</option>' for v in it["var"]) + "</select></label></div>"
    serves = ""
    if m["s"] == "drinks" and DRS_DEPOSIT:
        serves = f'<div class="al">+ {int(DRS_DEPOSIT*100)}c Re-turn deposit</div>'
    if it.get("from"):
        serves = f'<div class="al{"" if SERVES.get(it["id"]) else " tbc"}">{e(SERVES.get(it["id"]) or "Serving size to be confirmed")}</div>'
    btn = (f'<a class="add" href="catering.html?platter={it["id"]}#enquire">Enquire about this platter</a>' if it.get("from") else add_btn(it))
    return f"""<article class="item">{pic(it["id"], it["a"], it["n"], m["s"] != "drinks")}<div class="body">
<h3>{e(it['n'])}<span>{price}</span></h3>{f"<p>{e(it['d'])}</p>" if it.get('d') else ''}{'<div class="chips">' + ''.join(f'<span class="chip">{e(t)}</span>' for t in it['tags']) + '</div>' if it.get('tags') else ''}
{serves}{allergen_line(it["id"])}{opts}{btn}</div></article>"""

def box_feature():
    it = ITEMS["box"]
    grp = lambda n, name, title, opts: (f'<fieldset class="pick"><legend><b>{n}</b>{title}</legend><div>' +
        "".join(f'<label><input type="radio" name="{name}" value="{e(o)}"><span>{e(o)}</span></label>' for o in opts) + "</div></fieldset>")
    return f"""<div class="feat">
{pic("box", "box", "Tee-Time Box", True, "fpic")}
<div class="fb"><p class="kick">Our popular combo · named after the chef's little sister</p>
<h3>Tee-Time Box <span>{eur(it["p"])}</span></h3><p class="fd">One main and two sides, packed in one box. Build yours:</p>
{grp(1, "bx-main", "Choose your main", BOX["main"])}{grp(2, "bx-s1", "Choose a protein side", BOX["s1"])}{grp(3, "bx-s2", "Choose a second side", BOX["s2"])}
{allergen_line("box")}
<button class="add big" type="button" data-id="box" data-n="Tee-Time Box" data-p="{it["p"]}" data-box="1">Add Tee-Time Box · {eur(it["p"])}</button></div></div>"""

def start_here():
    tiles = "".join(f"""<div class="st">{pic(i, ITEMS[i]["a"], ITEMS[i]["n"], False, "spic")}<div class="sb"><p class="why">{e(r)}</p>
<h3>{e(ITEMS[i]["n"])}<span>{eur(ITEMS[i]["p"])}</span></h3>{add_btn(ITEMS[i], "Add")}</div></div>""" for i, r in START_HERE)
    return f'<div class="starts"><h3 class="sh3">New to GeeBee\'s? Start here</h3><div class="sgrid">{tiles}</div></div>'

def menu_html():
    ms = [m for m in MENU if m["s"] != "box"]
    tabs = '<div class="tabs" role="tablist" aria-label="Menu sections">' + "".join(
        f'<button type="button" role="tab" id="t-{m["s"]}" aria-controls="m-{m["s"]}" aria-selected="{"true" if i==0 else "false"}">{m["c"]}</button>' for i, m in enumerate(ms)) + "</div>"
    cats = "".join(f'<div class="cat" id="m-{m["s"]}" role="tabpanel" aria-labelledby="t-{m["s"]}"{"" if i==0 else " hidden"}>' + (f'<p>{e(m["d"])}</p>' if m.get("d") else "") +
                   '<div class="grid">' + "".join(card(m, it) for it in m["items"]) + "</div></div>" for i, m in enumerate(ms))
    return box_feature() + start_here() + '<h3 class="sh3" id="full">The full menu</h3>' + tabs + cats

def quotes(rows):
    return '<div class="q">' + "".join(f'<blockquote class="{"big" if q[2] else ""}"><p>“{e(q[0])}”</p><cite>Instagram customer · {q[1]}</cite></blockquote>' for q in rows) + "</div>"

STEPS = """<div class="steps">
<div class="step"><b>1</b><h3>Order any time</h3><p>Build your order here and send it on WhatsApp or by email, or DM us on Instagram. Orders in by Wednesday 23:59 go into that weekend's cook.</p></div>
<div class="step"><b>2</b><h3>We confirm</h3><p>Within 24–48 hours we reply with your total, delivery fee and delivery or collection time.</p></div>
<div class="step"><b>3</b><h3>You pay</h3><p>By card, Revolut transfer, or cash on delivery or collection.</p></div>
<div class="step"><b>4</b><h3>Saturday or Sunday</h3><p>Delivered to your door or ready to collect, subject to availability.</p></div>
</div>"""

def allergen_table():
    rows = "".join(f'<li><span>{e(ITEMS[i]["n"])}</span>' + ('<b class="tbc">To be confirmed</b>' if a is None else f'<b>{e(", ".join(a)) if a else "None of the 14"}</b>') + "</li>"
                   for i, a in DISH_ALLERGENS.items())
    return f'<ul class="agrid">{rows}</ul>'

ALG_DONE = all(v is not None for v in DISH_ALLERGENS.values())
ALG = f"""<section class="band alg" id="allergens"><div class="wrap">
<div><h2>Allergens</h2><p style="margin:0">Our kitchen handles the 14 major allergens. If you have any allergy, including one not listed, tell us when you order and we'll check before cooking.</p>
<ol>{''.join(f'<li>{a}</li>' for a in ALLERGENS)}</ol></div>
<div class="box"><h3>Allergens by dish</h3>
{'' if ALG_DONE else '<p style="margin:0 0 12px" class="tbc">The chef is confirming which allergens each dish contains. Until this table is complete, please ask us before ordering if you have any allergy.</p>'}
{allergen_table()}</div>
</div></section>
"""

# ---------- index ----------
menu_ld = {"@type": "Menu", "hasMenuSection": [{"@type": "MenuSection", "name": m["c"], "hasMenuItem": [
    {"@type": "MenuItem", "name": it["n"], **({"description": it["d"]} if it.get("d") else {}),
     "offers": {"@type": "Offer", "price": f'{(it["var"][0][1] if it.get("var") else it["p"]):.2f}', "priceCurrency": "EUR"}} for it in m["items"]]} for m in MENU]}
ld = {"@context": "https://schema.org", "@type": "Restaurant", "name": "GeeBee's", "slogan": "Bless Your Belly", "url": BASE + "/",
      "image": BASE + "/og.png", "logo": BASE + "/logo.png", "servesCuisine": ["Nigerian", "West African"], "priceRange": "€",
      "telephone": "+" + PHONE_INTL, "email": EMAIL, "foundingDate": "2023", "founder": {"@type": "Person", "name": "Mayokun Alli"},
      "areaServed": [{"@type": "AdministrativeArea", "name": "County Dublin"}, {"@type": "AdministrativeArea", "name": "County Kildare"}],
      "address": {"@type": "PostalAddress", "addressLocality": "Dublin", "addressCountry": "IE"},
      "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday", "Sunday"], "description": "Delivery and collection"}],
      "paymentAccepted": "Cash, Credit Card, Revolut", "acceptsReservations": False, "sameAs": [INSTA, TIKTOK], "hasMenu": menu_ld}
ld_tag = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("</", "<\\/") + "</script>\n"

hero_ph = photo("hero")
hero_art = f'<img src="{hero_ph}" alt="GeeBee\'s jollof rice with plantain and suya wings" width="1200" height="1000" fetchpriority="high">' if hero_ph else HERO_SVG

write("index.html", head("index.html", "GeeBee's | Nigerian food delivery in Dublin and Kildare",
 "Home-cooked Nigerian food from Chef Mayokun: jollof, egusi, ayamase, gizzard dodo and suya wings. Weekend delivery across Dublin and Kildare, plus catering.", ld_tag) + f"""
<section class="band hero" id="top"><div class="wrap">
<div>
<p class="avail" id="avail"><i aria-hidden="true"></i><span>Weekend delivery and collection · Dublin and Kildare</span></p>
<h1>Home-cooked Nigerian food, made fresh for your weekend</h1>
<p class="tag">Bless Your Belly</p>
<p class="lead">Jollof, stews, gizzard dodo and hot honey suya wings from Chef Mayokun's kitchen. Delivered across Dublin and Kildare, or ready to collect, every Saturday and Sunday.</p>
<div class="cta"><a class="btn big" href="#menu">Order now</a><a class="btn alt" href="catering.html">Catering for an event</a></div>
</div>
<div class="art{' ph' if hero_ph else ''}">{hero_art}</div>
</div>
<div class="wrap facts">
<div><b>Order by Wednesday</b><span>Orders in by Wednesday 23:59 go into that weekend's cook. We reply within 24–48 hours.</span></div>
<div><b>Delivery from {eur(BANDS[0][1])}</b><span>Charged by distance. Free to collect.</span></div>
<div><b>Cash, card or Revolut</b><span>Nothing to pay now. We send payment details when we confirm.</span></div>
</div></section>

<section class="band menu" id="menu"><div class="wrap">
<h2>The menu</h2><p style="margin:0 0 18px;color:#e2d3ec">Everything is cooked to order for the weekend. Prices in euro.</p>
{menu_html()}
{'<p style="margin-top:22px"><span class="note" style="color:#d8c6e4;border-color:#5d2a74">Preview: dishes are illustrated until GeeBee&#39;s own photos are added. Descriptions are drafts for the chef to check.</span></p>' if PREVIEW else ''}
</div></section>

<section class="band" id="how"><div class="wrap">
<h2>How ordering works</h2>
<p class="lead" style="margin:0">We cook for Saturday and Sunday, and every order is prepared fresh.</p>
{STEPS}
<p style="margin:20px 0 0;color:var(--mute)">We don't currently offer refunds, and orders can't be cancelled once confirmed because we buy ingredients and cook for them. If there's ever a problem with your order, get in touch.</p>
</div></section>

<section class="band dl" id="delivery"><div class="wrap two-col">
<div><h2>Delivery fees</h2><p style="margin:0">One fee per order, set by distance from our kitchen and confirmed when we reply. Fees aren't negotiable. Collection is free. Delivering in Kildare? <a href="kildare.html">See Kildare towns</a>.</p>
<div class="fees" id="fees">{fees_block()}</div>
<p class="small" style="margin:12px 0 0;color:var(--mute)">A distance exactly on a band's limit pays that band's fee: 3 km is {eur(BANDS[1][1])}, 3.1 km is {eur(BANDS[2][1])}.</p></div>
<div class="check"><label for="area">Check your area</label><select id="area"></select><div class="res" id="areaRes" aria-live="polite"></div>
{f'<p class="note" style="margin-top:14px">{ORIGIN_NOTE}</p>' if ORIGIN_NOTE else ''}</div>
</div></section>

<section class="band" id="reviews"><div class="wrap">
<h2>What customers send us</h2><p style="margin:0;color:var(--mute)">Messages from our Instagram, shared without names. <a href="our-story.html#reviews">Read them all</a>.</p>
{quotes([REVIEWS[i] for i in (0, 2, 3, 6)])}
</div></section>

<section class="band tease"><div class="wrap"><div><h2 style="margin-bottom:.2em">Catering and party platters</h2><p>Trays of jollof, fried rice and gizzard dodo for birthdays, family gatherings and work events. Book with 14 days' notice.</p></div><a class="btn" href="catering.html">Plan your catering</a></div></section>
{ALG}{CONTACT}""" + foot())

# ---------- catering ----------
late_txt = LATE_CHARGE_RULE or "Bookings made inside 14 days may carry a 25% late charge. We'll tell you in your quote."
FAQ = [("How much notice do you need?", "At least 14 days. We can sometimes take later bookings. " + late_txt),
       ("How do I book?", "Send an enquiry with your date, guest numbers and area. We reply within 24–48 hours with a quote. A 50% deposit confirms the booking and the balance is due 48 hours before delivery."),
       ("What if I need to cancel?", CATERING_CANCELLATION or "Our cancellation and refund terms are being finalised. Ask us before paying your deposit and we'll explain them."),
       ("How many people does a platter feed?", "It depends on the platter and what else you're serving. Tell us your guest numbers and we'll recommend how many trays you need in your quote."),
       ("Do you deliver to Kildare?", "Yes, across Co. Dublin and Co. Kildare. Delivery for catering is charged by distance and included in your quote."),
       ("Can you cater for allergies?", "Tell us about every allergy in your enquiry and we'll confirm what's safe before you book."),
       ("Can I order more than one dish?", "Yes. Tick every platter you're interested in and add anything else from the menu in your enquiry, and we'll put together one quote.")]

def platter_cards():
    return '<div class="pgrid">' + "".join(f"""<article class="pc">{pic(it["id"], it["a"], it["n"], True, "pic")}<div class="body">
<h3>{e(it["n"])}<span>from {eur(it["p"])}</span></h3><p>{e(it["d"])}</p>
<div class="al{"" if SERVES.get(it["id"]) else " tbc"}">{e(SERVES.get(it["id"]) or "Serving size to be confirmed")}</div>{allergen_line(it["id"])}
<button class="add" type="button" data-plat="{it["id"]}">Add to my enquiry</button></div></article>""" for it in PLATTERS) + "</div>"

EVENTS = [("Winner Stays On, Airlie Park", "Catering for the tournament, 2025"),
          ("Maynooth University campus", "Jollof rice and suya wings on campus, Sept 2025"),
          ("Birthdays and family parties", "Jollof, gizzard dodo and corn trays for parties at home")]

EVENT_TYPES = ["Birthday", "Wedding or engagement", "Naming ceremony or christening", "Family gathering", "Work event", "Church or community event", "Other"]

def catering_form():
    chk = "".join(f'<label class="ck"><input type="checkbox" name="cPlat" value="{it["id"]}" data-n="{e(it["n"])}"><span>{e(it["n"])} <em>from {eur(it["p"])}</em></span></label>' for it in PLATTERS)
    return f"""<form class="f" id="catForm" novalidate>
<h3 style="font-size:26px;margin:0">Catering enquiry</h3>
<p class="fhint">Fields marked * are needed for a quote. We reply within 24–48 hours.</p>
<fieldset><legend>Your event</legend>
<div class="two"><label>Event type<select id="cType"><option value="">Choose…</option>{''.join(f'<option>{t}</option>' for t in EVENT_TYPES)}</select></label>
<label>Number of guests *<input type="number" id="cGuests" min="1" step="1" inputmode="numeric" placeholder="e.g. 30" required></label></div>
<div class="two"><label>Event date *<input type="date" id="cDate" required></label>
<label>Preferred delivery time<input type="time" id="cTime" step="900"></label></div>
<label>Delivery area or Eircode *<input id="cArea" placeholder="e.g. Naas, Co. Kildare" required autocomplete="address-level2"></label>
<div id="cLate" aria-live="polite"></div>
</fieldset>
<fieldset><legend>Food</legend>
<div class="cks">{chk}</div>
<label>Anything else from the menu?<textarea id="cWhat" rows="2" placeholder="e.g. wings, plantain, stews"></textarea></label>
<label>Allergies or dietary needs<textarea id="cAllergy" rows="2" placeholder="List every allergy among your guests"></textarea></label>
</fieldset>
<fieldset><legend>Your details</legend>
<label>Your name *<input id="cName" autocomplete="name" required></label>
<div class="two"><label>Phone<input type="tel" id="cPhone" autocomplete="tel" inputmode="tel" placeholder="08X XXX XXXX"></label>
<label>Email<input type="email" id="cEmail" autocomplete="email" placeholder="you@example.com"></label></div>
<p class="fhint" style="margin:-4px 0 0">Give a phone number or an email (or both) so we can send your quote.</p>
<label>Anything else we should know?<textarea id="cNotes" rows="2" placeholder="Venue access, serving set-up, budget…"></textarea></label>
</fieldset>
<button class="btn pur" type="submit">Prepare my enquiry</button>
<div id="catMsg" aria-live="polite"></div>
</form>"""

TERMS = f"""<div class="terms">
<div><b>14 days</b><span>notice for catering. {e(late_txt)}</span></div>
<div><b>50% deposit</b><span>confirms your date once you accept our quote.</span></div>
<div><b>48 hours</b><span>before delivery, the balance is due.</span></div>
<div><b>Cancellation</b><span>{e(CATERING_CANCELLATION) if CATERING_CANCELLATION else 'Terms to be confirmed. Ask us before you pay a deposit.'}</span></div>
</div>"""

write("catering.html", head("catering.html", "Nigerian catering in Dublin and Kildare | GeeBee's",
 "Nigerian party platters and catering across Dublin and Kildare: jollof, fried rice and gizzard dodo trays from €50. Book with 14 days' notice.") + f"""
<section class="band ph1 chero"><div class="wrap"><div><p class="crumb"><a href="./">Home</a> / Catering</p>
<h1>Nigerian catering for your event, Dublin and Kildare</h1>
<p class="lead">Trays of the same jollof, fried rice and gizzard dodo our weekend customers order, cooked fresh for your party, family gathering or work event.</p>
<div class="cta" style="margin:20px 0 0"><a class="btn big" href="#enquire">Get a quote</a><a class="btn alt" href="https://wa.me/{PHONE_INTL}">Ask on WhatsApp</a></div></div>
<div class="art">{pic("catering", "platter", "GeeBee's catering platters", False, "cpic")}</div></div></section>
<section class="band"><div class="wrap"><h2>Party platters</h2><p style="margin:0;color:var(--mute)">Prices are a starting point. Your quote depends on guest numbers, the trays you choose and delivery.</p>
{platter_cards()}
{PREVIEW_NOTE("Preview: platter serving sizes, allergens and photos are waiting for the chef to confirm.", ' style="margin-top:16px"')}</div></section>
<section class="band dl"><div class="wrap"><h2>Where we've cooked</h2><p style="margin:0;color:var(--mute)">Birthdays, family parties and public events across Dublin and Kildare.</p>
<div class="seen">{''.join(f'<div><b>{e(a)}</b><span>{e(b)}</span></div>' for a, b in EVENTS)}</div>
{PREVIEW_NOTE("Preview: taken from GeeBee&#39;s Instagram. Owner to confirm names, dates and that each event is happy to be named.", ' style="margin-top:14px"')}</div></section>
<section class="band cat2" id="enquire"><div class="wrap">
<div><h2>Book in three steps</h2>
<ol class="flow"><li><b>Send your enquiry</b><span>Takes two minutes. Nothing is booked yet.</span></li><li><b>Get your quote</b><span>Within 24–48 hours, delivery included.</span></li><li><b>Pay a 50% deposit</b><span>Your date is confirmed. The balance is due 48 hours before.</span></li></ol>
{TERMS}
<p class="small" style="margin:14px 0 0;color:#ecdcf8">Prefer to talk? WhatsApp {PHONE_SHOW} or email <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
</div>
{catering_form()}
</div></section>
<section class="band"><div class="wrap"><h2>Questions</h2><div class="faq">{''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in FAQ)}</div></div></section>
<section class="band dl"><div class="wrap"><h2>What guests say</h2>{quotes([REVIEWS[i] for i in (9, 3, 8)])}</div></section>
{CONTACT}""" + foot())

# ---------- story ----------
chef_ph, cook_ph = photo("chef"), photo("chef-cooking")
chef_slot = (f'<div class="phc real"><img src="{chef_ph}" alt="Chef Mayokun Alli" width="800" height="1000"></div>' if chef_ph else
             '<div class="phc"><div><svg viewBox="0 0 120 120" width="96" aria-hidden="true"><circle cx="60" cy="44" r="24" fill="#6b3585"/><path d="M18 112c4-28 22-42 42-42s38 14 42 42z" fill="#6b3585"/><path d="M38 26c0-14 10-20 22-20s22 6 22 20c-6-4-14-6-22-6s-16 2-22 6z" fill="#fff"/></svg><br>Preview: portrait of Chef Mayokun goes here</div></div>' if PREVIEW else "")
write("our-story.html", head("our-story.html", "Our story | GeeBee's, Nigerian home cooking in Dublin",
 "GeeBee's was started in 2023 by Chef Mayokun Alli and named after his mother. Home-cooked Nigerian food for Dublin and Kildare.") + f"""
<section class="band ph1"><div class="wrap"><p class="crumb"><a href="./">Home</a> / Our story</p>
<h1>Named after Mum, cooked like home</h1>
<p class="lead">GeeBee's is Chef Mayokun Alli's kitchen, cooking the Nigerian food he grew up on for Dublin and Kildare.</p></div></section>
<section class="band ab"><div class="wrap{'' if chef_slot else ' solo'}">
{chef_slot}
<div>
<p class="big1">GeeBee's started in 2023, but the idea goes back to Chef Mayokun Alli at nine years old, when he first turned on a stove.</p>
<p>The name honours his mother, Gee Bee, who raised him on food and family. Every weekend he cooks fresh for that weekend's orders, and the aim has stayed simple: to bless the bellies of people everywhere with Nigerian food made with love.</p>
<p class="sig">Bless your belly</p>
</div></div></section>
<section class="band"><div class="wrap"><h2>Family on the menu</h2><p class="lead" style="margin:0 0 6px">Three things on our menu and in our name come straight from the chef's family.</p>
<div class="fam">
<div class="fc"><span class="fk">The name</span><h3>GeeBee's</h3><p>Named for his mother, Gee Bee. The cooking is the food she raised him on.</p></div>
<div class="fc">{pic("box", "box", "Tee-Time Box", False, "fpic2")}<span class="fk">The combo</span><h3>Tee-Time Box</h3><p>Our popular combo of one main and two sides, named after his little sister.</p><a class="btn pur" href="./#menu">Build a Tee-Time Box</a></div>
<div class="fc">{pic("gizdodo", "gizdodo", "Gizzard Dodo", False, "fpic2")}<span class="fk">The favourite</span><h3>Gizzard Dodo</h3><p>Peppered gizzard with sweet fried plantain. Chef Mayokun's own favourite on the menu.</p><a class="btn pur" href="./#menu">See the menu</a></div>
</div>
{f'<figure class="cook"><img src="{cook_ph}" alt="Chef Mayokun cooking in the GeeBee&#39;s kitchen" loading="lazy" width="1600" height="900"></figure>' if cook_ph else PREVIEW_NOTE("Preview: a photo of Chef Mayokun cooking would sit here. See PHOTOS.md.", ' style="margin-top:18px"')}
</div></section>
<section class="band dl" id="reviews"><div class="wrap"><h2>What customers send us</h2><p style="margin:0;color:var(--mute)">Messages from our Instagram, shared without names.</p>{quotes(REVIEWS)}</div></section>
{CONTACT}""" + foot())

# ---------- kildare ----------
ktowns = sorted((a for a in AREAS if a[3] == "K"), key=lambda a: km(KITCHEN, a[1:3]))
krows = "".join(f'<tr><td>{a[0]}</td><td class="n">about {km_txt(km(KITCHEN, a[1:3]))} km</td><td class="n">{fee_txt(band(km(KITCHEN, a[1:3])))}</td></tr>' for a in ktowns)
write("kildare.html", head("kildare.html", "Nigerian food delivery and catering in Kildare | GeeBee's",
 "Home-cooked Nigerian food delivered to Naas, Newbridge, Maynooth, Celbridge, Leixlip and across Co. Kildare every weekend, plus party platters and catering.") + f"""
<section class="band ph1"><div class="wrap"><p class="crumb"><a href="./">Home</a> / Kildare</p>
<h1>Nigerian food delivered across Co. Kildare</h1>
<p class="lead">Jollof, egusi, ayamase, gizzard dodo and suya wings, cooked fresh in our kitchen and delivered to Kildare every Saturday and Sunday. Party platters too.</p>
<div class="chips kt">{''.join(f'<span class="chip">{a[0]}</span>' for a in ktowns)}</div>
<div class="cta" style="margin:18px 0 0"><a class="btn" href="./#menu">Order for the weekend</a><a class="btn alt" href="catering.html">Kildare catering</a></div></div></section>
<section class="band"><div class="wrap two-col">
<div><h2>Delivery to Kildare towns</h2><p style="margin:0 0 14px;color:var(--mute)">Estimated fees, confirmed when we reply to your order. Collection is free. Your town not listed? Message us and we'll check.</p>
<div class="tw"><table><thead><tr><th>Town</th><th style="text-align:right">Distance</th><th style="text-align:right">Delivery</th></tr></thead><tbody>{krows}</tbody></table></div>
{f'<p class="note" style="margin-top:14px">{ORIGIN_NOTE}</p>' if ORIGIN_NOTE else ''}</div>
<div class="box"><h3>Ordering for a group?</h3><p style="margin:0 0 14px;color:var(--mute)">Weekend orders pay one delivery fee per order, so ordering together with family or housemates keeps it down. For parties, delivery is included in your catering quote.</p>
<div class="plat" style="margin:0">{''.join(f'<div style="background:var(--bg)">{e(it["n"])} <span style="color:var(--pur)">from {eur(it["p"])}</span></div>' for it in PLATTERS)}</div>
<a class="btn pur" style="margin-top:14px" href="catering.html">Plan an event in Kildare</a></div>
</div></section>
<section class="band dl"><div class="wrap"><h2>How ordering works</h2>{STEPS}</div></section>
<section class="band"><div class="wrap"><h2>What customers say</h2>{quotes([REVIEWS[i] for i in (0, 2, 6)])}</div></section>
{CONTACT}""" + foot())

# ---------- policies (carried over from www.geebees.me) ----------
def policy_page(file, title, src):
    body = ""
    for block in open(os.path.join(HERE, "policies", src)).read().split("\n\n"):
        b = block.strip()
        if not b: continue
        body += f"<h2>{e(b[3:])}</h2>" if b.startswith("## ") else f"<p>{e(b)}</p>"
    body = body.replace("support@geebees.me", '<a href="mailto:support@geebees.me">support@geebees.me</a>')
    extra = " Section 5 (refunds before dispatch) conflicts with GeeBee&#39;s Instagram policy, which says no refunds and takes precedence." if src == "terms.txt" else ""
    note = PREVIEW_NOTE("Preview: carried over word for word from the current geebees.me. The owner needs to update it to match this site before launch (see LAUNCH.md)." + extra) if not POLICIES_REVIEWED else ""
    write(file, head(file, f"{title} | GeeBee's", f"GeeBee's {title.lower()}.") + f"""
<section class="band ph1"><div class="wrap"><p class="crumb"><a href="./">Home</a> / {e(title)}</p><h1>{e(title)}</h1></div></section>
<section class="band"><div class="wrap legal">{note}{body}</div></section>
""" + foot())
for f, t, src in [("terms.html", "Terms of Service", "terms.txt"), ("privacy.html", "Privacy Policy", "privacy.txt"), ("cookies.html", "Cookie Policy", "cookies.txt")]:
    policy_page(f, t, src)

# ---------- 404 ----------
write("404.html", head("404.html", "Page not found | GeeBee's", "This page doesn't exist. See GeeBee's menu, catering and delivery.").replace(f'<link rel="canonical" href="{BASE}/404.html">', '' if PREVIEW else '<meta name="robots" content="noindex">') + """
<section class="band ph1"><div class="wrap"><h1>This page wandered off</h1><p class="lead">It may have moved. Try the menu or catering instead.</p>
<div class="cta" style="margin:18px 0 0"><a class="btn" href="./">Go to the menu</a><a class="btn alt" href="catering.html">Catering</a></div></div></section>
""" + foot())

# ---------- content for the v2 design (web/) ----------
# web/ is the React version of the site. It reads everything from this JSON, so build.py stays the one place to edit.
def _policy_blocks(src):
    return [b.strip() for b in open(os.path.join(HERE, "policies", src)).read().split("\n\n") if b.strip()]
V2 = {
    "base": BASE, "preview": PREVIEW, "phone": PHONE_INTL, "phoneShow": PHONE_SHOW, "email": EMAIL, "insta": INSTA, "tiktok": TIKTOK,
    "newsletter": NEWSLETTER, "kitchen": KITCHEN, "kitchenConfirmed": KITCHEN_CONFIRMED, "closed": CLOSED, "bands": BANDS,
    "bandLabels": BAND_LABELS, "areas": AREAS, "deposit": DRS_DEPOSIT, "menu": MENU, "box": BOX, "reviews": REVIEWS,
    "allergens": ALLERGENS, "dishAllergens": DISH_ALLERGENS, "serves": SERVES, "startHere": START_HERE, "events": EVENTS,
    "eventTypes": EVENT_TYPES, "faq": FAQ, "lateText": late_txt, "cancellation": CATERING_CANCELLATION,
    "lateRule": LATE_CHARGE_RULE, "business": BUSINESS, "policiesReviewed": POLICIES_REVIEWED,
    "policies": {k: {"title": t, "blocks": _policy_blocks(src)} for k, t, src in [("terms", "Terms of Service", "terms.txt"), ("privacy", "Privacy Policy", "privacy.txt"), ("cookies", "Cookie Policy", "cookies.txt")]},
    "photos": {k: photo(k) for k in list(ITEMS) + ["hero", "chef", "chef-cooking", "catering"] if photo(k)},
    "analytics": ANALYTICS, "missing": missing,
}
os.makedirs(os.path.join(HERE, "web", "src"), exist_ok=True)
with open(os.path.join(HERE, "web", "src", "content.json"), "w") as fh:
    json.dump(V2, fh, ensure_ascii=False, indent=1)

# ---------- shared data for app.js ----------
write("data.js", "window.GB=" + json.dumps({"phone": PHONE_INTL, "email": EMAIL, "kitchen": KITCHEN, "kitchenConfirmed": KITCHEN_CONFIRMED,
      "closed": CLOSED, "bands": BANDS, "deposit": DRS_DEPOSIT, "areas": [a[:3] for a in AREAS], "preview": PREVIEW,
      "menu": {i: {"n": it["n"], "p": it["p"], "c": it["cat"], **({"v": dict(it["var"])} if it.get("var") else {})} for i, it in ITEMS.items() if not it.get("from")}},
      ensure_ascii=False) + ";\n")

# ---------- robots + sitemap ----------
write("robots.txt", ("User-agent: *\nDisallow: /\n" if PREVIEW else f"User-agent: *\nAllow: /\n\nSitemap: {BASE}/sitemap.xml\n"))
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      "".join(f"  <url><loc>{BASE}/{'' if p=='index.html' else p}</loc></url>\n" for p, _ in PAGES) + "</urlset>\n")
for f in [p for p, _ in PAGES] + ["404.html", "terms.html", "privacy.html", "cookies.html"]:
    fp = os.path.join(HERE, f); t = open(fp).read().replace("DATAVER", ver("data.js")); open(fp, "w").write(t)
print("built", [p for p, _ in PAGES] + ["404.html", "data.js", "robots.txt", "sitemap.xml"])


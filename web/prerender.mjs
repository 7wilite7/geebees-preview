// Renders every page to static HTML with its own title, description, canonical and social tags,
// then writes the finished site to the repo root, which GitHub Pages serves.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const out = path.resolve(here, process.env.OUT_DIR || '..');
const ssr = await import(pathToFileURL(path.join(here, 'dist-ssr', 'entry-server.js')).href);
const { PAGES, FILES, TITLES, C, render } = ssr;
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const base = (process.env.SITE_URL || C.base).replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The output folder is the repo root, so only the files this build makes are cleared, never the folder itself.
fs.mkdirSync(out, { recursive: true });
fs.rmSync(path.join(out, 'assets'), { recursive: true, force: true });
fs.cpSync(dist, out, { recursive: true });
fs.rmSync(path.join(out, 'index.html'));
// Owner photos live in the repo's photos/ folder. Copy them only when building somewhere else.
const photos = path.resolve(here, '../photos');
if (fs.existsSync(photos) && path.resolve(out, 'photos') !== photos) fs.cpSync(photos, path.join(out, 'photos'), { recursive: true });

const ld = {
  '@context': 'https://schema.org', '@type': 'FoodEstablishment', name: "GeeBee's", servesCuisine: 'Nigerian',
  url: base + '/', telephone: '+' + C.phone, email: C.email, areaServed: ['County Dublin', 'County Kildare'],
  foundingDate: '2023', sameAs: [C.insta, C.tiktok], image: base + '/og.png'
};

for (const page of PAGES) {
  const [title, desc] = TITLES[page];
  const file = FILES[page];
  const url = page === 'home' ? base + '/' : `${base}/${file}`;
  const gc = C.analytics.goatcounter;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    page === '404' ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    C.preview ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="GeeBee's" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${base}/og.png" />`,
    `<meta property="og:image:alt" content="GeeBee's: home-cooked Nigerian food, Dublin and Kildare" />`,
    `<meta property="og:locale" content="en_IE" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    page === 'home' ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : '',
    gc ? `<script data-goatcounter="https://${gc}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>` : ''
  ].filter(Boolean).join('\n    ');
  const html = template
    .replace('<!--head-->', head)
    .replace('data-page="home"', `data-page="${page}"`)
    .replace('<!--app-->', render(page));
  fs.writeFileSync(path.join(out, file), html);
}

const pub = PAGES.filter((p) => p !== '404');
fs.writeFileSync(path.join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pub.map((p) => `  <url><loc>${p === 'home' ? base + '/' : `${base}/${FILES[p]}`}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), C.preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
console.log(`Prerendered ${PAGES.length} pages to ${path.relative(process.cwd(), out)}`);

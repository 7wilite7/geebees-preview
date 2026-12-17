export type Page = 'home' | 'catering' | 'story' | 'kildare' | 'terms' | 'privacy' | 'cookies' | '404';

export const FILES: Record<Page, string> = {
  home: 'index.html', catering: 'catering.html', story: 'our-story.html', kildare: 'kildare.html',
  terms: 'terms.html', privacy: 'privacy.html', cookies: 'cookies.html', '404': '404.html'
};
/** Relative links so the site works from any folder (GitHub Pages subpath, /v2/, or a custom domain). */
export const href = (p: Page, hash = '') => (p === 'home' ? './' : `./${FILES[p]}`) + (hash ? `#${hash}` : '');
export const homeHash = (current: Page, hash: string) => (current === 'home' ? `#${hash}` : href('home', hash));

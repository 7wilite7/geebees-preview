import { renderToString } from 'react-dom/server';
import { App } from './App';
import { TITLES } from './pages/Other';
import { C } from './lib/content';
import { FILES, type Page } from './lib/nav';

export const PAGES = Object.keys(FILES) as Page[];
export { FILES, TITLES, C };
export const render = (page: Page) => renderToString(<App page={page} />);

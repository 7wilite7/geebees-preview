import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import type { Page } from './lib/nav';
import './styles.css';

const root = document.getElementById('root')!;
const page = (root.dataset.page || 'home') as Page;
const app = <StrictMode><App page={page} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

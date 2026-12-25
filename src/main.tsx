import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.tsx';
import i18n, { langBase, langFromPath } from './i18n';
import './index.css';

const lang = langFromPath(window.location.pathname);
i18n.changeLanguage(lang);
document.documentElement.lang = lang;
document.documentElement.dir = i18n.dir(lang);

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={langBase(lang) || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive with their content; the dev server and 404 page start empty.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

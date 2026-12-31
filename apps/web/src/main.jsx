import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';
import '@/index.css';

const root = document.getElementById('root');
const app = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

// The build has already written most pages into their HTML file. React then only takes over what is there.
// Everywhere else (npm run dev, the 404 page) it draws the page itself.
if (root.dataset.path === window.location.pathname) hydrateRoot(root, app);
else createRoot(root).render(app);

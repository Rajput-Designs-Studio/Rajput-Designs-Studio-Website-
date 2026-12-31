import React from 'react';
import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

// Turns the page at this address into HTML. Only used while the site is built (tools/build.js).
export const render = (address) => {
  const context = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={address}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet;
  return { html, head: [title, meta, link, script].map(String).join('\n  ') };
};

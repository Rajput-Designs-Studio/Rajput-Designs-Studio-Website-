// Builds the website: node tools/build.js [folder]
//
// Vite makes the scripts and styles. After that, every page gets its own HTML file with its text already in it,
// so Google, AI assistants and link previews can read it without running JavaScript. sitemap.xml and llms.txt
// are made from the same data as the pages. If anything goes wrong the build stops, and nothing goes online.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { packages } from '../src/data/packages.js';
import { projects } from '../src/data/projects.js';
import { fullUrl } from '../src/data/site.js';
import { llmsText } from './generate-llms.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, '../../dist/apps/web');
const serverDir = path.join(root, 'node_modules/.prerender'); // temporary, removed at the end
process.chdir(root);

// Pages for Google: these are also listed in sitemap.xml
const publicPages = ['/', '/portfolio-gallery', '/pricing', '/restaurant-menu-design', '/privacy-policy', ...projects.map(({ id }) => `/project/${id}`)];
const orderPages = packages.flatMap(({ slug }) => [`/order/${slug}`, `/checkout/${slug}`]);

await build({ build: { outDir } });
await build({
  logLevel: 'warn',
  ssr: { noExternal: true },
  build: { ssr: 'src/entry-server.jsx', outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
});

const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
const emptyHead = '<!--page-head-->';
const emptyRoot = '<div id="root"></div>';
if (!template.includes(emptyHead) || !template.includes(emptyRoot)) throw new Error(`index.html must contain ${emptyHead} and ${emptyRoot}`);

const writePage = async (address, fillRoot) => {
  const { head, html } = render(address);
  if (!html.includes('<h1')) throw new Error(`The page ${address} has no <h1>, so it is empty or broken`);

  const file = path.join(outDir, `${address === '/' ? 'index' : address.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, template.replace(emptyHead, () => head).replace(emptyRoot, () => fillRoot(html)));
};

for (const address of [...publicPages, ...orderPages]) {
  await writePage(address, (html) => `<div id="root" data-path="${address}">${html}</div>`);
}
// Vercel shows this page for every address that does not exist
await writePage('/404', (html) => `<div id="root">${html}</div>`);
// What this page shows depends on the package that was ordered, so the browser fills it in
await writePage('/order-received', () => emptyRoot);

await writeFile(
  path.join(outDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPages.map((address) => `  <url><loc>${fullUrl(address)}</loc></url>`).join('\n')}
</urlset>
`,
);
await writeFile(path.join(outDir, 'llms.txt'), llmsText());
await rm(serverDir, { recursive: true });

console.log(`Wrote ${publicPages.length + orderPages.length + 2} pages, sitemap.xml and llms.txt to ${outDir}`);

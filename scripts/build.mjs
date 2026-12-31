// Builds the ten pages into dist/, plus a single-file preview in preview/.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import config, { isLive } from '../site.config.mjs';
import { notFound, pages, photos } from '../src/content.mjs';
import { document, footer, header, main } from '../src/layout.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist/`;
await rm(dist, { recursive: true, force: true });
await mkdir(`${dist}assets`, { recursive: true });

const files = await readdir(`${root}src/images`);
const missing = [];
// Photos are named <name>-<width>.webp, with one <name>.jpg fallback.
const photo = (name, sizes, eager) => {
  const widths = files.map((f) => f.match(new RegExp(`^${name}-(\\d+)\\.webp$`))?.[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
  if (!widths.length) {
    if (!missing.includes(name)) missing.push(name);
    return '';
  }
  const set = widths.map((w) => `/assets/images/${name}-${w}.webp ${w}w`).join(', ');
  return `<picture><source type="image/webp" srcset="${set}" sizes="${sizes}"><img src="/assets/images/${name}.jpg" alt="${photos[name]}" width="1200" height="${name === 'consultation' ? 772 : 800}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
};
const live = isLive(config);
// GitHub's temporary address keeps the site in a folder, such as /restitutioned.
const base = (process.env.BASE_PATH ?? '').replace(/\/+$/, '');
const rebase = (text) => (base ? text
  .replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`)
  .replace(/srcset="([^"]*)"/g, (_, set) => `srcset="${set.replace(/(^|, )\//g, `$1${base}/`)}"`)
  .replace(/url\(\/assets/g, `url(${base}/assets`) : text);
// GitHub Pages cannot send security headers, so the rules travel in the page.
const connect = live ? `'self' ${new URL(config.contactEndpoint).origin}` : "'self'";
const csp = `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src ${connect}; form-action 'self'; base-uri 'none'`;
const ctx = { config, photo, privacy: config.privacy, live, endpoint: config.contactEndpoint, csp };

for (const page of [...pages, notFound]) {
  const file = page.path === '/' ? 'index' : page.path.slice(1);
  await writeFile(`${dist}${file}.html`, rebase(document(page, ctx)));
}
await cp(`${root}src/images`, `${dist}assets/images`, { recursive: true });
await cp(`${root}src/fonts`, `${dist}assets/fonts`, { recursive: true });
await cp(`${root}src/logo-mark.svg`, `${dist}assets/logo-mark.svg`);
await writeFile(`${dist}assets/site.css`, rebase(await readFile(`${root}src/site.css`, 'utf8')));
await cp(`${root}src/scripts/site.js`, `${dist}assets/site.js`);
// The Rxplan demo. frame.js explains why its inline styles are renamed.
await cp(`${root}src/rxplan`, `${dist}assets/rxplan`, { recursive: true });
const app = await readFile(`${root}src/rxplan/app.js`, 'utf8');
await writeFile(`${dist}assets/rxplan/app.js`, app.replaceAll(' style="', ' data-css="'));
await writeFile(`${dist}robots.txt`, config.launched ? `User-agent: *\nAllow: /\nSitemap: ${config.origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
await writeFile(`${dist}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${config.origin}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);

// Single-file preview: same pages, opened from a file with # addresses.
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`;
const largest = (name) => files.filter((f) => f.startsWith(`${name}-`) && f.endsWith('.webp')).sort((a, b) => parseInt(b.slice(name.length + 1)) - parseInt(a.slice(name.length + 1)))[0];
const images = {};
for (const name of Object.keys(photos)) if (largest(name)) images[name] = await dataUri(`${root}src/images/${largest(name)}`, 'image/webp');
let css = await readFile(`${root}src/site.css`, 'utf8');
for (const f of ['source-serif-4', 'source-sans-3']) css = css.replace(`/assets/fonts/${f}.woff2`, await dataUri(`${root}src/fonts/${f}.woff2`, 'font/woff2'));
const offline = (html) => html
  .replace(/<picture>.*?src="\/assets\/images\/([\w-]+)\.jpg"(.*?)<\/picture>/g, (_, n, rest) => `<img data-photo="${n}"${rest}`)
  .replace(/href="\/([^"]*)"/g, 'href="#/$1"');
const router = `(() => {
  const images = ${JSON.stringify(images)};
  const main = document.getElementById('main');
  const show = (first) => {
    if (location.hash === '#main') return main.focus();
    const [path, query] = (location.hash.slice(1) || '/').split('?');
    const page = document.querySelector('template[data-path="' + CSS.escape(path) + '"]') || document.querySelector('template[data-path="/404"]');
    main.replaceChildren(page.content.cloneNode(true));
    main.querySelectorAll('[data-photo]').forEach((i) => { i.src = images[i.dataset.photo]; });
    document.title = page.dataset.title;
    const section = { '/readiness': '/community', '/management': '/community' }[path] || path;
    document.querySelectorAll('#site-nav a').forEach((a) => a.getAttribute('href') === '#' + section ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    closeSiteMenu();
    setUpContactForm(new URLSearchParams(query).get('topic'));
    if (first !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
  };
  addEventListener('hashchange', show);
  show(true);
})();`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
await mkdir(`${root}preview`, { recursive: true });
await writeFile(`${root}preview/RestitutionEd_Preview.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>RestitutionEd™</title><style>${css}</style></head><body>
${offline(header(''))}<main id="main" tabindex="-1"></main>${offline(footer)}
${[...pages, notFound].map((p) => `<template data-path="${p.path}" data-title="${attr(p.title)}">${offline(main(p, { ...ctx, offline: true }))}</template>`).join('\n')}
<script>${await readFile(`${root}src/scripts/site.js`, 'utf8')}</script><script>${router}</script></body></html>
`);
console.log(`Built ${pages.length} pages. Contact form: ${live ? 'live' : 'preview mode'}.${missing.length ? ` Photos still to add: ${missing.join(', ')}.` : ''}`);

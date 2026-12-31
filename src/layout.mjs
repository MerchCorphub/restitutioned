const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const nav = [
  ['/attorney-cle', 'Attorney CLE'],
  ['/community', 'Community Classes'],
  ['/about', 'About'],
  ['/rxplan', 'Rxplan'],
  ['/contact', 'Contact Us'],
];
const section = { '/readiness': '/community', '/management': '/community' };
const mark = '<svg class="mark" width="64" height="50" viewBox="0 0 64 50" aria-hidden="true" focusable="false"><circle cx="32" cy="24" r="14" fill="#ecac2c"/><path d="M2 22Q20 23 32 35Q44 23 62 22V42Q47 38 32 46Q17 38 2 42Z" fill="#00635e" stroke="#fff" stroke-width="2"/><path d="M4 33Q19 33 32 43Q45 33 60 33" fill="none" stroke="#fff" stroke-width="2"/></svg>';

export const header = (path) => `<a class="skip" href="#main">Skip to main content</a>
<header class="site-header">
  <a class="brand" href="/">${mark}<span class="names"><span class="wordmark">Restitution<span class="ed">Ed</span>™</span> <span class="institute">Restitution Education Institute</span> <span class="powered">Powered by Merch Corporation</span></span></a>
  <button id="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav id="site-nav" aria-label="Main"><ul>${nav.map(([h, t]) => {
    const cur = h === path ? ' aria-current="page"' : section[path] === h ? ' aria-current="true"' : '';
    return `<li><a href="${h}"${cur}>${t}</a></li>`;
  }).join('')}</ul></nav>
</header>`;

export const footer = `<footer class="site-footer">
  <p>RestitutionEd™ • RestitutionEd.com<br>Restitution Education Institute<br>Powered by Merch Corporation</p>
  <nav aria-label="Footer"><ul><li><a href="/partners">Churches &amp; sponsors</a></li><li><a href="/privacy">Privacy &amp; disclosures</a></li><li><a href="/contact">Contact</a></li></ul></nav>
  <p>Education only. No legal advice.</p>
</footer>`;

export const main = (page, ctx) => {
  if (page.home || page.app) return page.body(ctx);
  const { tag, h1, text, photo, action } = page.lead;
  const img = photo ? ctx.photo(photo, '(max-width:900px) 100vw, 46vw', true) : '';
  return `<div class="page-lead${img ? ' has-photo' : ''}"><div class="lead-copy"><p class="tag">${tag}</p><h1>${h1}</h1><p class="lead">${text}</p>${action}</div>${img ? `<div class="lead-photo">${img}</div>` : ''}</div>
<div class="content">${page.body(ctx)}</div>`;
};

export const document = (page, ctx) => {
  const url = ctx.config.origin + (page.path === '/' ? '/' : page.path);
  const index = ctx.config.launched && !page.hidden;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${ctx.csp}${page.app ? "; frame-src 'self'" : ''}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${index ? '' : '<meta name="robots" content="noindex">\n'}${page.hidden ? '' : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="RestitutionEd™">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ctx.config.origin}/assets/images/share.jpg">
<meta name="twitter:card" content="summary_large_image">
`}<meta name="theme-color" content="#102637">
<link rel="icon" href="/assets/logo-mark.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/site.js" defer></script>
</head>
<body${page.app ? ' class="app-page"' : ''}>
${header(page.path)}
<main id="main" tabindex="-1">${main(page, ctx)}</main>
${page.app ? '' : footer}
</body>
</html>
`;
};

// Local preview only. Serves dist/ the way the live host will.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
};

export const createPreview = () => createServer(async (req, res) => {
  const headers = Object.fromEntries((await readFile(`${dist}/_headers`, 'utf8')).split('\n').slice(1).filter(Boolean)
    .map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
  let path = '/404';
  try { path = decodeURIComponent(req.url.split('?')[0]); } catch { /* shown as not found */ }
  const file = resolve(`${dist}${path === '/' ? '/index.html' : extname(path) ? path : `${path}.html`}`);
  const ok = path !== '/404' && file.startsWith(dist + sep) && !file.includes('\0') && (await stat(file).catch(() => null))?.isFile();
  const target = ok ? file : `${dist}/404.html`;
  res.writeHead(ok ? 200 : 404, { ...headers, 'Content-Type': types[extname(target)] || 'application/octet-stream' });
  res.end(await readFile(target));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8080);
  createPreview().listen(port, '127.0.0.1', () => console.log(`Preview at http://localhost:${port}`));
}

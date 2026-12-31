import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import config, { isLive } from '../site.config.mjs';
import { createPreview } from '../scripts/preview.mjs';
import { pages, topics } from '../src/content.mjs';
import { createHandler, validate } from '../supabase/functions/contact/handler.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
let server;
let base;
before(async () => {
  server = createPreview();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('ten pages load directly with unique titles, descriptions and one h1', async () => {
  assert.equal(pages.length, 10);
  const seen = new Set();
  for (const p of pages) {
    const res = await fetch(base + p.path);
    assert.equal(res.status, 200, p.path);
    const html = await res.text();
    assert.equal(html.match(/<h1/g).length, 1, p.path);
    for (const re of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/, /rel="canonical" href="(.*?)"/]) {
      const v = html.match(re)[1];
      assert.ok(!seen.has(v), v);
      seen.add(v);
    }
  }
});

test('every internal link and asset resolves, and unknown pages give 404', async () => {
  const urls = new Set();
  for (const p of pages) {
    const html = await (await fetch(base + p.path)).text();
    for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) urls.add(m[1]);
    for (const m of html.matchAll(/srcset="([^"]*)"/g)) m[1].split(', ').forEach((s) => urls.add(s.split(' ')[0]));
  }
  for (const u of urls) assert.equal((await fetch(base + u)).status, 200, u);
  for (const u of ['/nope', '/%2e%2e/package.json', '/%00', '/%E0%A4%A']) assert.equal((await fetch(base + u)).status, 404, u);
});

test('pages carry the security rules and stay out of search until launch', async () => {
  const html = await (await fetch(base)).text();
  assert.match(html, /http-equiv="Content-Security-Policy" content="default-src 'none'/);
  assert.equal(html.includes('content="noindex"'), !config.launched);
});

test('the Rxplan demo is framed only on its page and works under the site rules', async () => {
  const framed = [];
  for (const p of pages) if ((await (await fetch(base + p.path)).text()).includes("frame-src 'self'")) framed.push(p.path);
  assert.deepEqual(framed, ['/rxplan']);
  const at = `${base}/assets/rxplan/`;
  const html = await (await fetch(`${at}index.html`)).text();
  for (const [, file] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) assert.equal((await fetch(at + file)).status, 200, file);
  assert.equal((await fetch(`${at}figtree.woff2`)).status, 200);
  assert.doesNotMatch(html + await (await fetch(`${at}app.js`)).text(), /\sstyle="|https?:/);
});

test('the form goes live only with a database address and complete contact details', () => {
  const privacy = Object.fromEntries(Object.keys(config.privacy).map((k) => [k, 'Confirmed']));
  const contactEndpoint = 'https://example.supabase.co/functions/v1/contact';
  assert.equal(isLive({ contactEndpoint: '', privacy }), false);
  assert.equal(isLive({ contactEndpoint, privacy: { ...privacy, contactEmail: '' } }), false);
  assert.equal(isLive({ contactEndpoint, privacy }), true);
});

const good = { topic: 'cle', email: 'person@example.org', consent: true };
const ask = (handler, body, origin = 'https://restitutioned.com') => handler(new Request('https://x.test', {
  method: 'POST', headers: { origin }, body: typeof body === 'string' ? body : JSON.stringify(body),
}));

test('the site, the function and the database accept the same topics', async () => {
  const sql = await read('supabase/migrations/20261226000001_contact_requests.sql');
  for (const [t] of topics) {
    assert.equal(validate({ ...good, topic: t }).topic, t);
    assert.ok(sql.includes(`'${t}'`), t);
  }
});

test('the function refuses bad requests without touching the database', async () => {
  const h = createHandler({ url: 'https://db.test', key: 'k', send: () => assert.fail('must not save') });
  for (const b of [{}, null, [], { ...good, topic: 'constructor' }, { ...good, email: 'x' }, { ...good, email: 'a@b.co\nBcc: c@d.co' }, { ...good, consent: 'yes' }]) assert.equal((await ask(h, b)).status, 422);
  assert.equal((await ask(h, 'not json')).status, 400);
  assert.equal((await ask(h, 'x'.repeat(5000))).status, 413);
  assert.equal((await ask(h, good, 'https://evil.example')).status, 403);
  assert.equal((await h(new Request('https://x.test'))).status, 405);
});

test('the function reports success only when the database confirms', async () => {
  const cases = [
    [async () => Response.json('saved'), 200, 'saved'],
    [async () => Response.json('busy'), 429, 'error'],
    [async () => new Response('no', { status: 500 }), 502, 'error'],
    [async () => Response.json(null), 502, 'error'],
    [async () => { throw new Error('offline'); }, 502, 'error'],
  ];
  for (const [send, status, result] of cases) {
    const r = await ask(createHandler({ url: 'https://db.test', key: 'k', send }), good);
    assert.equal(r.status, status);
    assert.equal((await r.json()).result, result);
  }
});

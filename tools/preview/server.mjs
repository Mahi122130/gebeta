// Shows every design live, side by side. For your own review only, not needed online.
// Each phone has its own port, so each one keeps its own saved data.
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { PEOPLE } from './people.js';

const root = fileURLToPath(new URL('../../', import.meta.url)), PORT = 5600;
const vite = await createServer({ root, base: '/', appType: 'custom', server: { middlewareMode: true } });
const send = (res, body) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(body); };
const page = async (res, url, file) => send(res, await vite.transformIndexHtml(url, await readFile(root + file, 'utf8')));

// Opens a phone already set up as one of the sample people.
function demo(res, person, query) {
  const lang = query.get('lang') === 'am' ? 'am' : 'en', fast = query.get('fast');
  const fasting = { 1: 'orthodox', 2: 'ramadan' }[fast] || 'none';
  const saved = JSON.stringify({ app: 'gebeta', v: 1, profile: { ...person, fasting }, set: { lang, eth: lang === 'am' }, days: {} });
  send(res, `<script>localStorage.gebeta=${JSON.stringify(saved)};location.replace('/')</script>`);
}

const serve = (port, person) => http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  vite.middlewares(req, res, async () => {
    try {
      if (person && url.pathname === '/demo') return demo(res, person, url.searchParams);
      if (url.pathname === '/') return await page(res, req.url, person ? 'index.html' : 'tools/preview/index.html');
      res.writeHead(404); res.end();
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  });
}).listen(port, 'localhost');

serve(PORT);
PEOPLE.forEach((x, i) => serve(PORT + 1 + i, x.p));
console.log(`Preview is running. Open http://localhost:${PORT}\nPress Ctrl+C to stop.`);

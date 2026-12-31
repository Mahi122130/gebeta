// Gebeta online helper: wakes a phone at the times it asked for. Runs on Cloudflare's free plan.
// It stores only the phone's anonymous push address and a list of times. No name, age, weight or meals.
import { DurableObject } from 'cloudflare:workers';

const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const text = o => b64(new TextEncoder().encode(JSON.stringify(o)));
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store' } });
const HOSTS = [/^fcm\.googleapis\.com$/, /^jmt17\.google\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/, /\.push\.apple\.com$/];
const DAY = 86400000;

function validEndpoint(e) {
  if (typeof e !== 'string' || e.length > 1500) return false;
  try { const u = new URL(e); return u.protocol === 'https:' && !u.port && !u.username && HOSTS.some(h => h.test(u.hostname)); } catch { return false; }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const keys = env.KEYS.get(env.KEYS.idFromName('main'));
    if (url.pathname === '/api/key' && req.method === 'GET') return json({ key: (await keys.pair()).pub });
    if (url.pathname !== '/api/remind' || req.method !== 'POST') return json({ error: 'not found' }, 404);
    if (req.headers.get('Origin') !== url.origin) return json({ error: 'forbidden' }, 403);
    const raw = await req.text(); if (raw.length > 8000) return json({ error: 'too large' }, 413);
    let b; try { b = JSON.parse(raw); } catch { return json({ error: 'bad request' }, 400); }
    if (!validEndpoint(b?.endpoint) || !Array.isArray(b.times)) return json({ error: 'bad request' }, 400);
    const now = Date.now(), times = [...new Set(b.times.slice(0, 260).filter(t => Number.isSafeInteger(t) && t > now && t < now + 32 * DAY))].sort((x, y) => x - y);
    const phone = env.PHONES.get(env.PHONES.idFromName(b.endpoint));
    if (times.length) await phone.plan(b.endpoint, times, await keys.pair(), url.origin); else await phone.stop();
    return json({ ok: true, count: times.length });
  },
};

// Makes the signing key once, so there is no secret to set up or copy.
export class Keys extends DurableObject {
  async pair() {
    return await this.ctx.blockConcurrencyWhile(async () => {
      let p = await this.ctx.storage.get('p');
      if (!p) {
        const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
        p = { pub: b64(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) };
        await this.ctx.storage.put('p', p);
      }
      return p;
    });
  }
}

// One small object per phone, asleep until its next reminder.
export class Phone extends DurableObject {
  async plan(endpoint, times, keys, site) { await this.ctx.storage.put('d', { endpoint, times, keys, site }); await this.ctx.storage.setAlarm(times[0]); }
  async stop() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async alarm() {
    const d = await this.ctx.storage.get('d'); if (!d) return;
    const status = await this.push(d);
    if (status === 404 || status === 410) return this.stop(); // the person removed the app or switched reminders off
    if (status === 429 || status >= 500) throw new Error('push service busy'); // Cloudflare tries again by itself
    if (status >= 400) console.error('push refused', status); // shows in the Cloudflare logs
    const next = d.times.find(t => t > Date.now() + 5000);
    if (next) await this.ctx.storage.setAlarm(next); else await this.stop();
  }
  async push({ endpoint, keys, site }) {
    const head = `${text({ typ: 'JWT', alg: 'ES256' })}.${text({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: site.startsWith('https:') ? site : 'https://example.com' })}`;
    const k = await crypto.subtle.importKey('jwk', keys.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const sig = b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, new TextEncoder().encode(head)));
    // Empty message: the phone already knows what each time means.
    const r = await fetch(endpoint, { method: 'POST', headers: { Authorization: `vapid t=${head}.${sig}, k=${keys.pub}`, TTL: '7200', Urgency: 'high' } });
    // For the Cloudflare logs: which service, and what it did with the push. Nothing about the person.
    console.log('push', new URL(endpoint).hostname.split('.').slice(-2).join('.'), r.status, r.headers.get('x-wns-status') || '', r.headers.get('x-wns-deviceconnectionstatus') || '');
    return r.status;
  }
}

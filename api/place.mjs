// Runs on Vercel. Turns a short Google Maps link into a position by following Google's own redirects, and visits no other site.
const START = /^https:\/\/(maps\.app\.goo\.gl\/[\w-]+|goo\.gl\/maps\/[\w-]+)(\?[\w=&.%-]*)?$/, HOSTS = /^(maps\.app\.goo\.gl|goo\.gl|(www|maps)\.google\.(com|co\.in))$/;
const FORMS = [/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /[?&](?:q|query|destination|daddr|ll|center)=(?:loc:)?(-?\d+\.\d+)(?:,|%2C)(?:\+|%20|\s)*(-?\d+\.\d+)/i, /\/maps\/(?:search|place)\/(-?\d+\.\d+),(?:\+|%20)*(-?\d+\.\d+)/, /@(-?\d+\.\d+),(-?\d+\.\d+)/];
const read = s => { for (const f of FORMS) { const m = s.match(f); if (m) return { lat: +m[1], lng: +m[2] }; } return null; };
export default async (req, res) => {
  res.setHeader('access-control-allow-origin', '*'); res.setHeader('cache-control', 'public, max-age=86400');
  let u = String(req.query.u || ''); if (!START.test(u)) return res.status(400).json({ error: 'not a short Google Maps link' });
  try {
    for (let i = 0; i < 6; i++) {
      const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(6000) }), to = r.headers.get('location');
      if (!to) break; const next = new URL(to, u); if (next.protocol !== 'https:' || !HOSTS.test(next.hostname)) break; u = next.href;
      const p = read(u); if (p) return res.status(200).json(p);
    }
  } catch { }
  res.setHeader('cache-control', 'no-store'); return res.status(404).json({ error: 'no position in this link' });
};

const V = "pp-ed6ef544", PAGES = ["./", "driver.html"], MORE = ["devanagari-17", "gurmukhi-13", "latin-11"].map((f) => `fonts/anek-${f}.woff2`).concat("banner.webp?v=2", "poster.webp?v=3", "poster-s.webp", "vendor/leaflet.css", "vendor/leaflet.js");
const keep = async () => {
  const c = await caches.open(V), files = new Set(MORE);
  await Promise.all(PAGES.map(async (u) => {
    const r = await fetch(u, { cache: "no-cache" });
    if (!r.ok) return;
    await c.put(new URL(u, location), r.clone());
    for (const m of (await r.text()).matchAll(/(?:src|href)="((?:vendor\/)?[\w.-]+\.(?:js|css)(?:\?v=\w+)?)"/g)) files.add(m[1]);
  }));
  await Promise.all([...files].map((u) => c.add(u).catch(() => {
  })));
};
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(keep().catch(() => {
  }));
});
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x !== "pp-map-1").map((x) => caches.delete(x)))).then(() => self.clients.claim())));
const put = async (name, q, r) => {
  if (r.ok && r.status === 200) (await caches.open(name)).put(q, r.clone()).catch(() => {
  });
  return r;
};
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || q.headers.has("range")) return;
  if (u.origin !== location.origin || /\/(api|media)\//.test(u.pathname)) return;
  if (q.mode === "navigate") {
    const page = u.origin + u.pathname.replace(/\/driver$/, "/driver.html");
    return e.respondWith((async () => {
      const net = fetch(q).then((r) => put(V, page, r)), old = await caches.match(page);
      if (!old) return net;
      net.catch(() => {
      });
      return Promise.race([net.catch(() => old), new Promise((ok) => setTimeout(() => ok(old), 2500))]);
    })());
  }
  if (/\/map\//.test(u.pathname)) return e.respondWith(caches.match(q).then((h) => h || fetch(q).then((r) => put("pp-map-1", q, r))));
  if (u.searchParams.has("v") || /\/(vendor|fonts)\//.test(u.pathname)) return e.respondWith(caches.match(q).then((h) => h || fetch(q).then((r) => put(V, q, r))));
  e.respondWith(fetch(q).then((r) => put(V, q, r)).catch(async (x) => {
    const h = await caches.match(q);
    if (h) return h;
    throw x;
  }));
});

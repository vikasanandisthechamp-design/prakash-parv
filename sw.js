const V = "pp-cedfd21f", KEEP = ["./", "driver.html"];
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then((c) => Promise.all(KEEP.map((u) => c.add(u).catch(() => {
  })))));
});
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== V && x !== "pp-fonts").map((x) => caches.delete(x)))).then(() => self.clients.claim())));
const put = async (name, q, r) => {
  if (r.ok && r.status === 200) (await caches.open(name)).put(q, r.clone()).catch(() => {
  });
  return r;
};
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || q.headers.has("range")) return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) return e.respondWith(caches.match(q).then((h) => h || fetch(q).then((r) => put("pp-fonts", q, r))));
  if (u.origin !== location.origin || /\/(api|media)\//.test(u.pathname)) return;
  if (q.mode === "navigate") {
    const page = u.origin + u.pathname;
    return e.respondWith((async () => {
      const net = fetch(q).then((r) => put(V, page, r)), old = await caches.match(page);
      if (!old) return net;
      net.catch(() => {
      });
      return Promise.race([net.catch(() => old), new Promise((ok) => setTimeout(() => ok(old), 4e3))]);
    })());
  }
  if (u.searchParams.has("v") || /\/vendor\//.test(u.pathname)) return e.respondWith(caches.match(q).then((h) => h || fetch(q).then((r) => put(V, q, r))));
  e.respondWith(fetch(q).then((r) => put(V, q, r)).catch(async (x) => {
    const h = await caches.match(q);
    if (h) return h;
    throw x;
  }));
});

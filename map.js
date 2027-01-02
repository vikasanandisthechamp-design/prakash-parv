"use strict";
const live = {
  el: null,
  map: null,
  loading: null,
  marks: {},
  key: "",
  onclick: null,
  load() {
    return this.loading || (this.loading = window.L ? Promise.resolve() : new Promise((ok, no) => {
      const c = document.createElement("link");
      c.rel = "stylesheet";
      c.href = "vendor/leaflet.css";
      document.head.append(c);
      const s = document.createElement("script");
      s.src = "vendor/leaflet.js";
      s.onload = ok;
      s.onerror = () => {
        this.loading = null;
        no();
      };
      document.head.append(s);
    }));
  },
  // points: [{ id, lat, lng, kind, text, radius }]. The view is fitted again only when `key` changes, so it never fights the user's finger.
  async show(el, key, points) {
    var _a;
    this.want = [key, points];
    points = points.filter((p) => p.lat != null && p.lng != null);
    if (!points.length) return this.hide(el);
    try {
      await this.load();
    } catch (e) {
      return;
    }
    if (this.want[0] !== key || !this.want[1].length) return;
    el.hidden = false;
    this.el0 = el;
    if (!this.map) {
      this.map = L.map(el, { zoomControl: true, attributionControl: true, fadeAnimation: false }).setView([points[0].lat, points[0].lng], 15);
      this.map.attributionControl.setPrefix("");
      const T = L.tileLayer(CONFIG.tiles, { maxZoom: 19, maxNativeZoom: 16, attribution: CONFIG.tilesCredit, keepBuffer: 4, updateWhenIdle: false });
      const far = T.getTileUrl;
      T.getTileUrl = (c) => {
        const r = OWN[c.z];
        return r && c.x >= r[0] && c.x <= r[1] && c.y >= r[2] && c.y <= r[3] ? `map/${c.z}/${c.x}/${c.y}.webp` : far.call(T, c);
      };
      T.on("tileerror", (e) => {
        const k = e.tile, n = k.tries = (k.tries || 0) + 1, u = T.getTileUrl(e.coords);
        if (n < 5) setTimeout(() => {
          if (k.isConnected) k.src = u + (n > 1 ? "?r=" + n : "");
        }, 900 * n);
      });
      T.addTo(this.map);
      if (window.ResizeObserver) new ResizeObserver(() => {
        if (!el.offsetHeight || this.size === el.offsetWidth + "x" + el.offsetHeight) return;
        this.map.invalidateSize({ animate: false });
        this.fit();
      }).observe(el);
      this.map.on("click", (e) => {
        var _a2;
        return (_a2 = this.onclick) == null ? void 0 : _a2.call(this, e.latlng);
      });
    }
    const seen = /* @__PURE__ */ new Set();
    for (const p of points) {
      seen.add(p.id);
      let m = this.marks[p.id];
      const at = [p.lat, p.lng], look = p.kind + "|" + p.text + "|" + (p.radius || "");
      if (m && m.look !== look) {
        this.drop(p.id);
        m = null;
      }
      if (!m) {
        m = this.marks[p.id] = { look, pin: L.marker(at, { keyboard: false, zIndexOffset: p.kind === "auto" ? 1e3 : 0, icon: L.divIcon({ className: "pin " + p.kind, iconSize: null, html: String(html`<i>${p.kind === "auto" ? new Safe(AUTO) : ""}</i>${p.text ? html`<b>${p.text}</b>` : ""}`) }) }).addTo(this.map) };
        if (p.radius) m.ring = L.circle(at, { radius: p.radius, color: "#14743c", weight: 2, fillOpacity: 0.12, interactive: false }).addTo(this.map);
      } else if (!m.pin.getLatLng().equals(at)) {
        const e = m.pin.getElement();
        e.classList.add("glide");
        clearTimeout(m.stop);
        m.stop = setTimeout(() => e.classList.remove("glide"), DEMO ? 1700 : 4400);
        m.pin.setLatLng(at);
        (_a = m.ring) == null ? void 0 : _a.setLatLng(at);
      }
    }
    for (const id of Object.keys(this.marks)) if (!seen.has(id)) this.drop(id);
    const auto = points.find((p) => p.kind === "auto"), lost = auto && key === this.key && !this.map.getBounds().contains([auto.lat, auto.lng]);
    if (key !== this.key || lost) {
      this.key = key;
      this.all = points;
      this.map.invalidateSize();
      this.fit();
    }
  },
  fit() {
    var _a, _b;
    this.size = ((_a = this.el0) == null ? void 0 : _a.offsetWidth) + "x" + ((_b = this.el0) == null ? void 0 : _b.offsetHeight);
    if (this.all && this.map.getSize().y) this.map.fitBounds(L.latLngBounds(this.all.map((p) => [p.lat, p.lng])), { paddingTopLeft: [95, 44], paddingBottomRight: [95, 58], maxZoom: 16, animate: false });
  },
  // Fetches the map around a place before it is shown, while the passenger waits for a driver.
  warm(p) {
    const k = p.lat + "," + p.lng;
    if (p.lat == null || this.warmed === k) return;
    this.warmed = k;
    this.load().catch(() => {
    });
    for (const z of [15, 16]) {
      const n = 2 ** z, x = Math.floor((p.lng + 180) / 360 * n), y = Math.floor((1 - Math.asinh(Math.tan(p.lat * Math.PI / 180)) / Math.PI) / 2 * n), r = OWN[z];
      for (let i = x - 1; i <= x + 1; i++) for (let j = y - 1; j <= y + 1; j++) if (i >= r[0] && i <= r[1] && j >= r[2] && j <= r[3]) new Image().src = `map/${z}/${i}/${j}.webp`;
    }
  },
  // Where the e-rickshaw has already been on this leg.
  track(key, p) {
    const k = this.trail || (this.trail = { key: "", at: [] });
    if (k.key !== key) {
      k.key = key;
      k.at = [];
    }
    if (p.lat == null) return;
    const l = k.at[k.at.length - 1];
    if (!l || l[0] !== p.lat || l[1] !== p.lng) k.at.push([p.lat, p.lng]);
    if (this.map) {
      this.path || (this.path = L.polyline([], { color: "#f26a00", weight: 5, opacity: 0.8, interactive: false }).addTo(this.map));
      this.path.setLatLngs(k.at.slice(0, -1));
    }
  },
  drop(id) {
    var _a;
    this.marks[id].pin.remove();
    (_a = this.marks[id].ring) == null ? void 0 : _a.remove();
    delete this.marks[id];
  },
  hide(el) {
    this.want = ["", []];
    this.key = "";
    el.hidden = true;
  }
};
const OWN = { 12: [3015, 3018, 1745, 1747], 13: [6031, 6037, 3491, 3494], 14: [12067, 12073, 6984, 6988], 15: [24134, 24147, 13969, 13976], 16: [48269, 48294, 27938, 27952] };
const AUTO = '<svg viewBox="0 0 60 50" width="50" height="42"><path d="M7 14Q8 5 17 5H42Q47 5 49 10L52 20" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/><path d="M4 27H54L57 39H4Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M6 15Q7 5 17 5H42Q47 5 49 11L50 15Z" fill="#f57c00"/><path d="M9 14V30M27 14V30M49 14L54 30" stroke="#141a3a" stroke-width="2.600"/><path d="M4 28H28V33H40L42 28H54L57 38H4Z" fill="#0f7045"/><path d="M4 33.500H57" stroke="#f0b74a" stroke-width="2"/><circle cx="14" cy="40" r="6.500" fill="#141a3a"/><circle cx="14" cy="40" r="2.400" fill="#fff"/><circle cx="48" cy="40" r="6.500" fill="#141a3a"/><circle cx="48" cy="40" r="2.400" fill="#fff"/></svg>';

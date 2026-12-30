"use strict";
const sim = !DEMO ? null : {
  on: store.get("sim") !== false,
  n: store.get("n") || 1,
  legs: {},
  a: null,
  z: null,
  start: null,
  ride: null,
  real: geo.start.bind(geo),
  fresh: geo.fresh.bind(geo),
  halt: geo.stop.bind(geo),
  setup(info) {
    if (this.a) return;
    const at = (k) => {
      const s = info.stops.find((x) => x[k]);
      return { lat: s.lat, lng: s.lng };
    };
    this.a = at("pickup");
    this.z = at("drop");
    const away = metres(this.a, { lat: 25.60015, lng: 85.23263 }) < 60 ? { lat: 25.595, lng: 85.24 } : { lat: this.a.lat - 6e-3, lng: this.a.lng + 9e-3 }, far = [1, 0.6, 1.4, 0.3, 1.75][this.n - 1];
    this.start = store.get("last") || { lat: this.a.lat + (away.lat - this.a.lat) * far, lng: this.a.lng + (away.lng - this.a.lng) * far };
    this.road("in", this.start, this.a);
    this.road("out", this.a, this.z);
    this.take();
  },
  // The road between two points, from OpenStreetMap's demonstration router; a gentle curve if that is not reachable.
  async road(k, p, q) {
    const n = 40, bend = 0.12;
    this.legs[k] = this.measure(Array.from({ length: n + 1 }, (_, i) => {
      const f = i / n, s = Math.sin(f * Math.PI) * bend;
      return [p.lat + (q.lat - p.lat) * f + (q.lng - p.lng) * s, p.lng + (q.lng - p.lng) * f - (q.lat - p.lat) * s];
    }));
    try {
      const c = new AbortController();
      setTimeout(() => c.abort(), 6e3);
      const j = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${p.lng.toFixed(5)},${p.lat.toFixed(5)};${q.lng.toFixed(5)},${q.lat.toFixed(5)}?overview=full&geometries=geojson`, { signal: c.signal, referrerPolicy: "no-referrer" })).json();
      const w = j.routes[0];
      if (w && w.distance < 6e3) this.legs[k] = this.measure([[p.lat, p.lng], ...w.geometry.coordinates.map((x) => [x[1], x[0]]), [q.lat, q.lng]]);
    } catch (e) {
    }
  },
  measure(p) {
    let d = 0;
    const l = [0];
    for (let i = 1; i < p.length; i++) l.push(d += metres({ lat: p[i - 1][0], lng: p[i - 1][1] }, { lat: p[i][0], lng: p[i][1] }));
    return { p, l, d };
  },
  along(leg, f) {
    const t2 = Math.max(0, Math.min(1, f)) * leg.d;
    let i = 1;
    while (i < leg.l.length - 1 && leg.l[i] < t2) i++;
    const s = (t2 - leg.l[i - 1]) / (leg.l[i] - leg.l[i - 1] || 1), [a, b] = [leg.p[i - 1], leg.p[i]];
    return { lat: a[0] + (b[0] - a[0]) * s, lng: a[1] + (b[1] - a[1]) * s };
  },
  follow(v) {
    var _a;
    const b = v.booking, was = (_a = this.ride) == null ? void 0 : _a.status;
    if (this.ride && !b) {
      this.start = this.where();
      store.set("last", this.start);
      this.legs.in && this.road("in", this.start, this.a);
    }
    this.ride = b;
    if ((b == null ? void 0 : b.status) === "onboard" && this.board !== b.id) {
      this.board = b.id;
      const k = "board" + b.id;
      this.t0 = store.get(k) || (was === "onboard" ? this.t0 : now());
      store.set(k, this.t0);
    }
  },
  where() {
    const b = this.ride;
    if (!this.a) return null;
    if (!b || b.status === "offered") return this.start;
    if (b.status === "accepted") return this.along(this.legs.in, (now() - Date.parse(b.accepted_at) - 1500) / 55e3);
    if (b.status === "arrived") return this.a;
    return this.along(this.legs.out, (now() - this.t0 - 1500) / 45e3);
  },
  step() {
    const p = this.where();
    if (p) {
      geo.pos = { ...p, acc: 8, at: Date.now() };
      geo.state = "on";
    }
    return geo.pos;
  },
  take() {
    clearInterval(this.timer);
    if (this.on) {
      this.halt();
      geo.start = () => {
      };
      geo.stop = () => {
      };
      geo.fresh = async () => this.step();
      this.step();
      this.timer = setInterval(() => {
        this.step();
        if (me == null ? void 0 : me.booking) draw();
      }, 1e3);
    } else {
      geo.pos = null;
      geo.start = this.real;
      geo.stop = this.halt;
      geo.fresh = this.fresh;
      geo.start();
    }
  },
  toggle() {
    this.on = !this.on;
    store.set("sim", this.on);
    this.take();
  },
  bar() {
    const p = this.where();
    return html`${this.on && p && !this.ride ? html`<p class="hint">${t("sim_dist", { n: this.n, m: Math.round(metres(p, this.a) / 10) * 10 })}</p>` : ""}<div class="simbar"><span>${t(this.on ? "sim_on" : "sim_off")}</span><button class="btn small" data-do="sim">${t(this.on ? "sim_real" : "sim_fake")}</button></div>`;
  }
};
window.sim = sim;

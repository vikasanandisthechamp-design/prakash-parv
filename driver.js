"use strict";
var _a;
let info = null, me = null, token = store.get("driver"), audio = null, lock = null, skew = 0, rung = 0, ending = false, said = null, gone = false;
let fresh = !store.get("known"), browser = false, joinCode = ((_a = location.hash.toUpperCase().match(/^#JOIN-([0-9A-F]{6,12})$/)) == null ? void 0 : _a[1]) || "";
if (joinCode) {
  fresh = true;
  history.replaceState(null, "", location.pathname);
}
document.documentElement.style.overflowAnchor = "none";
const stop = (id) => info.stops.find((s) => s.id === id), label = (x) => x ? x[lang] : "";
const now = () => Date.now() + skew;
onError = (e) => {
  if (e.key === "signed_out") {
    token = null;
    me = null;
    store.set("driver", null);
    hush();
    draw();
  } else toast(errText(e));
};
function ringing() {
  const b = asked();
  if (!b) return hush();
  if (Date.now() - rung < 2400) return;
  rung = Date.now();
  ring();
  const id = b.id + b.offered_at;
  if (said === id || !window.speechSynthesis || !info) return;
  said = id;
  say("say_ride", (l) => ({ a: stop(b.from)[l], b: stop(b.to)[l] }));
}
function say(key, words = () => ({})) {
  try {
    const V = speechSynthesis.getVoices(), has = (l2) => V.some((v) => v.lang.startsWith(l2)), l = lang === "pa" && !has("pa") ? "hi" : lang, w = words(l), u = new SpeechSynthesisUtterance(T[key][LANGS.indexOf(l)].replace(/\{(\w)\}/g, (_, x) => w[x]));
    u.lang = l + "-IN";
    u.rate = 0.95;
    speechSynthesis.speak(u);
  } catch (e) {
  }
}
function hush() {
  var _a2, _b;
  rung = 0;
  try {
    if ((_a2 = window.speechSynthesis) == null ? void 0 : _a2.speaking) speechSynthesis.cancel();
    (_b = navigator.vibrate) == null ? void 0 : _b.call(navigator, 0);
  } catch (e) {
  }
}
function ring() {
  var _a2;
  try {
    (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, [500, 200, 500, 200, 500]);
  } catch (e) {
  }
  if (!audio) return;
  for (let i = 0; i < 6; i++) {
    const o = audio.createOscillator(), g = audio.createGain(), s = audio.currentTime + i * 0.35;
    o.frequency.value = i % 2 ? 880 : 660;
    g.gain.setValueAtTime(0.5, s);
    g.gain.exponentialRampToValueAtTime(0.01, s + 0.3);
    o.connect(g).connect(audio.destination);
    o.start(s);
    o.stop(s + 0.3);
  }
}
async function wake() {
  var _a2;
  try {
    audio || (audio = new AudioContext());
    audio.resume();
  } catch (e) {
  }
  try {
    if (!lock || lock.released) lock = await ((_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen"));
  } catch (e) {
  }
}
const here = () => geo.pos && Date.now() - geo.pos.at < 6e4 ? { lat: geo.pos.lat, lng: geo.pos.lng } : { lat: null, lng: null };
const groups = (v) => (v == null ? void 0 : v.groups) || [], asked = () => (me == null ? void 0 : me.offer) || null, people = (l) => l.reduce((n, x) => n + x.party, 0);
function later(b, G) {
  var _a2;
  const S = ((_a2 = info.routes.find((r) => r.id === b.route)) == null ? void 0 : _a2.stops) || [], dir = Math.sign(S.indexOf(b.to) - S.indexOf(b.from)), M = /* @__PURE__ */ new Map(), add = (id, k, n) => {
    const h = M.get(id) || { up: 0, down: 0 };
    h[k] += n;
    M.set(id, h);
  };
  for (const x of G) {
    if (x.status !== "onboard" && x.from !== b.from) add(x.from, "up", x.party);
    if (!(b.status === "onboard" && x.status === "onboard" && x.to === b.to)) add(x.to, "down", x.party);
  }
  return [...M].sort(([x], [y]) => (S.indexOf(x) - S.indexOf(y)) * dir);
}
function set(v) {
  var _a2, _b, _c, _d;
  if (v.error) throw Object.assign(new Error(v.error), { key: v.error });
  const old = groups(me), cur = groups(v), had = ((_a2 = asked()) == null ? void 0 : _a2.id) || ((_b = groups(me)[0]) == null ? void 0 : _b.status), waited = me == null ? void 0 : me.pending;
  me = v;
  if (waited && !v.pending) {
    chime();
    toast(t("approved"), false);
  }
  skew = Date.parse(v.now) - Date.now();
  if (v.on_duty || v.booking) geo.start();
  else geo.stop();
  const lost = ending ? [] : old.filter((x) => !cur.some((y) => y.id === x.id));
  if (lost.some((x) => x.status === "onboard")) {
    chime();
    toast(t("closed_by_p"), false);
  }
  if (lost.some((x) => ["accepted", "arrived"].includes(x.status))) {
    if (cur.length) {
      chime();
      toast(t("left_one"));
    } else {
      gone = true;
      ring();
      say("gone");
    }
  }
  if (cur.length) gone = false;
  if (window.sim) sim.follow(v, stop);
  ringing();
  draw();
  if (had !== (((_c = asked()) == null ? void 0 : _c.id) || ((_d = cur[0]) == null ? void 0 : _d.status))) scrollTo({ top: 0 });
}
const leg = (k, s, d) => html`<div class="leg"><small>${t(k)}</small><b>${label(s)}</b>${d != null ? html`<span>${t("away", { d: far(d) })}</span>` : ""}</div>`;
function stages(first) {
  const el = $("#stages"), at = first || !token ? 0 : (me == null ? void 0 : me.pending) ? 1 : 2;
  el.hidden = !!DEMO || !!(me == null ? void 0 : me.booking) || !!(me == null ? void 0 : me.on_duty) || !token && !fresh || !!token && !me || (me == null ? void 0 : me.done) > 0;
  put(el, html`${["g_reg", ...joinCode ? [] : ["g_ok"], "g_duty"].map((k, i, l) => {
    const n = joinCode && i ? 2 : i;
    return html`<li class="${n < at ? "done" : n === at ? "now" : ""}"${n === at ? new Safe(' aria-current="step"') : ""}><i>${n < at ? "✓" : i + 1}</i>${t(k)}</li>`;
  })}`);
}
function draw() {
  var _a2;
  const first = !token && !browser && !joinCode && Install.first();
  $("#first").hidden = !first;
  if (first) put($("#first"), html`<h2>${t("in_head")}</h2><p>${t("in_first")}</p>${Install.how()}<button class="btn quiet" data-browser>${t("in_later")}</button>`);
  $("#login").hidden = !!token || !!DEMO || first;
  document.body.classList.toggle("asked", !!asked());
  document.body.classList.toggle("busy", first || !!(me == null ? void 0 : me.on_duty) || !!(me == null ? void 0 : me.booking));
  stages(first);
  $("#lhead").textContent = t(fresh ? "reg_head" : "log_head");
  $("#lwhy").textContent = t(joinCode ? "reg_code" : "reg_why");
  $("#lwhy").className = fresh && joinCode ? "at" : "hint";
  $("#lwhy").hidden = !fresh;
  $("#lpin").textContent = t(fresh ? "pin_new" : "pin");
  $("#pin").autocomplete = fresh ? "new-password" : "current-password";
  $("#lgo").textContent = t(fresh ? "reg_btn" : "login");
  $("#lswap").textContent = t(fresh ? "old_driver" : "new_driver");
  document.querySelectorAll("#login .new").forEach((e) => e.hidden = !fresh);
  const el = $("#job");
  if (!token || !me || !info) return put(el, "");
  $("#mode").hidden = info.mode === "live" && !DEMO;
  $("#mode .wrap").textContent = t(DEMO ? "demo_strip" : info.mode === "paused" ? "paused_strip" : "trial", { n: DEMO });
  const o = asked(), b = groups(me)[0], extra = b && html`<p><b>${t(b.party === 1 ? "person" : "persons", { n: b.party })}</b></p>${b.assist ? html`<p class="warn">${t("needs_help")}</p>` : ""}`;
  let h;
  const all = groups(me), G = b ? all.filter((x) => b.status === "onboard" ? x.status === "onboard" && x.to === b.to : x.from === b.from) : [], many = G.length > 1, next = b && all.length > 1 ? later(b, all) : [], on = people(all.filter((x) => x.status === "onboard")), aboard = all.filter((x) => x.status === "onboard");
  const ask = o && html`<section class="offer"><h2>${t(b ? "add_on" : "new_ride")}<span id="left"></span></h2>${leg("from", stop(o.from), away(stop(o.from)))}${leg("to", stop(o.to))}<p><b>${t(o.party === 1 ? "person" : "persons", { n: o.party })}</b></p>${o.assist ? html`<p class="warn">${t("needs_help")}</p>` : ""}${b ? html`<p>${t("seats_now", { n: people(all), m: me.seats })}</p>` : ""}<div class="answer"><button class="btn ok big wide" data-do="yes" data-id="${o.id}">${t(b ? "add_yes" : "accept")}</button><button class="btn wide" data-do="no" data-id="${o.id}">${t("decline")}</button></div></section>`;
  if (o && !b) h = "";
  else if (b) {
    const s = b.status, tel = (x) => DEMO || x.status === "onboard" ? "" : html`<a class="btn" href="tel:+91${x.phone}">${t("call_pilgrim")} ${x.phone}</a>`;
    const missing = (x) => x.status === "arrived" ? html`<p class="hint" data-wait="${x.id}"></p><button class="btn" data-absent="${x.id}" data-do="absent" data-id="${x.id}" hidden>${t("absent")}</button>` : "";
    const list = many ? html`<p><b>${t("total", { n: people(G) })}</b></p><ul class="groups">${[...G].sort((x, y) => x.id - y.id).map((x) => html`<li class="${x.status}"><p><b>${x.name}</b>, ${t(x.party === 1 ? "person" : "persons", { n: x.party })}${x.status === "onboard" && s !== "onboard" ? html` <span class="in">✓ ${t("on_board")}</span>` : ""}</p>${x.assist ? html`<p class="warn">${t("needs_help")}</p>` : ""}${s === "onboard" ? "" : html`<div class="acts">${tel(x)}</div>${missing(x)}`}</li>`)}</ul>` : extra;
    h = html`<section class="job"><h2>${s === "onboard" ? t("drive_to") : s === "arrived" ? t(many ? "otp_any" : "ask_code") : t("go_pick")}</h2>
    ${s === "arrived" && many ? html`<input id="code" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${t("otp_any")}">` : ""}
    ${s === "onboard" ? leg("to", stop(b.to), away(stop(b.to))) : html`${leg("from", stop(b.from), s === "accepted" ? away(stop(b.from)) : null)}${many ? "" : html`<p class="trip">${b.name}</p>`}`}${list}
    ${s === "accepted" ? html`<div class="acts">${stop(b.from).lat == null ? html`<a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.from))}">${t("open_map")}</a>` : ""}${many ? "" : tel(b)}</div><button class="btn main big wide" data-do="reached">${t("reached")}</button>` : ""}
    ${s === "arrived" && !many ? html`<input id="code" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${t("ask_code")}"><div class="acts">${tel(b)}</div>${missing(b)}` : ""}
    ${s !== "onboard" && (aboard.length || all.some((x) => x.status === "accepted" && x.from !== b.from)) && s === "arrived" ? html`<button class="btn main big wide" data-do="go">${t("go_now")}</button><p class="hint">${t("go_left")}</p>` : ""}
    ${s === "onboard" ? html`${stop(b.to).lat == null ? html`<a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.to))}">${t("open_map")}</a>` : ""}<button class="btn ok big wide" data-do="finish">${t(all.length > G.length ? "got_down" : "finish")}</button>` : aboard.length ? "" : html`<button class="btn quiet" data-do="release">${t("problem")}</button>`}
    ${next.length ? html`<div><p class="lab">${t("later")}</p><ul class="after">${next.map(([id, x]) => html`<li><b>${label(stop(id))}</b>${[x.down && t("down", { n: x.down }), x.up && t("up", { n: x.up })].filter(Boolean).join(", ")}</li>`)}</ul></div>` : ""}
    <p class="hint on">${t("d_share")}</p><p class="hint">${t("no_fare")}</p></section>`;
  } else if (me.pending) h = html`<section class="duty"><p class="state">${t("pend_head")}</p><p class="wait">${t("pend")}</p><p class="hint">${t("pend_next")}</p></section>`;
  else h = html`<section class="duty ${me.on_duty ? "on" : ""}"><p class="state">${t(me.on_duty ? "is_on" : "is_off")}</p>${me.on_duty ? html`<p>${t("wait_ride")}</p>` : me.missed >= 3 ? html`<p class="warn">${t("missed")}</p>` : ""}<button class="btn big ${me.on_duty ? "" : "ok"}" data-do="duty">${t(me.on_duty ? "off_duty" : "on_duty")}</button></section>`;
  const r = info.routes.find((x) => x.id === me.route), code = (_a2 = $("#code")) == null ? void 0 : _a2.value;
  const blind = me.on_duty && geo.state !== "asking" && here().lat == null;
  if (put(el, html`${gone ? html`<div class="gone" role="alert"><h2>${t("gone")}</h2><p>${t("gone_why")}</p><button class="btn" data-do="gone">${t("gone_ok")}</button></div>` : ""}${blind ? html`<p class="warn">${t("d_nogps")}</p>` : ""}${(me.on_duty || b || o) && (audio == null ? void 0 : audio.state) !== "running" ? html`<button class="btn main wide" data-do="sound">${t("sound_tap")}</button>` : ""}${ask || ""}${h}<div class="stats"><span><span class="plate">${plate(me.vehicle)}</span> ${me.name}</span><span>${t("done_today")}: <b>${me.done}</b></span></div><p class="hint">${t("my_route")}: ${r ? label(r) : t("any_route")}. ${me.helpline ? html`${t("control")}: <a href="tel:${me.helpline}">${me.helpline}</a>` : ""}</p>${window.sim ? sim.bar() : ""}${me.on_duty || b || DEMO ? "" : html`<button class="btn quiet" data-do="logout">${t("logout")}</button>`}`) && code && $("#code")) $("#code").value = code;
  clock();
  drawMap();
}
function drawMap() {
  const b = groups(me)[0], p = geo.pos;
  if (!b && (me == null ? void 0 : me.on_duty) && p) {
    const near = info.stops.filter((s2) => s2.pickup && s2.open && s2.lat != null).map((s2) => ({ s: s2, d: metres(p, s2) })).sort((x, y) => x.d - y.d).slice(0, 2).filter((x) => x.d < 8e3);
    return live.show($("#map"), "duty", [...near.map(({ s: s2 }) => ({ id: "s" + s2.id, lat: s2.lat, lng: s2.lng, kind: "stop", text: label(s2) })), { id: "auto", lat: p.lat, lng: p.lng, kind: "auto", text: "" }]);
  }
  if (!b || b.status === "arrived") return live.hide($("#map"));
  const s = stop(b.status === "onboard" ? b.to : b.from);
  live.show($("#map"), b.id + b.status + !!p, [{ id: "go", lat: s.lat, lng: s.lng, kind: "stop", text: label(s) }, ...p ? [{ id: "auto", lat: p.lat, lng: p.lng, kind: "auto", text: "" }] : []]);
}
const away = (s) => geo.pos && s.lat != null ? metres(geo.pos, s) : null;
function clock() {
  ringing();
  const b = asked();
  if (b && $("#left")) $("#left").textContent = Math.max(0, Math.round(me.offer_seconds - (now() - Date.parse(b.offered_at)) / 1e3));
  for (const x of groups(me)) {
    const w = document.querySelector(`[data-wait="${x.id}"]`);
    if (!w) continue;
    const m = me.absent_minutes - (now() - Date.parse(x.arrived_at)) / 6e4;
    w.textContent = m > 0 ? t("absent_in", { n: Math.ceil(m) }) : "";
    document.querySelector(`[data-absent="${x.id}"]`).hidden = m > 0;
  }
}
$("#login").onsubmit = (e) => {
  e.preventDefault();
  act(e.submitter, async () => {
    const vehicle = $("#vehicle").value, pin = $("#pin").value;
    let r = fresh ? await rpc("d_register", { name: $("#dname").value, phone: $("#dphone").value, vehicle, pin, code: joinCode || null }) : await rpc("d_login", { vehicle, pin });
    if (r.error === "old_code") joinCode = "";
    if (r.error === "vehicle_exists") {
      const x = await rpc("d_login", { vehicle, pin });
      if (x.token) r = x;
      else {
        fresh = false;
        draw();
      }
    }
    if (r.error) throw Object.assign(new Error(r.error), { key: r.error });
    token = r.token;
    store.set("driver", token);
    store.set("known", true);
    $("#pin").value = "";
    joinCode = "";
    fresh = false;
    me = null;
    info || (info = await rpc("p_info"));
    set(await rpc("d_poll", { token }));
  });
};
$("#first").onclick = (e) => {
  if (e.target.closest("[data-browser]")) {
    browser = true;
    draw();
  }
};
$("#lswap").onclick = () => {
  fresh = !fresh;
  draw();
  $(fresh ? "#dname" : "#vehicle").focus();
};
$("#job").onclick = (e) => {
  var _a2;
  const b = e.target.closest("[data-do]");
  if (!b) return;
  if (b.dataset.do === "sound") {
    wake();
    ring();
    return void setTimeout(draw, 300);
  }
  if (b.dataset.do === "gone") {
    gone = false;
    return draw();
  }
  if (b.dataset.do === "sim") {
    sim.toggle();
    return draw();
  }
  const k = b.dataset.do, booking = +b.dataset.id || ((_a2 = me.booking) == null ? void 0 : _a2.id);
  if (["absent", "release", "go"].includes(k) && !sure(b, t("confirm_tap"))) return;
  if (k === "logout") {
    token = me = null;
    store.set("driver", null);
    return draw();
  }
  if (k === "finish") {
    const d = away(stop(me.booking.to));
    if (d > 400 && !sure(b, t("not_drop", { d: far(d) }))) return;
  }
  if (k !== "logout") wake();
  ending = ["finish", "release", "absent", "go"].includes(k);
  act(b, async () => {
    try {
      set(await {
        duty: async () => {
          if (me.on_duty) return rpc("d_duty", { token, on_duty: false });
          if (!await geo.fresh(2e4)) throw Object.assign(new Error("gps"), { key: "need_gps" });
          return rpc("d_duty", { token, on_duty: true, ...here() });
        },
        yes: () => rpc("d_respond", { token, booking, accept: true }),
        no: () => rpc("d_respond", { token, booking, accept: false }),
        reached: async () => {
          await geo.fresh(1e4);
          return rpc("d_arrived", { token, booking, ...here() });
        },
        finish: () => rpc("d_finish", { token, booking, ...here() }),
        absent: () => rpc("d_absent", { token, booking }),
        release: () => rpc("d_release", { token, booking }),
        go: () => rpc("d_go", { token })
      }[k]());
    } finally {
      ending = false;
    }
  });
};
$("#job").addEventListener("input", (e) => {
  var _a2;
  const c = e.target;
  if (c.id !== "code" || !/^\d{4}$/.test(c.value.trim())) return;
  const booking = (_a2 = groups(me)[0]) == null ? void 0 : _a2.id, code = c.value.trim();
  c.disabled = true;
  act(null, async () => {
    try {
      const v = await rpc("d_start", { token, booking, code });
      if (c.isConnected) c.value = "";
      set(v);
    } finally {
      if (c.isConnected) {
        c.value = "";
        c.disabled = false;
        c.focus();
      }
    }
  });
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && (me == null ? void 0 : me.on_duty)) wake();
});
geo.change = draw;
i18n(draw);
draw();
Install.bar($("#install"), () => !Install.first() && !joinCode && (token ? me && !me.on_duty && !me.booking : ![...document.querySelectorAll("#login input")].some((x) => x.value)));
$("#other").hidden = !!DEMO;
setInterval(clock, 1e3);
addEventListener("pointerdown", () => {
  if ((me == null ? void 0 : me.on_duty) || (me == null ? void 0 : me.booking)) wake();
}, { passive: true });
if (DEMO) {
  document.body.classList.add("demo");
  if (!token) location.replace("demo.html#" + DEMO);
}
poll(async () => {
  info = await rpc("p_info");
  if (window.sim) sim.setup(info);
  draw();
}, DEMO ? 3e4 : 6e4);
poll(async () => {
  if (token && (!DEMO || info) && !document.querySelector("#job button:disabled")) {
    if (me == null ? void 0 : me.on_duty) geo.fresh(2e4);
    const k = token, v = await rpc("d_poll", { token, ...here() });
    if (k === token) set(v);
  }
}, () => DEMO ? 1500 : (me == null ? void 0 : me.booking) ? 2500 : (me == null ? void 0 : me.on_duty) || (me == null ? void 0 : me.pending) ? 4e3 : 15e3);

"use strict";
var _a;
let info = null, rides = {}, tokens = store.get("tokens") || [], party = 0, showForm = false, telling = null, pending = store.get("pending");
let stand = DEMO && store.get("stand") || 0;
const pickups = () => info.stops.filter((x) => x.pickup).sort((a, b) => a.id - b.id);
const stop = (id) => info.stops.find((s) => s.id === id), label = (x) => x ? x[lang] : "";
const LIVE = ["waiting", "offered", "accepted", "arrived", "onboard"];
const openRoutes = () => info.routes.filter((r) => r.open);
const findRoute = (a, b) => openRoutes().filter((r) => r.stops.includes(a) && r.stops.includes(b)).sort((x, y) => y.drivers - x.drivers)[0];
function options(sel, list) {
  const v = sel.value;
  put(sel, html`<option value="">${t("choose")}</option>${list.map((s) => html`<option value="${s.id}">${label(s)}</option>`)}`);
  sel.value = list.some((s) => s.id == v) ? v : list.length === 1 ? list[0].id : "";
}
const wanted = +new URLSearchParams(location.search).get("stop"), KEY = new URLSearchParams(location.search).get("k") || "";
const byBoard = (all) => {
  var _a2;
  return !DEMO && KEY && info.board && (geo.state === "denied" || geo.state === "failed" && !geo.pos || ((_a2 = geo.pos) == null ? void 0 : _a2.acc) > 300) ? all.filter((s) => s.id === wanted) : [];
};
function points() {
  const on = new Set(openRoutes().flatMap((r) => r.stops)), p = geo.pos;
  return info.stops.filter((s) => s.open && s.pickup && s.lat != null && on.has(s.id)).map((s) => {
    const d = p ? metres(p, s) : 0;
    return { ...s, d, here: !!p && p.acc <= 300 && d - Math.min(p.acc, 100) <= info.pickup_metres };
  }).sort((a, b) => a.d - b.d || (b.id === wanted) - (a.id === wanted));
}
const way = (s) => "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + s.lat + "," + s.lng;
const checkBtn = () => html`<button type="button" class="btn main wide" data-geo>${t("loc_btn")}</button>`;
let here = [];
function drawForm() {
  if (!info) return;
  const all = points(), p = geo.pos;
  here = all.filter((s) => s.here);
  const board = here.length ? [] : byBoard(all);
  if (board.length) here = board;
  const near = all.find((s) => s.id === wanted && s.d < 5e3) || all[0], pick = +$("#from").value;
  let w;
  if (!all.length) w = html`<p class="warn">${t("no_points")}</p>`;
  else if (board.length) w = html`<div class="at"><small>${t("at_point")}</small><b>${label(board[0])}</b></div><p class="hint">${t("by_board")}</p>`;
  else if (geo.state === "denied" || geo.state === "failed" && !p) w = html`<p class="warn">${t("loc_" + geo.state)}</p>${checkBtn()}`;
  else if (!p) w = geo.state === "asking" ? html`<p>${t("loc_wait")}</p>` : html`<p>${t("loc_why")}</p>${checkBtn()}<div><p class="lab">${t("points")}</p><ul class="near">${all.slice(0, 5).map((s) => html`<li><a href="${way(s)}" target="_blank" rel="noopener">${label(s)}</a><span>${t("way")}</span></li>`)}</ul></div>`;
  else if (p.acc > 300) w = html`<p class="warn">${t("loc_weak")}</p>${checkBtn()}`;
  else if (here.length) w = html`<div class="at"><small>${t("at_point")}</small><b>${label(here.find((s) => s.id === pick) || here[0])}</b></div>${DEMO && pickups().length > 1 ? html`<div class="chips"><p class="hint">${t("stand_at")}</p>${pickups().map((s, i) => html`<button type="button" data-stand="${i}" aria-pressed="${i === stand}">${label(s)}</button>`)}</div>` : ""}`;
  else w = html`<div class="go"><b>${t("go_first", { p: label(near) })}</b><p>${t("go_why", { d: far(near.d) })}</p><a class="btn main wide" href="${way(near)}" target="_blank" rel="noopener">${t("way")}</a></div>
    ${all.length > 1 ? html`<div><p class="hint"><b>${t("others")}</b></p><ul class="near">${all.filter((s) => s !== near).slice(0, 4).map((s) => html`<li><a href="${way(s)}" target="_blank" rel="noopener">${label(s)}</a><span>${far(s.d)}</span></li>`)}</ul></div>` : ""}`;
  put($("#where"), w);
  $("#ask").hidden = !here.length;
  $("#ride").classList.toggle("ready", here.length > 0);
  $("#fromBox").hidden = here.length < 2;
  options($("#from"), here);
  if (here.length && !$("#from").value) $("#from").value = (here.find((s) => s.id === wanted) || here[0]).id;
  const f = +$("#from").value;
  const ends = info.stops.filter((s) => s.open && s.drop && s.id !== f && f && findRoute(f, s.id));
  options($("#to"), ends);
  const few = ends.length <= 6;
  $("#to").hidden = few;
  $("#tolist").hidden = !few;
  put($("#tolist"), html`${few ? ends.map((s) => html`<button type="button" data-to="${s.id}" aria-pressed="${s.id === +$("#to").value}">${label(s)}</button>`) : ""}`);
  const r = f && +$("#to").value && findRoute(f, +$("#to").value), el = $("#route");
  el.hidden = !r || !!DEMO;
  if (r) put(el, html`<b>${label(r)}.</b> ${r.drivers ? t("drivers_now", { n: r.drivers }) : t("no_drivers")}${r.confirmed ? "" : html`<br><span class="draft">${t("draft")}</span>`}`);
  party = Math.min(party, info.max_party);
  put($("#party"), html`${Array.from({ length: info.max_party }, (_, i) => html`<button type="button" value="${i + 1}" aria-pressed="${party === i + 1}">${i + 1}</button>`)}`);
  $("#limit").hidden = party < info.max_party;
  $("#limit").textContent = t("more_people", { n: info.max_party });
  drawMap(all);
}
function drawMap(all = info ? points() : []) {
  const el = $("#map"), ride = tokens.map((x) => rides[x]).find((b) => b == null ? void 0 : b.driver), me2 = !DEMO && geo.pos && geo.pos.acc <= 300 ? [{ id: "me", lat: geo.pos.lat, lng: geo.pos.lng, kind: "me", text: "" }] : [];
  if ((ride == null ? void 0 : ride.status) === "arrived") return live.hide(el);
  if (ride) {
    const go = stop(ride.status === "onboard" ? ride.to : ride.from), d = ride.driver;
    live.track(ride.id + ride.status, d);
    const was = el.hidden, y = $("#rides").getBoundingClientRect(), seen = y.bottom > 0 && y.top < innerHeight;
    return live.show(el, "r" + ride.id + ride.status + (d.lat != null), [{ id: "go", lat: go.lat, lng: go.lng, kind: "stop", text: label(go) }, ...ride.status === "onboard" ? [] : me2, ...d.lat != null ? [{ id: "auto", lat: d.lat, lng: d.lng, kind: "auto", text: plate(d.vehicle) }] : []]).then(() => {
      if (was && seen && !el.hidden) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80 });
    });
  }
  if ($("#form").hidden || !me2.length || !all.length) return live.hide(el);
  const near = all.slice(0, 4).filter((s, i) => !i || s.d < 5e3);
  live.show(el, "f" + here.map((s) => s.id) + "/" + near[0].id, [...near.map((s, i) => ({ id: "s" + s.id, lat: s.lat, lng: s.lng, kind: "stop", text: i ? "" : label(s), radius: info.pickup_metres })), ...me2]);
}
function drawInfo() {
  if (!info) return;
  $("#share").hidden = !info.share;
  $("#mode").hidden = info.mode === "live" && !DEMO;
  $("#mode .wrap").textContent = t(DEMO ? "demo_strip" : info.mode === "paused" ? "paused_strip" : "trial", { n: DEMO });
  $("#notes").hidden = !info.notices.length;
  put($("#notes ul"), html`${info.notices.map((n) => html`<li>${n.body}<small>${time(n.at)}</small></li>`)}`);
  put($("#routes"), html`${info.routes.map((r) => html`<li class="${r.open ? "" : "shut"}"><h3>${label(r)}${r.open ? "" : " (" + t("closed") + ")"}</h3><ol>${r.stops.map((i) => html`<li><a href="${mapUrl(stop(i))}" target="_blank" rel="noopener">${label(stop(i))}</a></li>`)}</ol>${r.confirmed ? "" : html`<p class="hint draft">${t("draft")}</p>`}</li>`)}`);
  const L = CONFIG.leaders || [];
  $("#leaders").hidden = !L.length;
  put($("#leaders"), html`${L.map((p) => html`<figure><img src="${p.img}" alt="" width="56" height="56" referrerpolicy="no-referrer"><figcaption><b>${p[lang][0]}</b>${p[lang][1]}</figcaption></figure>`)}<p>${t("photos")}: ${L.map((p, i) => html`${i ? " · " : ""}<a href="${p.page}" target="_blank" rel="noopener">${p.source}</a>`)}</p>`);
  put($("#helpline"), info.helpline ? html`<a href="tel:${info.helpline}">${info.helpline}</a>` : html`<a href="tel:06122219810">0612-2219810</a>`);
  drawForm();
}
const eta = (m) => Math.max(1, Math.round(m * 1.3 / 167));
function track(b, d) {
  if (b.status === "arrived") return "";
  if (d.lat == null) return html`<p class="hint">${t("seen_none")}</p>`;
  return html`<div>${d.metres != null && d.seen < 120 ? html`<p class="eta">${t(b.status === "onboard" ? "drop_far" : "auto_far", { d: far(d.metres), n: eta(d.metres) })}</p>` : ""}<p class="hint ${d.seen < 60 ? "on" : ""}">${d.seen < 60 ? t("seen_now") : t("seen_ago", { n: Math.round(d.seen / 60) })}</p></div>`;
}
function card(tok, b) {
  var _a2;
  const n = { accepted: 1, arrived: 2, onboard: 3, completed: 4 }[b.status] || 0, live2 = LIVE.includes(b.status), d = b.driver, on = (_a2 = info.routes.find((r) => r.id === b.route)) == null ? void 0 : _a2.drivers;
  return html`<article class="panel">${["waiting", "offered"].includes(b.status) ? html`<div class="seek" aria-hidden="true"><i></i><i></i><span>${new Safe(AUTO)}</span></div>` : ""}<p class="state">${t("s_" + b.status)}</p>
  ${d ? track(b, d) : ""}
  ${b.code ? html`<div class="code">${t("code")}<b>${b.code}</b></div>` : ""}
  <p class="trip">${label(stop(b.from))} → ${label(stop(b.to))}, ${t(b.party === 1 ? "person" : "persons", { n: b.party })}</p>
  ${b.status !== "cancelled" && b.status !== "absent" ? html`<ol class="prog">${[1, 2, 3, 4].map((i) => html`<li class="${i <= n ? "on" : ""}">${t("st" + i)}</li>`)}</ol>` : ""}
  ${b.others ? html`<p>${t("with_others", { n: b.others.people })}${b.others.halts ? " " + t("halts_before", { n: b.others.halts }) : ""}${b.status === "onboard" && b.others.boarding ? " " + t("wait_others") : ""}</p>` : ""}
  ${b.ahead != null && b.status === "waiting" ? html`<p>${b.ahead ? t("ahead", { n: b.ahead }) : t("next")}</p>` : ""}
  ${["waiting", "offered"].includes(b.status) ? html`<p class="hint">${b.status === "offered" ? "" : on ? t("drivers_now", { n: on }) + ". " : t("no_driver_yet") + " "}${t("keep_open")}</p>` : ""}
  ${T["r_" + b.reason] ? html`<p>${t("r_" + b.reason)}</p>` : ""}
  ${b.status === "onboard" ? html`<button class="btn main big wide" data-do="finish" data-tok="${tok}">${t("end_trip")}</button>` : ""}
  ${d ? html`<div><p class="hint">${t("check_vehicle")}</p><div class="who"><span class="plate">${plate(d.vehicle)}</span><b>${d.name}</b></div></div>` : ""}
  ${b.late ? html`<p class="warn">${t("late")}</p><button class="btn main" data-do="rematch" data-tok="${tok}">${t("rematch")}</button>` : ""}
  ${d && !DEMO ? html`<div class="acts"><a class="btn" href="tel:+91${d.phone}">${t("call_driver")} ${d.phone}</a></div>` : ""}
  ${b.problem ? html`<p class="warn">${t("reported")}${info.helpline ? html` <a href="tel:${info.helpline}">${info.helpline}</a>` : ""}</p>` : telling === tok ? html`<div class="acts tell">${["money", "rude", "unsafe", "other"].map((k) => html`<button class="btn" data-do="problem" data-what="${k}" data-tok="${tok}">${t("q_" + k)}</button>`)}</div>` : ""}
  ${(b.problem || telling === tok) && !DEMO ? html`<a class="btn wide" href="tel:112">${t("call112")}</a>` : ""}
  ${d && !b.problem && telling !== tok ? html`<button class="btn quiet" data-do="tell" data-tok="${tok}">${t("report")}</button>` : ""}
  ${live2 ? b.status === "onboard" ? "" : html`<button class="btn quiet" data-do="cancel" data-tok="${tok}">${t("cancel")}</button>` : html`<button class="btn" data-do="close" data-tok="${tok}">${t("close")}</button>`}</article>`;
}
let before = {};
function drawRides() {
  var _a2;
  if (!info) return;
  const mine = tokens.filter((x) => rides[x]);
  put($("#rides"), html`${mine.map((x) => card(x, rides[x]))}`);
  for (const x of mine) {
    const s = rides[x].status;
    if (before[x] && before[x] !== s && ["accepted", "arrived", "onboard", "completed"].includes(s)) {
      chime();
      try {
        (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, [300, 100, 300]);
      } catch (e) {
      }
    }
    before[x] = s;
  }
  document.body.classList.toggle("riding", mine.length > 0 && !showForm);
  $("#more").hidden = !mine.length || showForm;
  $("#form").hidden = mine.length > 0 && !showForm;
  drawForm();
}
const save = () => store.set("tokens", tokens);
const secret = () => [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, "0")).join("");
const hold = (p) => {
  pending = p;
  store.set("pending", p);
};
function booked(tok, b) {
  tokens = [tok, ...tokens.filter((x) => x !== tok)].slice(0, 10);
  rides[tok] = b;
  save();
  hold(null);
  showForm = false;
  party = 0;
  drawRides();
}
async function refresh() {
  if (pending && Date.now() - pending.at > 6e5) hold(null);
  const ask = pending ? [pending.token, ...tokens].slice(0, 10) : tokens;
  if (!ask.length) return;
  const r = await rpc("p_status", { tokens: ask });
  if (pending && r[pending.token]) booked(pending.token, r[pending.token]);
  for (const x of ask) if (!r[x] && !rides[x] && x !== (pending == null ? void 0 : pending.token)) rides[x] = null;
  rides = { ...rides, ...r };
  drawRides();
}
async function loadInfo() {
  try {
    info = await rpc("p_info");
    store.set("info", info);
  } catch (e) {
    info || (info = store.get("info"));
    if (info) {
      drawInfo();
      drawRides();
    }
    throw e;
  }
  drawInfo();
  drawRides();
  document.dispatchEvent(new Event("info"));
}
$("#tolist").onclick = (e) => {
  var _a2;
  const b = e.target.closest("[data-to]");
  if (b) {
    $("#to").value = b.dataset.to;
    drawForm();
    (_a2 = $(`[data-to="${b.dataset.to}"]`)) == null ? void 0 : _a2.focus();
  }
};
$("#from").onchange = $("#to").onchange = drawForm;
$("#party").onclick = (e) => {
  var _a2;
  const b = e.target.closest("[value]");
  if (b) {
    party = +b.value;
    $("#party").classList.remove("miss");
    drawForm();
    (_a2 = $(`#party [value="${party}"]`)) == null ? void 0 : _a2.focus();
  }
};
$("#more").onclick = () => {
  showForm = true;
  drawRides();
  $("#form").scrollIntoView({ block: "start" });
};
$("#where").onclick = (e) => {
  const k = e.target.closest("[data-stand]");
  if (k) {
    stand = +k.dataset.stand;
    store.set("stand", stand);
    return void loadInfo();
  }
  if (e.target.closest("[data-geo]")) {
    geo.stop();
    geo.pos = null;
    geo.start();
  }
};
geo.change = drawForm;
$("#form").onsubmit = (e) => {
  e.preventDefault();
  act(e.submitter, async () => {
    var _a2, _b, _c, _d;
    const f = +$("#from").value, to = +$("#to").value, r = f && to && findRoute(f, to), phone = $("#phone").value, name = ((_a2 = store.get("me")) == null ? void 0 : _a2.name) || "";
    if (!r) return toast(t("e_bad_stop_pick"));
    if (!party) {
      $("#party").classList.add("miss");
      $("#party").scrollIntoView({ block: "center" });
      return toast(t("pick_people"));
    }
    const at = await geo.fresh(2e4), board = byBoard(points()).length ? KEY : null;
    if (!at && !board) return toast(t("e_need_location"));
    if (!pending) hold({ token: secret(), at: Date.now() });
    let x;
    try {
      x = await rpc("p_book", { name, phone, party, assist: $("#assist").checked, route: r.id, from_stop: f, to_stop: to, lat: (_b = at == null ? void 0 : at.lat) != null ? _b : null, lng: (_c = at == null ? void 0 : at.lng) != null ? _c : null, accuracy: (_d = at == null ? void 0 : at.acc) != null ? _d : null, token: pending.token, board });
    } catch (e2) {
      if (e2.key === "network") return toast(t("checking"));
      hold(null);
      throw e2;
    }
    booked(x.token, x.booking);
    store.set("me", { name, phone });
    scrollTo({ top: 0 });
  });
};
$("#rides").onclick = (e) => {
  var _a2;
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const token = b.dataset.tok, what = b.dataset.do;
  if (what === "tell") {
    telling = token;
    return drawRides();
  }
  if (what === "problem") return void act(b, async () => {
    rides[token] = await rpc("p_problem", { token, what: b.dataset.what });
    telling = null;
    drawRides();
  });
  if (what === "close") {
    tokens = tokens.filter((x) => x !== token);
    delete rides[token];
    save();
    return drawRides();
  }
  if (what === "cancel" && !sure(b, t("sure")) || what === "finish" && !(((_a2 = rides[token].driver) == null ? void 0 : _a2.metres) <= 150) && !sure(b, t("end_sure"))) return;
  act(b, async () => {
    rides[token] = await rpc("p_" + what, { token });
    drawRides();
  });
};
i18n(() => {
  drawInfo();
  drawRides();
});
const TENT = DEMO && new URLSearchParams(location.search).get("show") === "tent";
if (DEMO) {
  document.body.classList.add("demo");
  if (self !== top) document.body.classList.add("framed");
  if (TENT) document.body.classList.add("tent");
  geo.start = () => {
  };
  geo.fresh = async () => geo.pos;
  let linked = false, adding = false, count = 0;
  if (!store.get("me")) store.set("me", { name: "Demo Pilgrim", phone: "9" + String(Math.floor(Math.random() * 1e9)).padStart(9, "0") });
  loadInfo = async () => {
    info = await rpc("p_info");
    const s = pickups()[stand] || pickups()[0];
    geo.pos = { lat: s.lat, lng: s.lng, acc: 10, at: Date.now() };
    geo.state = "on";
    drawInfo();
    drawRides();
    link();
    document.dispatchEvent(new Event("info"));
  };
  const words = () => {
    $("#pairhow").textContent = t(TENT ? "pair_how_t" : "pair_how");
    $("#pairwait").textContent = t(TENT ? "pair_wait_t" : "pair_wait");
    $("#trydemo").textContent = t("demo_again");
    if (info) link();
  };
  document.addEventListener("lang", words);
  const link = () => {
    const on = TENT ? info.desk : info.routes[0].drivers > 0;
    if (on && !linked) {
      chime();
      toast(t(TENT ? "demo_linked_t" : "demo_linked"), false);
    } else if (on && !TENT && info.routes[0].drivers > count) {
      adding = false;
      toast(t("drivers_on", { n: info.routes[0].drivers }), false);
    }
    count = on && !TENT ? info.routes[0].drivers : 0;
    linked = on || linked;
    const wait = !linked && (TENT || !tokens.length);
    $("#pair").hidden = !wait && !adding;
    document.body.classList.toggle("pairing", wait);
    $("#addphone").hidden = TENT || wait;
    $("#addphone").textContent = t(adding ? "add_close" : "add_phone");
    $("#pairwait").hidden = adding;
    if (!TENT) $("#pairhow").textContent = t(adding ? "add_how" : "pair_how");
  };
  $("#addphone").onclick = () => {
    adding = !adding;
    link();
    if (adding) $("#pair").scrollIntoView({ block: "nearest" });
  };
  const url = new URL("demo.html", location.href);
  url.search = "";
  url.hash = DEMO + (TENT ? "-T" : "");
  const q = qrcode(0, "M");
  q.addData(url.href);
  q.make();
  $("#qr").innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  $("#paircode").textContent = DEMO;
  $("#pairurl").textContent = url.host + url.pathname;
  $("#pairhere").href = url.href + (TENT ? "" : "-N");
  words();
}
const me = store.get("me");
if (me) $("#phone").value = me.phone;
const busy = () => pending || tokens.some((x) => {
  var _a2;
  return rides[x] === void 0 || LIVE.includes((_a2 = rides[x]) == null ? void 0 : _a2.status);
});
poll(async () => {
  if (!info || !document.hidden) await loadInfo();
}, () => DEMO ? 3e3 : !busy() || tokens.some((x) => {
  var _a2;
  return ((_a2 = rides[x]) == null ? void 0 : _a2.status) === "waiting";
}) ? 25e3 : 6e4);
let looked = false;
const quiet = () => looked && !busy() && !party && !pending;
poll(async () => {
  await refresh();
  looked = true;
}, () => DEMO ? 1500 : busy() ? 2800 : 3e4);
(_a = navigator.permissions) == null ? void 0 : _a.query({ name: "geolocation" }).then((s) => {
  if (s.state === "granted") geo.start();
}, () => {
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && geo.watch != null) geo.fresh(1e4);
});
$("#leaders").addEventListener("error", (e) => {
  var _a2;
  return (_a2 = e.target.closest("figure")) == null ? void 0 : _a2.remove();
}, true);

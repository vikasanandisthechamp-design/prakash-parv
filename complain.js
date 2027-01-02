"use strict";
Object.assign(T, {
  c_head: ["शिकायत", "ਸ਼ਿਕਾਇਤ", "Complaint"],
  f_head: ["सुझाव और रेटिंग", "ਸੁਝਾਅ ਅਤੇ ਰੇਟਿੰਗ", "Feedback and rating"],
  f_tab: ["सुझाव", "ਸੁਝਾਅ", "Feedback"],
  f_band: ["स्टार दें और बताएं कि सेवा कैसी रही।", "ਸਟਾਰ ਦਿਓ ਅਤੇ ਦੱਸੋ ਕਿ ਸੇਵਾ ਕਿਵੇਂ ਰਹੀ।", "Give stars and tell us how it went."],
  f_driver: ["चालक का व्यवहार", "ਚਾਲਕ ਦਾ ਵਿਹਾਰ", "Driver’s behaviour"],
  f_wait: ["ई-रिक्शा समय पर मिला", "ਈ-ਰਿਕਸ਼ਾ ਸਮੇਂ ਤੇ ਮਿਲਿਆ", "E-rickshaw came on time"],
  f_clean: ["सफाई और आराम", "ਸਫ਼ਾਈ ਅਤੇ ਆਰਾਮ", "Cleanliness and comfort"],
  f_slide: ["सरकाकर बताएं", "ਸਰਕਾ ਕੇ ਦੱਸੋ", "Slide to rate"],
  f_low: ["खराब", "ਮਾੜਾ", "Poor"],
  f_high: ["बहुत अच्छा", "ਬਹੁਤ ਵਧੀਆ", "Very good"],
  f_pick: ["स्टार दें, स्लाइडर सरकाएं या कुछ लिखें।", "ਸਟਾਰ ਦਿਓ, ਸਲਾਈਡਰ ਸਰਕਾਓ ਜਾਂ ਕੁਝ ਲਿਖੋ।", "Give stars, move a slider or write something."],
  c_free: ["सवारी निःशुल्क है। कोई पैसे नहीं मांग सकता।", "ਸਵਾਰੀ ਮੁਫ਼ਤ ਹੈ। ਕੋਈ ਪੈਸੇ ਨਹੀਂ ਮੰਗ ਸਕਦਾ।", "The ride is free. Nobody may ask you for money."],
  c_band: ["पैसे मांगे या बुरा व्यवहार हुआ? हमें बताएं।", "ਪੈਸੇ ਮੰਗੇ ਜਾਂ ਮਾੜਾ ਵਿਹਾਰ ਹੋਇਆ? ਸਾਨੂੰ ਦੱਸੋ।", "Asked for money or treated badly? Tell us."],
  c_btn: ["शिकायत करें", "ਸ਼ਿਕਾਇਤ ਕਰੋ", "Complain"],
  c_what: ["क्या हुआ?", "ਕੀ ਹੋਇਆ?", "What happened?"],
  c_money: ["पैसे मांगे या लिए", "ਪੈਸੇ ਮੰਗੇ ਜਾਂ ਲਏ", "Money was charged"],
  c_rude: ["बुरा व्यवहार", "ਮਾੜਾ ਵਿਹਾਰ", "Bad behaviour"],
  c_unsafe: ["असुरक्षित लगा", "ਅਸੁਰੱਖਿਅਤ ਲੱਗਾ", "Felt unsafe"],
  c_other: ["दूसरी शिकायत", "ਹੋਰ ਸ਼ਿਕਾਇਤ", "Other complaint"],
  c_feedback: ["सुझाव या तारीफ", "ਸੁਝਾਅ ਜਾਂ ਤਾਰੀਫ਼", "Feedback or praise"],
  c_ride: ["यह सवारी", "ਇਹ ਸਵਾਰੀ", "This ride"],
  c_noride: ["दूसरा वाहन या बात", "ਹੋਰ ਵਾਹਨ ਜਾਂ ਗੱਲ", "Another vehicle or matter"],
  c_vehicle: ["वाहन नंबर (अगर याद हो)", "ਵਾਹਨ ਨੰਬਰ (ਜੇ ਯਾਦ ਹੋਵੇ)", "Vehicle number (if you know it)"],
  c_more: ["और बताएं (जरूरी नहीं)", "ਹੋਰ ਦੱਸੋ (ਜ਼ਰੂਰੀ ਨਹੀਂ)", "Tell us more (optional)"],
  c_say: ["लिखकर बताएं", "ਲਿਖ ਕੇ ਦੱਸੋ", "Write it here"],
  c_phone: ["आपका मोबाइल नंबर, ताकि हम फोन कर सकें", "ਤੁਹਾਡਾ ਮੋਬਾਈਲ ਨੰਬਰ, ਤਾਂ ਜੋ ਅਸੀਂ ਫ਼ੋਨ ਕਰ ਸਕੀਏ", "Your mobile number, so we can call you"],
  c_stars: ["सवारी कैसी रही?", "ਸਵਾਰੀ ਕਿਵੇਂ ਰਹੀ?", "How was the ride?"],
  c_star: ["5 में से {n}", "5 ਵਿੱਚੋਂ {n}", "{n} out of 5"],
  c_send: ["शिकायत भेजें", "ਸ਼ਿਕਾਇਤ ਭੇਜੋ", "Send complaint"],
  c_sendf: ["सुझाव भेजें", "ਸੁਝਾਅ ਭੇਜੋ", "Send feedback"],
  c_private: ["यह सिर्फ नियंत्रण कक्ष को दिखता है, चालक को नहीं।", "ਇਹ ਸਿਰਫ਼ ਕੰਟਰੋਲ ਰੂਮ ਨੂੰ ਦਿਖਦਾ ਹੈ, ਚਾਲਕ ਨੂੰ ਨਹੀਂ।", "Only the control room sees this, not the driver."],
  c_sent: ["शिकायत नियंत्रण कक्ष को मिल गई", "ਸ਼ਿਕਾਇਤ ਕੰਟਰੋਲ ਰੂਮ ਨੂੰ ਮਿਲ ਗਈ", "The control room has your complaint"],
  c_thanks: ["धन्यवाद। आपका सुझाव मिल गया।", "ਧੰਨਵਾਦ। ਤੁਹਾਡਾ ਸੁਝਾਅ ਮਿਲ ਗਿਆ।", "Thank you. We have your feedback."],
  c_no: ["शिकायत नंबर", "ਸ਼ਿਕਾਇਤ ਨੰਬਰ", "Complaint number"],
  c_open: ["देखी जा रही है", "ਦੇਖੀ ਜਾ ਰਹੀ ਹੈ", "Being looked at"],
  c_done: ["निपटा दी गई", "ਨਿਪਟਾ ਦਿੱਤੀ ਗਈ", "Settled"],
  c_mine: ["आपकी शिकायतें", "ਤੁਹਾਡੀਆਂ ਸ਼ਿਕਾਇਤਾਂ", "Your complaints"],
  c_again: ["एक और भेजें", "ਇੱਕ ਹੋਰ ਭੇਜੋ", "Send another"],
  e_pick_kind: ["ऊपर चुनें कि क्या हुआ।", "ਉੱਪਰ ਚੁਣੋ ਕਿ ਕੀ ਹੋਇਆ।", "Choose what happened."],
  e_say_what: ["कुछ शब्दों में लिखें।", "ਕੁਝ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖੋ।", "Write a few words."],
  e_too_long: ["600 अक्षरों तक लिखें।", "600 ਅੱਖਰਾਂ ਤੱਕ ਲਿਖੋ।", "Write up to 600 letters."]
});
const KINDS_C = ["money", "rude", "unsafe", "other"], STAR = new Safe('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8L12 3Z"/></svg>');
const SLIDES = { driver: "Driver", wait: "On time", clean: "Clean and comfortable" }, onTell = () => /^#(complaint|feedback)$/.test(location.hash);
Object.assign(ICON, { money: "M7 4h10M7 8h10M14 20l-7-7h2.500a4.500 4.500 0 0 0 0-9", rude: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 16.500c1-1.500 2.500-2.200 4-2.200s3 .7 4 2.200M7.500 8.500l2.500 1.200M16.500 8.500 14 9.700", unsafe: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3ZM12 8v5M12 16h.01", other: "M4 20l1-4L16 5l3 3L8 19l-4 1ZM14 7l3 3", feedback: "m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8L12 3Z" });
const told = { tokens: store.get("told") || [], seen: {}, rides: store.get("toldrides") || {}, tok: null, last: null, tokF: null, lastF: null }, blank = () => {
  var _a;
  return { kind: "", stars: 0, body: "", vehicle: "", phone: DEMO ? "" : ((_a = store.get("me")) == null ? void 0 : _a.phone) || "", ride: null, sl: {} };
};
let say = blank(), fb = blank();
const cars = store.get("cars") || {}, RODE = ["accepted", "arrived", "onboard", "completed", "absent"];
const carOf = (k) => {
  var _a, _b;
  const d = (_a = rides[k]) == null ? void 0 : _a.driver;
  if (d && ((_b = cars[k]) == null ? void 0 : _b.vehicle) !== d.vehicle) {
    for (const x of Object.keys(cars)) if (!tokens.includes(x)) delete cars[x];
    cars[k] = { vehicle: d.vehicle, name: d.name };
    store.set("cars", cars);
  }
  return cars[k];
};
const rideNow = () => tokens.find((k) => {
  var _a;
  return RODE.includes((_a = rides[k]) == null ? void 0 : _a.status) && carOf(k);
}), stars = (n, act2) => html`<div class="stars" role="group" aria-label="${t("c_stars")}">${[1, 2, 3, 4, 5].map((i) => html`<button type="button" ${new Safe(act2)} value="${i}" aria-pressed="${i <= n}" aria-label="${t("c_star", { n: i })}">${STAR}</button>`)}</div>`;
let landed = onTell();
function tellBox(tok, b) {
  const k = told.rides[tok], c = told.seen[k];
  carOf(tok);
  if (landed) {
    landed = false;
    setTimeout(pickRide);
  }
  if (!RODE.includes(b.status)) return "";
  return html`${b.status === "completed" && !((c == null ? void 0 : c.kind) === "feedback") ? html`<div class="rate"><b>${t("c_stars")}</b>${stars(0, `data-rate="${tok}"`)}</div>` : ""}
  ${b.problem ? html`<p class="warn">${t("reported")}${c && c.kind !== "feedback" ? html` ${t("c_no")}: <b>${c.id}</b>.` : ""}</p>` : html`<div class="tellbox">${icon("complaint")}<p><b>${t("c_free")}</b></p><button class="btn red" data-tell="${tok}">${t("c_btn")}</button></div>`}`;
}
function drawBand() {
  put($("#tell"), html`<a class="tellbox" href="#complaint">${icon("complaint")}<p><b>${t("c_head")}</b>${t("c_band")}</p></a><a class="tellbox good" href="#feedback">${icon("feedback")}<p><b>${t("f_head")}</b>${t("f_band")}</p></a>`);
}
function drawComplaint() {
  const el = $("#complaint");
  if (!el) return;
  const r = say.ride && rides[say.ride], near = rideNow(), mine = told.tokens.filter((k) => told.seen[k] && told.seen[k].kind !== "feedback"), last = told.last && told.seen[told.last];
  put(el, html`<div class="wrap tell-page">${DEMO ? html`<a class="back" href="#ride">${icon("back")}${t("n_ride")}</a>` : ""}
  <section class="sec bad"><h2>${icon("complaint")}${t("c_head")}</h2>${last ? html`<div class="panel done" role="status"><p class="state">${t("c_sent")}</p><div class="code">${t("c_no")}<b>${last.id}</b></div>${last.kind === "unsafe" && !DEMO ? html`<a class="btn red big wide" href="tel:112">${t("call112")}</a>` : ""}${(info == null ? void 0 : info.helpline) ? html`<a class="btn wide" href="tel:${info.helpline}">${icon("phone")}&nbsp;${info.helpline}</a>` : ""}<button class="btn wide" data-c="again">${t("c_again")}</button></div>` : html`<form id="ask-c" class="panel" novalidate><p class="freeline">${t("c_free")}</p>
  ${near ? html`<div class="picks">${[[near, 1], [null, 0]].map(([k, on]) => html`<button type="button" data-cr="${on ? k : ""}" aria-pressed="${say.ride === k || !on && !say.ride}">${on ? html`<span class="plate">${plate(cars[k].vehicle)}</span> ${t("c_ride")}, ${cars[k].name}` : t("c_noride")}</button>`)}</div>` : ""}
  <div><span class="lab" id="cwhat">${t("c_what")}</span><div class="kinds" role="group" aria-labelledby="cwhat">${KINDS_C.map((k) => html`<button type="button" data-ck="${k}" aria-pressed="${say.kind === k}">${icon(k)}${t("c_" + k)}</button>`)}</div></div>
  ${say.kind === "unsafe" && !DEMO ? html`<a class="btn red big wide" href="tel:112">${t("call112")}</a>` : ""}
  ${say.kind ? html`${r ? "" : html`<div><label for="cv">${t("c_vehicle")}</label><input id="cv" data-cf="vehicle" autocapitalize="characters" autocomplete="off" maxlength="16" placeholder="BR01ER1234" value="${say.vehicle}"></div>`}
  <div><label for="cb">${t(say.kind === "other" ? "c_say" : "c_more")}</label><textarea id="cb" data-cf="body" rows="3" maxlength="600">${say.body}</textarea></div>
  ${DEMO ? "" : html`<div><label for="cp">${t("c_phone")}</label><input id="cp" data-cf="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="16" value="${say.phone}"></div>`}` : ""}
  <button class="btn red big wide">${t("c_send")}</button><p class="hint">${t("c_private")}</p></form>`}
  ${mine.length ? html`<h3>${t("c_mine")}</h3><ul class="mine">${mine.map((k) => {
    const c = told.seen[k];
    return html`<li><b>${c.id}</b><span>${t("c_" + c.kind)}<small>${time(c.at)}</small></span><em class="${c.done ? "ok" : ""}">${t(c.done ? "c_done" : "c_open")}</em></li>`;
  })}</ul>` : ""}</section>
  <section class="sec" id="feedback"><h2>${icon("feedback")}${t("f_head")}</h2>${told.lastF ? html`<div class="panel done" role="status"><p class="state">${t("c_thanks")}</p><button class="btn wide" data-c="againf">${t("c_again")}</button></div>` : html`<form id="ask-f" class="panel" novalidate><div class="rate"><b>${t("c_stars")}</b>${stars(fb.stars, "data-cs")}</div>
  <div class="slides">${Object.keys(SLIDES).map((k) => html`<div><label for="sl-${k}">${t("f_" + k)}</label><output id="so-${k}"></output><input type="range" id="sl-${k}" data-sl="${k}" min="1" max="10"></div>`)}<p class="ends"><span>${t("f_low")}</span><span>${t("f_high")}</span></p></div>
  <div><label for="fbody">${t("c_more")}</label><textarea id="fbody" data-ff="body" rows="2" maxlength="500">${fb.body}</textarea></div><button class="btn main big wide">${t("c_sendf")}</button></form>`}</section></div>`);
  for (const k in SLIDES) slide(k);
}
function slide(k) {
  const el = $("#sl-" + k), v = fb.sl[k];
  if (!el) return;
  if (+el.value !== (v || 5)) el.value = v || 5;
  el.style.setProperty("--v", ((v || 5) - 1) / 9 * 100 + "%");
  el.classList.toggle("set", !!v);
  el.setAttribute("aria-valuetext", v ? v + "/10" : t("f_slide"));
  $("#so-" + k).textContent = v ? v + "/10" : t("f_slide");
}
const toStars = () => {
  var _a;
  return (_a = $("#feedback")) == null ? void 0 : _a.scrollIntoView({ block: "start" });
};
function tellOf(tok, kind = "", n = 0) {
  const f = kind === "feedback", h = f ? "#feedback" : "#complaint";
  if (f) {
    fb = { ...blank(), ride: tok, stars: n };
    told.lastF = told.tokF = null;
  } else {
    say = { ...blank(), ride: tok };
    told.last = told.tok = null;
  }
  drawComplaint();
  if (location.hash !== h) location.hash = h;
  else if (f) toStars();
}
async function loadTold() {
  if (!told.tokens.length) return;
  const r = await rpc("p_complaints", { tokens: told.tokens });
  for (const k in r) if (told.seen[k] && !told.seen[k].done && r[k].done) chime();
  told.seen = { ...told.seen, ...r };
  drawComplaint();
  drawRides();
}
document.addEventListener("click", (e) => {
  var _a;
  const b = e.target.closest("[data-tell],[data-rate],[data-cr],[data-ck],[data-cs],[data-c]");
  if (!b) return;
  const d = b.dataset;
  if (d.tell) return tellOf(d.tell);
  if (d.rate) return tellOf(d.rate, "feedback", +b.value);
  if (d.cr != null) say.ride = d.cr || null;
  else if (d.ck) say.kind = d.ck;
  else if (d.cs != null) fb.stars = +b.value;
  else if (d.c === "againf") {
    fb = blank();
    told.lastF = null;
  } else {
    const k = rideNow();
    say = { ...blank(), ride: k && !told.rides[k] ? k : null };
    told.last = null;
  }
  drawComplaint();
  (_a = d.ck ? $(`[data-ck=${d.ck}]`) : d.cs != null ? $(`[data-cs][value="${fb.stars}"]`) : d.cr != null ? $(`[data-cr="${d.cr}"]`) : null) == null ? void 0 : _a.focus({ preventScroll: true });
});
$("#guide").addEventListener("input", (e) => {
  const { cf, ff, sl } = e.target.dataset;
  if (cf) say[cf] = e.target.value;
  if (ff) fb[ff] = e.target.value;
  if (sl) {
    fb.sl[sl] = +e.target.value;
    slide(sl);
  }
});
$("#guide").addEventListener("click", (e) => {
  const l = e.target.dataset.sl;
  if (l && !fb.sl[l]) {
    fb.sl[l] = +e.target.value;
    slide(l);
  }
});
$("#guide").addEventListener("submit", (e) => {
  const f = e.target.id === "ask-f";
  if (!f && e.target.id !== "ask-c") return;
  e.preventDefault();
  act(e.submitter, async () => {
    if (!f && !say.kind) {
      $(".kinds").classList.add("miss");
      return toast(t("e_pick_kind"));
    }
    const x = f ? fb : say, T1 = f ? "tokF" : "tok", marks = f ? Object.keys(SLIDES).filter((k) => fb.sl[k]).map((k) => `${SLIDES[k]} ${fb.sl[k]}/10`).join(", ") : "", body = [marks && marks + ".", x.body.trim()].filter(Boolean).join(" ");
    if (f && !fb.stars && body.length < 3) return toast(t("f_pick"));
    const tok = told[T1] || (told[T1] = secret()), ride = x.ride;
    const r = await rpc("p_complain", { token: tok, kind: f ? "feedback" : say.kind, body, stars: f && fb.stars || null, vehicle: ride ? "" : x.vehicle, phone: x.phone, ride, room: DEMO || null });
    told.tokens = [tok, ...told.tokens].slice(0, 10);
    told.seen[tok] = r;
    told[T1] = null;
    told[f ? "lastF" : "last"] = tok;
    if (ride) {
      told.rides[ride] = tok;
      if (!f) rides[ride].problem = r.kind;
    }
    store.set("told", told.tokens);
    store.set("toldrides", told.rides);
    if (f) fb = blank();
    else say = blank();
    drawComplaint();
    drawRides();
    if (f) toStars();
    else scrollTo({ top: 0 });
  });
});
function pickRide() {
  const k = rideNow();
  if (!onTell() || !k) return;
  if (!fb.ride && !fb.stars && !told.lastF) fb.ride = k;
  if (!say.kind && !say.ride && !told.last && !told.rides[k]) {
    say.ride = k;
    drawComplaint();
  }
}
addEventListener("hashchange", () => {
  if (!onTell()) return void (told.last = told.lastF = null);
  pickRide();
  drawComplaint();
  if (location.hash === "#feedback") toStars();
});
const allTold = () => {
  drawBand();
  drawComplaint();
};
document.addEventListener("lang", allTold);
document.addEventListener("info", allTold);
allTold();
if (location.hash === "#feedback") setTimeout(toStars, 300);
poll(loadTold, () => DEMO ? 2e3 : Object.values(told.seen).some((c) => !c.done && c.kind !== "feedback") ? 2e4 : 12e4);

"use strict";
var _a;
lang = "en";
let token = store.get("staff"), B = null, tab = DEMO ? new URLSearchParams(location.search).get("show") === "tell" ? "complaints" : "stays" : "live", edit = null, q = "";
const TABS = DEMO ? { stays: "Tent City", complaints: "Complaints", places: "Parking and facilities", live: "Live rides" } : { live: "Live rides", book: "Book for someone", complaints: "Complaints", find: "Find a ride", drivers: "Drivers", stays: "Tent City", notices: "Notices", programme: "Programme", places: "Parking and facilities", numbers: "Phone numbers", setup: "Setup list", routes: "Routes and stops", staff: "Staff and records", settings: "Settings" };
const GROUPS = DEMO ? { "": Object.keys(TABS) } : { "Every day": ["live", "complaints", "book", "find", "drivers", "stays"], "What visitors see": ["notices", "programme", "places", "numbers"], "Setting up": ["setup", "routes", "staff", "settings"] };
const NAMES = { waiting: "Waiting", offered: "Asking driver", accepted: "Driver coming", arrived: "Driver reached", onboard: "On ride" };
const KINDS = { parking: "Parking", medical: "Medical", toilet: "Toilets", water: "Drinking water", help: "Help desk", police: "Police", langar: "Langar", cloak: "Cloakroom", bus: "Bus stop" }, STATES = { open: "Open", full: "Full", closed: "Hidden" }, ASK = { requested: "Waiting", confirmed: "Confirmed", declined: "Declined", cancelled: "Cancelled" };
let P = null, F = null, find2 = "", S = null, show1 = "requested", find1 = "";
const ERR = { easy_pin: "That PIN is too easy to guess. Do not use one like 1111 or 1234.", short_find: "Type a ride number, at least 4 digits of a phone number, or at least 4 characters of the vehicle number.", bad_staff: "Use 3 to 30 small letters or digits for the name, such as ravi.kumar.", chief_only: "Only the main login can do this.", own_login: "You cannot stop your own login.", bad_contact: "Write the name in English and a phone number of 3 to 13 digits.", bad_event: "Check the dates and the English name of the event.", no_beds: "First set how many people the app may place each night, under “Tent City settings” below.", beds_full: "Not enough places on one of those nights. Raise the number of places or decline.", stay_gone: "The pilgrim has cancelled this request.", bad_reply: "The tent or the message is too long.", need_link: "Give a phone number or a web address where places are booked.", bad_stay_settings: "Check the numbers and dates. A web address must start with https://", bad_place: "Choose the type, write the English name, and give latitude (about 25.6) and longitude (about 85.2).", driver_busy: "That driver is off duty or already has a ride.", vehicle_exists: "That vehicle number is already registered.", bad_driver: "Check the name, 10-digit phone and vehicle number.", bad_pin: "The PIN must be 4 to 6 digits.", bad_stop: "Fill in the name in all three languages, and both position numbers or neither. Latitude is about 25.6 and longitude about 85.2 in Patna.", bad_route: "Fill in the name in all three languages and choose at least two stops.", bad_notice: "Write a notice of 3 to 400 letters.", bad_settings: "One of the numbers is outside the allowed range.", short_password: "Use at least 10 characters.", too_late: "That ride has already ended.", bad_setup: "This setup link has been used or has expired. Ask for a new one.", route_closed: "No open route joins those two stops, or pickup or drop is not allowed there.", bad_phone: "Enter a correct 10-digit phone number.", bad_name: "Enter the name.", bad_party: "Too many people for one ride.", bad_login: "The user name or password is wrong." };
onError = (e) => {
  if (e.key === "signed_out") {
    token = null;
    store.set("staff", null);
    return DEMO ? location.replace("demo.html#" + DEMO + "-T") : show();
  }
  const m = String(e.key).match(/^row_(\d+): (.*)/);
  toast(m ? `Row ${m[1]}: ${ERR[m[2]] || m[2]} Nothing was saved.` : ERR[e.key] || errText(e));
};
const WHAT = { money: "Money was charged", rude: "Bad behaviour", unsafe: "FELT UNSAFE", other: "Other complaint", feedback: "Feedback" };
let K = null, show3 = "open";
const qr = (text) => {
  const q2 = qrcode(0, "M");
  q2.addData(text);
  q2.make();
  return new Safe(q2.createSvgTag({ cellSize: 4, margin: 2, scalable: true }));
};
const base = () => location.href.replace(/[^/]*$/, ""), joinUrl = () => base() + "driver#join-" + B.joining.code;
const waiting = () => B.drivers.filter((x) => x.pending), over = () => B.live.filter((x) => x.status === "waiting" && !x.away && Date.parse(B.now) - Date.parse(x.created_at) > 3e5);
const ALERTS = () => {
  const o = over(), P2 = B.problems, free = B.drivers.filter((d) => d.on_duty && d.online && !d.busy).length, lost = B.live.filter((b) => ["accepted", "arrived"].includes(b.status) && B.drivers.some((d) => d.id === b.driver && !d.online));
  return [
    ...B.complaints.list.map((c) => html`<li class="bad"><b>${WHAT[c.kind]}</b> <span>Complaint ${c.id}, ${time(c.at)}.${c.vehicle ? ` Vehicle ${plate(c.vehicle)}.` : ""}${c.phone ? html` Passenger <a href="tel:+91${c.phone}">${c.phone}</a>.` : ""}</span><button class="btn" data-tab="complaints">Open</button></li>`),
    ...B.complaints.open > B.complaints.list.length ? [html`<li class="bad"><b>${B.complaints.open - B.complaints.list.length} more complaints</b> <span>See Complaints.</span></li>`] : [],
    ...P2.map((p) => html`<li class="bad"><b>${WHAT[p.what]}</b> <span>Ride ${p.id}, ${time(p.at)}. Pilgrim <a href="tel:+91${p.phone}">${p.phone}</a>. Driver ${p.driver}, ${p.vehicle}, <a href="tel:+91${p.driver_phone}">${p.driver_phone}</a>.</span><button class="btn" data-do="solved" data-id="${p.id}">Settled</button></li>`),
    ...o.length ? [html`<li class="bad"><b>${o.length} waiting more than 5 minutes</b> <span>${free ? `${free} drivers are free but not on that route or too far away.` : "No driver is free. Ask more drivers to start duty."}</span></li>`] : [],
    ...lost.map((b) => html`<li><b>Ride ${b.id}: the driver’s phone is silent</b> <span>After 10 minutes the ride goes to another driver by itself.</span></li>`)
  ];
};
const when = (x) => new Date(x).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }), ENDED = { completed: "Completed", cancelled: "Cancelled", absent: "Passenger not found" };
const stopName = (i) => {
  var _a2;
  return (_a2 = B.info.stops.find((s) => s.id === i)) == null ? void 0 : _a2.en;
}, routeName = (i) => {
  var _a2;
  return ((_a2 = B.info.routes.find((r) => r.id === i)) == null ? void 0 : _a2.en) || "All routes";
};
const mins = (x) => Math.max(0, Math.round((Date.parse(B.now) - Date.parse(x)) / 6e4)) + " min", val = (i) => $("#" + i).value.trim(), num = (i) => val(i) === "" ? null : +val(i);
const f = (id, l, v = "", a = "") => html`<div><label for="${id}">${l}</label><input id="${id}" value="${v}" ${a}></div>`;
const chk = (id, l, on) => html`<label class="check"><input type="checkbox" id="${id}" ${on ? "checked" : ""}>${l}</label>`;
const pair = (s) => {
  const n = String(s);
  for (const x of [/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /[?&](?:q|query|destination|daddr|ll|center)=(?:loc:)?(-?\d+\.\d+)(?:,|%2C)\s*\+?(-?\d+\.\d+)/i, /@(-?\d+\.\d+),(-?\d+\.\d+)/, /(?:^|[^\d.])(-?\d{1,2}\.\d{2,})[\s,]+(-?\d{1,3}\.\d{2,})/]) {
    const m = n.match(x);
    if (m) return { lat: +m[1], lng: +m[2] };
  }
  return null;
};
const SHORT = /https:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps)\/[^\s,]+/, PATNA = { lat: 25.596, lng: 85.23 };
async function locate(s) {
  const p = pair(s);
  if (p) return p;
  const m = String(s).match(SHORT);
  if (!m || !CONFIG.resolver) return null;
  try {
    const r = await fetch(CONFIG.resolver + "?u=" + encodeURIComponent(m[0]), { signal: AbortSignal.timeout(15e3) });
    return r.ok ? await r.json() : null;
  } catch (e) {
    return null;
  }
}
const NOPOS = "Could not read the position. In Google Maps, press and hold the exact place, then copy the two numbers shown, such as 25.5960, 85.2300.";
const far0 = (p) => !DEMO && metres(p, PATNA) > 15e4;
async function line(x, n) {
  const p = await locate(x), bad = (m) => Object.assign(new Error(m), { key: "row_" + n + ": " + m });
  if (!p) throw bad(NOPOS);
  if (far0(p)) throw bad("That place is not near Patna. Check the position.");
  const rest = x.replace(/https?:\/\/\S+?(?=[,;]?(?:\s|$))/, "").replace(/\(?-?\d{1,2}\.\d{2,}[\s,]+-?\d{1,3}\.\d{2,}\)?/, "");
  return { ...p, part: rest.split(rest.includes("	") ? "	" : ",").map((y) => y.trim()).filter((y) => !y.includes("")) };
}
const lines = async (id) => {
  const out = [];
  let n = 0;
  for (const x of val(id).split("\n").filter((x2) => x2.trim())) out.push(await line(x, ++n));
  return out;
};
const WORDS = [["parking", /park/i], ["medical", /medic|hospital|doctor|health|ambul/i], ["toilet", /toilet|wash|latrine|urinal/i], ["water", /water|tanker|atm/i], ["help", /help|enquiry|info|lost/i], ["police", /police|thana/i], ["langar", /langar|food/i], ["cloak", /cloak|luggage|shoe/i], ["bus", /bus/i]], kindOf = (s) => {
  var _a2;
  return ((_a2 = WORDS.find(([, r]) => r.test(s || ""))) == null ? void 0 : _a2[0]) || "";
};
const EV = () => window.GUIDE.events.map((e) => {
  const o = B.programme.find((x) => x.key === e.id);
  return { key: e.id, id: o == null ? void 0 : o.id, day: (o == null ? void 0 : o.day) || e.from, until: (o == null ? void 0 : o.until) || ((o == null ? void 0 : o.day) ? o.day : e.to) || e.from, name: (o == null ? void 0 : o.name_en) || e.title.en, place: (o == null ? void 0 : o.place_en) || e.place.en, time: (o == null ? void 0 : o.time) || e.time || "", state: (o == null ? void 0 : o.state) || (e.status === "confirm" || !e.time ? "confirm" : "sure") };
}).concat(B.programme.filter((x) => !x.key).map((x) => ({ id: x.id, day: x.day, until: x.until || x.day, name: x.name_en, place: x.place_en || "", time: x.time, state: x.state }))).sort((a, b) => a.day < b.day ? -1 : a.day > b.day ? 1 : 0);
const TODO = () => {
  const S2 = B.info.stops, on = new Set(B.info.routes.filter((r) => r.open).flatMap((r) => r.stops)), set = S2.filter((s2) => s2.open && s2.lat != null && on.has(s2.id)), P2 = (k) => B.places.filter((p) => p.kind === "parking" === k && p.state !== "closed").length, D = B.drivers.filter((d) => d.active && !d.pending).length, E = EV().filter((e) => e.state === "confirm").length, s = B.settings;
  return [
    ["Pickup and drop points", set.some((x) => x.pickup) && set.some((x) => x.drop), `${set.filter((x) => x.pickup).length} pickup and ${set.filter((x) => x.drop).length} drop points have a position. Pilgrims can book only where a position is set.`, "routes", "Add points"],
    ["Drivers", D > 0, `${D} drivers can log in. Drivers can register themselves with a QR code.`, "drivers", "Add drivers"],
    ["Tent City", s.stay_mode !== "requests" || s.stay_beds != null, s.stay_mode === "link" ? "Pilgrims are sent to another number or website." : s.stay_mode === "closed" ? "Booking is closed." : s.stay_beds ? `Up to ${s.stay_beds} people each night.` : "Set how many people may be placed each night. Until then no request can be confirmed.", "stays", "Set places"],
    ["Parking", P2(true) > 0, `${P2(true)} parking places entered.`, "places", "Add parking"],
    ["Facilities", P2(false) > 0, `${P2(false)} places entered: toilets, water, medical, help desks and others.`, "places", "Add facilities"],
    ["Phone numbers", !!s.helpline && B.contacts.length > 0, `${s.helpline ? "The control room phone is " + s.helpline + "." : "The control room phone is not set."} ${B.contacts.length} event numbers entered.`, "numbers", "Add numbers"],
    ["Programme", !E, E ? `${E} events still need a time or confirmation.` : "Every event is confirmed.", "programme", "Check events"],
    ["Open the service", s.mode === "live", s.mode === "live" ? "The service is live." : s.mode === "paused" ? "Booking is paused." : "The app is in trial mode and says so. Change Mode to Live when everything above is ready.", "settings", "Open settings"]
  ];
};
function show() {
  $("#login").hidden = !!token || !!DEMO;
  $("#main").hidden = $("#out").hidden = !token || !B;
  if (token && B) {
    nums();
    tabs();
    draw();
  }
}
function tabs() {
  $("#page").textContent = $("#menu").textContent = TABS[tab];
  put($("#tabs"), html`${Object.entries(GROUPS).map(([g, l]) => html`<div>${g ? html`<p>${g}</p>` : ""}${l.map((k) => {
    const v = TABS[k];
    const n = k === "setup" ? TODO().filter((x) => !x[1]).length : k === "stays" ? B.stays_waiting : k === "drivers" ? waiting().length : k === "live" ? B.problems.length : k === "complaints" ? B.complaints.open : 0;
    return html`<button data-tab="${k}" aria-current="${k === tab ? "page" : "false"}">${v}${n ? html` <em>${n}</em>` : ""}</button>`;
  })}</div>`)}`);
}
function nums() {
  const c = (s) => B.live.filter((x) => s.includes(x.status)).length, d = B.today, m = (s) => s == null ? "–" : Math.round(s / 60 * 10) / 10 + " min", late = B.live.filter((x) => x.late).length;
  $("#modeName").textContent = DEMO ? "Demo, sample data" : { trial: "Trial mode", live: "Live", paused: "Booking paused" }[B.settings.mode];
  const big = [[c(["waiting", "offered"]), "waiting for a driver", over().length], [c(["accepted", "arrived"]), "driver coming or reached", late], [c(["onboard"]), "on a ride"], [B.drivers.filter((x) => x.on_duty && x.online).length + " / " + B.drivers.filter((x) => x.active && !x.pending).length, "drivers on duty"]];
  put($("#nums"), html`${big.map(([n, l, hot]) => html`<div class="${hot ? "hot" : ""}"><b>${n}</b>${l}</div>`)}<p>Today: ${d.completed} rides, ${d.people} people.${d.match_seconds == null ? "" : ` A driver confirms in ${m(d.match_seconds)} on average.`}${d.reach_seconds == null ? "" : ` A driver arrives in ${m(d.reach_seconds)} on average.`}${late ? html` <b>Drivers late: ${late}.</b>` : ""}</p>`);
}
const V = {
  setup: () => html`<p class="hint">Fill these in any order. Everything appears in the app within two minutes.</p><ul class="todo">${TODO().map(([n, ok, say, to, go]) => html`<li class="${ok ? "done" : ""}"><i aria-hidden="true">${ok ? "✓" : ""}</i><div><b>${n}</b><p>${say}</p></div><button class="btn ${ok ? "" : "main"}" data-tab="${to}">${ok ? "Change" : go}</button></li>`)}</ul>
    <p><a class="btn" href="demo.html" target="_blank" rel="noopener">Show the demo with sample data</a></p>`,
  numbers() {
    const c = B.contacts.find((x) => x.id === edit) || {};
    return html`<p class="hint">These appear at the top of “Help” in the app, above the regular numbers.</p>
    <form class="form" data-save="desk"><h3>Control room phone</h3>${f("n_help", "Shown on every page and to drivers", B.settings.helpline, "inputmode=tel")}<button class="btn main">Save</button></form>
    <form class="form" data-save="contact"><h3>${c.id ? "Change " + c.name_en : "Add an event number"}</h3>${f("n_en", "Name in English, such as “Event police”", c.name_en)}${f("n_hi", "Name in Hindi (blank uses English)", c.name_hi)}${f("n_pa", "Name in Punjabi (blank uses English)", c.name_pa)}${f("n_no", "Phone number", c.number, "inputmode=tel")}${f("n_hours", "Hours, such as 24x7", c.hours)}${chk("n_wa", "This is a WhatsApp number", c.whatsapp)}<button class="btn main">Save number</button>${c.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ""}</form>
    ${B.contacts.length ? html`<div class="scroll"><table><thead><tr><th>Name</th><th>Number</th><th>Hours</th><th></th></tr></thead><tbody>${B.contacts.map((x) => html`<tr><td>${x.name_en}</td><td>${x.whatsapp ? "WhatsApp " : ""}${x.number}</td><td>${x.hours}</td><td><button class="btn" data-do="editn" data-id="${x.id}">Change</button> <button class="btn" data-do="deln" data-id="${x.id}">Remove</button></td></tr>`)}</tbody></table></div>` : html`<p>No event numbers yet.</p>`}`;
  },
  programme: () => html`<p class="hint">Write the time as people should read it, such as 10:00. “To be confirmed” shows that note beside the event.</p>
    <div class="scroll"><table class="stack"><thead><tr><th>Event</th><th>From</th><th>Until</th><th>Time</th><th>State</th><th></th></tr></thead><tbody>${EV().map((e, i) => html`<tr data-ev="${i}"><td><b>${e.name}</b><br>${e.place}</td><td><input type="date" data-f="day" value="${e.day}" aria-label="From"></td><td><input type="date" data-f="until" value="${e.until}" aria-label="Until"></td><td><input data-f="time" value="${e.time}" maxlength="60" aria-label="Time"></td><td><select data-f="state" aria-label="State">${[["confirm", "To be confirmed"], ["sure", "Confirmed"], ["cancelled", "Cancelled"]].map(([k, v]) => html`<option value="${k}" ${k === e.state ? "selected" : ""}>${v}</option>`)}</select></td><td><button class="btn main" data-do="evsave" data-id="${i}">Save</button>${e.key ? "" : html` <button class="btn" data-do="evdel" data-id="${e.id}">Remove</button>`}</td></tr>`)}</tbody></table></div>
    <form class="form" data-save="event"><h3>Add an event</h3>${f("v_day", "Date", "", "type=date")}${f("v_until", "Until (blank for one day)", "", "type=date")}${f("v_time", "Time")}${f("v_en", "Name in English")}${f("v_hi", "Name in Hindi (blank uses English)")}${f("v_pa", "Name in Punjabi (blank uses English)")}${f("v_pen", "Place in English")}${f("v_phi", "Place in Hindi")}${f("v_ppa", "Place in Punjabi")}${chk("v_sure", "Confirmed", true)}<button class="btn main">Add event</button></form>`,
  live() {
    const free = B.drivers.filter((d) => d.on_duty && d.online && (!d.busy || B.settings.share_rides && B.live.some((b) => b.driver === d.id && b.status !== "offered")));
    return html`<p class="hint">Rides are matched to drivers automatically. Use “Send driver” only to step in. Green drivers are free, orange ones are on a ride, and grey ones have stopped sending their position.</p>
    ${B.live.length ? html`<div class="scroll"><table class="stack"><thead><tr><th>No.</th><th>State</th><th>Since booking</th><th>Pilgrim</th><th>Boarding code</th><th>People</th><th>From and to</th><th>Driver</th><th>Step in</th></tr></thead><tbody>${B.live.map((b) => {
      const d = B.drivers.find((x) => x.id === b.driver);
      return html`<tr class="${b.late ? "late" : ""}"><td data-l="Ride">${b.id}</td><td><span class="pill ${b.status}">${NAMES[b.status]}</span>${b.late ? " late" : ""}${b.away ? html`<br>App closed, so no driver is sent` : ""}${b.code_tries >= 5 ? " code locked" : ""}</td><td data-l="Since booking">${mins(b.created_at)}</td><td>${b.name}<br>${b.phone}</td><td data-l="Boarding code">${b.code}</td><td data-l="People">${b.party}${b.assist ? ", needs help" : ""}</td><td>${stopName(b.from)} →<br>${stopName(b.to)}</td><td>${d ? html`${d.vehicle}<br>${d.name}, ${d.phone}${B.live.filter((x) => x.driver === b.driver).length > 1 ? html`<br>Shared with ride ${B.live.filter((x) => x.driver === b.driver && x.id !== b.id).map((x) => x.id).join(", ")}` : ""}` : "–"}</td>
      <td>${DEMO ? "" : b.status === "onboard" ? "" : html`<select data-assign="${b.id}" aria-label="Send driver for ride ${b.id}"><option value="">Send driver…</option>${free.map((x) => html`<option value="${x.id}">${x.vehicle} ${x.name}${x.busy ? ", has passengers" : ""}</option>`)}</select> `}${DEMO ? "" : html`<button class="btn" data-do="cancel" data-id="${b.id}">Cancel</button>`}</td></tr>`;
    })}</tbody></table></div>` : html`<p>No rides in progress.</p>`}`;
  },
  book() {
    const o = (id, l, x) => html`<div><label for="${id}">${l}</label><select id="${id}"><option value="">Choose</option>${x.map((s) => html`<option value="${s.id}">${s.en}</option>`)}</select></div>`, S2 = B.info.stops.filter((s) => s.open);
    return html`<p class="hint">For a pilgrim standing at a pickup point without a phone. This skips the location check, so first make sure they are there. Afterwards tell them the boarding code shown under Live rides.</p>
    <form class="form" data-save="book"><h3>Book for a pilgrim</h3>${o("k_from", "Pickup point", S2.filter((s) => s.pickup))}${o("k_to", "Drop point", S2.filter((s) => s.drop))}${f("k_name", "Name")}${f("k_phone", "Phone the driver can call")}${f("k_party", "People", 1, "inputmode=numeric")}${chk("k_assist", "Elderly or disabled")}<button class="btn main">Book ride</button></form>`;
  },
  complaints() {
    if (!K) return html`<p>Loading…</p>`;
    const n = K.counts;
    return html`<p class="hint">Passengers send these from the red Complain button. The driver does not see them. Call the passenger, deal with the driver, then press Settled; the passenger sees that it was settled.</p>
    <div class="acts seg3">${[["open", "Open", n.open], ["done", "Settled", n.done], ["feedback", "Feedback", n.feedback]].map(([k, l, c]) => html`<button class="btn ${show3 === k ? "main" : ""}" data-do="cshow" data-show="${k}" aria-pressed="${show3 === k}">${l} ${c}</button>`)}</div>
    ${show3 === "feedback" && n.stars ? html`<p><b>${n.stars} out of 5</b> on average</p>` : ""}
    ${!K.list.length ? html`<p>${show3 === "open" ? "No open complaints." : "Nothing here yet."}</p>` : html`<div class="scroll"><table class="stack"><thead><tr><th>No.</th><th>When</th><th>What</th><th>Passenger</th><th>Driver</th><th></th></tr></thead><tbody>${K.list.map((c) => html`<tr class="${c.kind === "unsafe" && !c.done ? "late" : ""}"><td data-l="Complaint">${c.id}</td><td data-l="When">${when(c.at)}</td>
      <td><b>${WHAT[c.kind]}${c.stars ? `, ${c.stars} of 5` : ""}</b>${c.body ? html`<br><span class="wrapany">${c.body}</span>` : ""}</td>
      <td data-l="Passenger">${c.name && c.name !== "-" ? html`${c.name}<br>` : ""}${[.../* @__PURE__ */ new Set([c.phone, c.ride_phone])].filter((x) => x && x !== "-").map((x) => html`<a href="tel:+91${x}">${x}</a> `)}${!c.phone && !c.ride_phone ? "No number given" : ""}${c.ride ? html`<br>Ride ${c.ride}: ${stopName(c.from)} → ${stopName(c.to)}` : ""}</td>
      <td data-l="Driver">${c.vehicle ? html`<b>${plate(c.vehicle)}</b><br>` : ""}${c.driver ? html`${c.driver}${c.driver_phone && c.driver_phone !== "-" ? html`, <a href="tel:+91${c.driver_phone}">${c.driver_phone}</a>` : ""}` : c.vehicle ? "Not a registered vehicle" : "Not given"}${c.times > 1 ? html`<br><b>${c.times} complaints so far</b>` : ""}</td>
      <td>${c.kind === "feedback" ? "" : html`<button class="btn ${c.done ? "" : "main"}" data-do="${c.done ? "creopen" : "csettle"}" data-id="${c.id}">${c.done ? "Open again" : "Settled"}</button>`}</td></tr>`)}</tbody></table></div>`}`;
  },
  stays() {
    var _a2;
    if (!S) return html`<p>Loading…</p>`;
    const s = B.settings, day = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
    return html`<p class="hint">Pilgrims send requests from the app. Nobody is told they have a place until you press Confirm, and the app never confirms more people than the number of places you set.</p>
    <div class="scroll"><table><thead><tr><th>Night of</th>${S.nights.map((n) => html`<th>${day(n.day)}</th>`)}</tr></thead><tbody><tr><td>Confirmed${s.stay_beds ? ` of ${s.stay_beds}` : ""}</td>${S.nights.map((n) => html`<td><b>${n.confirmed}</b></td>`)}</tr><tr><td>Still waiting</td>${S.nights.map((n) => html`<td>${n.requested}</td>`)}</tr></tbody></table></div>
    <div class="bar2 find"><div><label for="t_show">Show</label><select id="t_show">${Object.entries(ASK).map(([k, v]) => html`<option value="${k}" ${k === show1 ? "selected" : ""}>${v} (${S.counts[k]})</option>`)}</select></div>${f("t_find", "Find by name, phone or request number", find1)}<button class="btn" data-do="tfind">Search</button><button class="btn" data-do="tcopy">Copy this list for Excel</button></div>
    ${S.list.length ? html`<div class="scroll"><table class="stack"><thead><tr><th>No.</th><th>Pilgrim</th><th>People</th><th>Arrives</th><th>Leaves</th><th>Tent or block</th><th>Message to the pilgrim</th><th></th></tr></thead><tbody>${S.list.map((x) => html`<tr><td data-l="Request">${x.id}</td><td><b>${x.name}</b><br><a href="tel:+91${x.phone}">${x.phone}</a></td><td data-l="People">${x.people}${x.assist ? ", needs help" : ""}</td><td data-l="Arrives">${day(x.arrive)}</td><td data-l="Leaves">${day(x.leave)}</td>${x.status === "cancelled" ? html`<td>${x.tent}</td><td>${x.reply}</td><td></td>` : html`<td><input id="tt${x.id}" value="${x.tent}" maxlength="80" placeholder="Tent, such as Block B 14" aria-label="Tent for request ${x.id}"></td><td><input id="tr${x.id}" value="${x.reply}" maxlength="300" placeholder="Message, if needed" aria-label="Message for request ${x.id}"></td><td><button class="btn main" data-do="tyes" data-id="${x.id}">${x.status === "confirmed" ? "Save" : "Confirm"}</button> ${x.status === "declined" ? "" : html`<button class="btn" data-do="tno" data-id="${x.id}">${x.status === "confirmed" ? "Withdraw" : "Decline"}</button>`}</td>`}</tr>`)}</tbody></table></div>${S.list.length === 300 ? html`<p class="hint">The first 300 are shown.</p>` : ""}` : html`<p>No requests here.</p>`}
    ${DEMO ? html`<form class="form" data-save="tent">${f("t_beds", "People the app may place each night", s.stay_beds, "inputmode=numeric")}<button class="btn main">Save</button></form>` : html`<form class="form" data-save="tent"><h3>Tent City settings</h3><div><label for="t_mode">Booking</label><select id="t_mode">${[["requests", "Take requests in this app"], ["link", "Send pilgrims to another number or website"], ["closed", "Closed"]].map(([k, v]) => html`<option value="${k}" ${k === s.stay_mode ? "selected" : ""}>${v}</option>`)}</select></div>${f("t_beds", "People the app may place each night", (_a2 = s.stay_beds) != null ? _a2 : "", "inputmode=numeric")}${f("t_max", "Most people in one request", s.stay_max_people, "inputmode=numeric")}${f("t_from", "First night", s.stay_from, "type=date")}${f("t_to", "Last day to leave", s.stay_to, "type=date")}${f("t_phone", "Booking phone, if booked elsewhere", s.stay_phone)}${f("t_url", "Booking website, if booked elsewhere", s.stay_url, "placeholder=https://")}<button class="btn main">Save Tent City settings</button></form>`}`;
  },
  places() {
    const p = B.places.find((x) => x.id === edit) || {}, sel = (id, l, o, v) => html`<div><label for="${id}">${l}</label><select id="${id}">${Object.entries(o).map(([k, n]) => html`<option value="${k}" ${k === v ? "selected" : ""}>${n}</option>`)}</select></div>`;
    return html`<p class="hint">Pilgrims see only the places entered here, nearest first, with a button that opens directions in their phone’s maps app. Mark a parking place “Full” to send people to another one.</p>
    <form class="form" data-save="place"><h3>${p.id ? "Change " + p.name_en : "Add a place"}</h3>${sel("q_kind", "Type", KINDS, p.kind)}${f("q_en", "Name in English", p.name_en)}${f("q_hi", "Name in Hindi (blank uses English)", p.name_hi)}${f("q_pa", "Name in Punjabi (blank uses English)", p.name_pa)}${f("q_note", "Note, such as “Buses only”", p.note)}${f("s_pos", "Paste the Google Maps link or position here")}${f("s_lat", "Latitude", p.lat)}${f("s_lng", "Longitude", p.lng)}${sel("q_state", "State", STATES, p.state)}<p class="full hint">The position fills in from a Google Maps link, from numbers such as 25.5960, 85.2300, or by tapping the place on the map above.</p><button type="button" class="btn" data-do="here">Use where I am standing</button><button class="btn main">Save place</button>${p.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ""}</form>
    <details><summary>Add many places at once</summary><form class="form" data-save="places"><div class="full"><label for="pcsv">One place per line: type, name, and a Google Maps link or position. If you like, add a note, the Hindi name and the Punjabi name</label><textarea id="pcsv" rows="6" placeholder="parking, Name of the ground, 25.5900, 85.2000, Buses only\ntoilet, Name of the place, https://maps.app.goo.gl/…"></textarea><p class="hint">Types: ${Object.keys(KINDS).join(", ")}. You can copy the rows straight from Excel.</p></div><button class="btn main">Add all</button></form></details>
    ${B.places.length ? html`<div class="scroll"><table><thead><tr><th>Type</th><th>Name</th><th>Note</th><th>Position</th><th>State</th><th></th></tr></thead><tbody>${B.places.map((x) => html`<tr><td>${KINDS[x.kind]}</td><td>${x.name_en}${x.name_hi === x.name_en ? "" : html`<br>${x.name_hi}`}</td><td>${x.note}</td><td><a href="${mapUrl(x)}" target="_blank" rel="noopener">${x.lat}, ${x.lng}</a></td><td><select data-state="${x.id}" aria-label="State of ${x.name_en}">${Object.entries(STATES).map(([k, n]) => html`<option value="${k}" ${k === x.state ? "selected" : ""}>${n}</option>`)}</select></td><td><button class="btn" data-do="editp" data-id="${x.id}">Change</button></td></tr>`)}</tbody></table></div>` : html`<p>No places yet.</p>`}`;
  },
  drivers() {
    const d = B.drivers.find((x) => x.id === edit) || {}, s = q.toLowerCase(), L = B.drivers.filter((x) => (x.vehicle + x.name + x.phone).toLowerCase().includes(s));
    return html`<div id="joinbox">${V.joinbox()}</div>
    <form class="form" data-save="driver"><h3>${d.id ? "Change driver " + d.vehicle : "Add a driver"}</h3>${f("d_name", "Name", d.name)}${f("d_phone", "Phone", d.phone)}${f("d_vehicle", "Vehicle number", d.vehicle)}${f("d_pin", d.id ? "New PIN (blank keeps the old one)" : "PIN, 4 to 6 digits")}
    <div><label for="d_route">Route</label><select id="d_route"><option value="">All routes</option>${B.info.routes.map((r) => html`<option value="${r.id}" ${r.id === d.route ? "selected" : ""}>${r.en}</option>`)}</select></div>${chk("d_active", "Allowed to drive", d.active !== false)}<button class="btn main">Save driver</button>${d.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ""}</form>
    <details><summary>Add many drivers at once</summary><form class="form" data-save="import"><div class="full"><label for="csv">One driver per line: name, phone, vehicle number, PIN, route number (blank for all)</label><textarea id="csv" rows="6" placeholder="Name, 9000000000, BR01ER1234, 4321, 1"></textarea><p class="hint">Route numbers: ${B.info.routes.map((r) => r.id + " " + r.en).join(", ")}</p></div><button class="btn main">Add all</button></form></details>
    <div><label for="find">Find a driver</label><input id="find" value="${q}"></div>
    <div class="scroll"><table><thead><tr><th>Vehicle</th><th>Name</th><th>Phone</th><th>Route</th><th>State</th><th>Rides today</th><th></th></tr></thead><tbody id="dl">${rowsD(L)}</tbody></table></div>`;
  },
  joinbox: () => html`${waiting().length ? html`<h3>Waiting for your approval</h3><p class="hint">These drivers registered by themselves. Check the vehicle and phone number, then approve.</p><ul class="alerts">${waiting().map((x) => html`<li><b>${x.vehicle}</b> <span>${x.name}, <a href="tel:+91${x.phone}">${x.phone}</a></span><button class="btn main" data-do="approve" data-id="${x.id}">Approve</button><button class="btn" data-do="refuse" data-id="${x.id}">Refuse</button></li>`)}</ul>` : ""}
    <div class="join2"><div><h3>Register drivers with a QR code</h3>${B.joining ? html`<p>A driver scans this, fills in name, phone, vehicle number and a PIN, and can start duty at once. It works until ${new Date(B.joining.until).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" })}. Show it only to drivers you have checked.</p><div class="acts"><button class="btn" data-do="joincopy">Copy the link</button><button class="btn" data-do="joinprint">Print</button><button class="btn" data-do="joinoff">Stop this code</button></div>` : html`<p>Show the code at the registration desk. Drivers who scan it need no further approval. </p><div class="acts"><button class="btn main" data-do="joinon">Make a code for 12 hours</button></div>`}
      <h3>Address for drivers</h3><p class="wrapany"><b>${base().replace(/^https?:\/\//, "")}driver</b></p><p class="hint">Any driver can open this, register and then wait here for your approval. Passengers use the home page.</p><div class="acts"><button class="btn" data-do="drivercopy">Copy the address</button></div></div>${B.joining ? html`<div class="qr">${qr(joinUrl())}</div>` : ""}</div>`,
  routes() {
    const r = (edit == null ? void 0 : edit.r) && B.info.routes.find((x) => x.id === edit.r) || {}, s = (edit == null ? void 0 : edit.s) && B.info.stops.find((x) => x.id === edit.s) || {}, link = base();
    return html`<form class="form" data-save="stops"><h3>Paste pickup and drop points</h3><div class="full"><label for="scsv">One point per line: name, pickup or drop or both, and a Google Maps link or position. If you like, add the route name, the Hindi name and the Punjabi name</label><textarea id="scsv" rows="5" placeholder="Kangan Ghat, pickup, 25.6001, 85.2326&#10;Takht Sahib, drop, https://maps.app.goo.gl/…"></textarea><p class="hint">A name already in the list gets the new position. Points without a route name join one shared route, so any of its pickup points can book to any of its drop points.</p></div><button class="btn main">Save points</button></form>
    <p class="hint">Until you tick “Confirmed by the administration”, pilgrims see the route marked as proposed. Closing a route cancels bookings on it that no driver has accepted.</p>
    <div class="scroll"><table><thead><tr><th>No.</th><th>Route</th><th>Stops in order</th><th>State</th><th></th></tr></thead><tbody>${B.info.routes.map((x) => html`<tr><td>${x.id}</td><td>${x.en}</td><td>${x.stops.map(stopName).join(" → ")}</td><td><span class="pill ${x.open ? "on" : ""}">${x.open ? "Open" : "Closed"}</span>${x.confirmed ? "" : " proposed"}</td><td><button class="btn" data-do="toggle" data-id="${x.id}">${x.open ? "Close now" : "Open"}</button> <button class="btn" data-do="editr" data-id="${x.id}">Change</button></td></tr>`)}</tbody></table></div>
    <form class="form" data-save="route"><h3>${r.id ? "Change " + r.en : "Add a route"}</h3>${f("r_hi", "Name in Hindi", r.hi)}${f("r_pa", "Name in Punjabi", r.pa)}${f("r_en", "Name in English", r.en)}${f("r_stops", "Stop numbers in order", (r.stops || []).join(", "), "")}${chk("r_open", "Open", r.open !== false)}${chk("r_conf", "Confirmed by the administration", r.confirmed)}<button class="btn main">Save route</button>${r.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ""}</form>
    <div class="scroll"><table><thead><tr><th>No.</th><th>Stop</th><th>Allowed</th><th>Position</th><th>Booking link for posters here</th><th></th></tr></thead><tbody>${B.info.stops.map((x) => html`<tr><td>${x.id}</td><td>${x.en}${x.open ? "" : " (closed)"}<br>${x.hi}</td><td>${[x.pickup && "Pickup", x.drop && "Drop"].filter(Boolean).join(" and ") || "Neither"}</td><td>${x.lat != null ? html`<a href="${mapUrl(x)}" target="_blank" rel="noopener">${x.lat}, ${x.lng}</a>` : html`<b>${x.pickup ? "Not set, so nobody can book here" : "Not set"}</b>`}</td><td>${link}?stop=${x.id}</td><td><button class="btn" data-do="edits" data-id="${x.id}">Change</button></td></tr>`)}</tbody></table></div>
    <div class="join2"><div><h3>Boards for the pickup points</h3><p>One printed page for each pickup point, with its name and a QR code that opens booking there.</p>${chk("bd_on", "Let people book with the board when their phone cannot find its location", B.info.board)}<p class="hint">With this on, someone who photographs a board could book from elsewhere. Turn it on only where many phones fail to find their location.</p><div class="acts"><button class="btn main" data-do="boards">Print the boards</button></div></div></div>
    <form class="form" data-save="stop"><h3>${s.id ? "Change " + s.en : "Add a stop"}</h3>${f("s_hi", "Name in Hindi", s.hi)}${f("s_pa", "Name in Punjabi", s.pa)}${f("s_en", "Name in English", s.en)}${f("s_map", "Words to search on the map", s.map)}${f("s_pos", "Paste the Google Maps link or position here")}${f("s_lat", "Latitude", s.lat)}${f("s_lng", "Longitude", s.lng)}${chk("s_pick", "Pickup allowed", s.pickup !== false)}${chk("s_drop", "Drop allowed", s.drop !== false)}${chk("s_open", "Open", s.open !== false)}<p class="full hint">The position fills in from a Google Maps link, from numbers such as 25.5960, 85.2300, or by tapping the place on the map above.</p><button type="button" class="btn" data-do="here">Use where I am standing</button><button class="btn main">Save stop</button>${s.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ""}</form>`;
  },
  find: () => html`<p class="hint">For lost luggage, a complaint or a missing person. Finds finished rides too.</p>
    <form class="form" data-save="find">${f("w_find", "Ride number, phone number or vehicle number", find2)}<button class="btn main">Find</button></form>
    ${!F ? "" : F.length ? html`<div class="scroll"><table class="stack"><thead><tr><th>Ride</th><th>When</th><th>Passenger</th><th>From and to</th><th>Driver</th><th>How it ended</th></tr></thead><tbody>${F.map((x) => html`<tr><td data-l="Ride">${x.id}</td><td data-l="When">${when(x.started_at || x.created_at)}</td><td>${x.phone === "-" ? "Details erased" : html`<b>${x.name}</b>, ${x.party}<br><a href="tel:+91${x.phone}">${x.phone}</a>`}</td><td>${stopName(x.from)} →<br>${stopName(x.to)}</td><td>${x.vehicle ? html`<b>${x.vehicle}</b><br>${x.driver}, <a href="tel:+91${x.driver_phone}">${x.driver_phone}</a>` : "None"}</td><td>${ENDED[x.status] || NAMES[x.status]}${x.ended_at ? ", " + time(x.ended_at) : ""}${x.problem ? html`<br><b class="badt">${WHAT[x.problem]}</b>` : ""}</td></tr>`)}</tbody></table></div>${F.length === 100 ? html`<p class="hint">The newest 100 are shown.</p>` : ""}` : html`<p>No ride found.</p>`}`,
  staff() {
    if (!P) return html`<p>Loading…</p>`;
    if (!P.chief) return html`<p>Only the main login can add staff and see the record of changes. You can change your own password under Settings.</p>`;
    return html`<p class="hint">Give each person a login of their own. Then the record below shows who did what, and one person can be stopped without changing everyone’s password.</p>
    <form class="form" data-save="staff"><h3>Add a person</h3>${f("y_name", "Login name, such as ravi.kumar", "", "autocapitalize=none autocomplete=off")}<button class="btn main">Make their link</button><p class="full hint">The link works once, for one day. The person opens it and chooses a password. The same button gives a new link to someone who forgot their password.</p></form>
    ${P.link ? html`<div class="join2"><div><h3>Link for ${P.link.name}</h3><p>Send it only to ${P.link.name}. It is shown only now.</p><p class="hint wrapany">${P.link.url}</p><div class="acts"><button class="btn main" data-do="linkcopy">Copy the link</button></div></div><div class="qr">${qr(P.link.url)}</div></div>` : ""}
    <div class="scroll"><table><thead><tr><th>Login</th><th>State</th><th></th></tr></thead><tbody>${P.staff.map((x) => html`<tr><td><b>${x.name}</b>${x.chief ? ", main login" : ""}</td><td><span class="pill ${x.active ? "on" : ""}">${!x.active ? "Stopped" : x.on ? "Logged in" : "Can log in"}</span></td><td>${x.active && x.id !== P.me ? html`<button class="btn" data-do="stopstaff" data-id="${x.id}">Stop this login</button>` : ""}</td></tr>`)}${P.invited.map((x) => html`<tr><td>${x.name}</td><td><span class="pill">Link not used yet</span></td><td></td></tr>`)}</tbody></table></div>
    <h3>Who did what, latest first</h3><div class="scroll"><table><thead><tr><th>When</th><th>Login</th><th>Action</th><th>Detail</th></tr></thead><tbody>${P.log.map((x) => html`<tr><td>${when(x.at)}</td><td>${x.name}</td><td>${x.action}</td><td>${x.detail}</td></tr>`)}</tbody></table></div>
    <form class="form" data-save="erase"><h3>Erase names and phone numbers after the Mela</h3>${f("z_days", "From rides and stays that ended this many days ago", 7, "inputmode=numeric")}<div><label for="z_pass">Your password</label><input id="z_pass" type="password" autocomplete="current-password"></div><button class="btn main">Erase for good</button><p class="full hint">This cannot be undone. Lost luggage and complaints can no longer be traced for those rides. The daily counts stay.</p></form>`;
  },
  notices: () => html`<form class="form" data-save="notice"><div class="full"><label for="n_body">Notice shown to every pilgrim. Write it in each language that is needed.</label><textarea id="n_body" rows="3" maxlength="400"></textarea></div><button class="btn main">Show notice</button></form><ul class="notes">${B.info.notices.map((n) => html`<li>${n.body}<small>${time(n.at)}</small><button class="btn quiet" data-do="unnotice" data-id="${n.id}">Remove</button></li>`)}</ul>`,
  settings() {
    const s = B.settings;
    return html`<form class="form" data-save="settings"><h3>Service</h3><div><label for="x_mode">Mode</label><select id="x_mode">${[["trial", "Trial, shows a warning"], ["live", "Live"], ["paused", "Pause new bookings"]].map(([k, v]) => html`<option value="${k}" ${k === s.mode ? "selected" : ""}>${v}</option>`)}</select></div>${f("x_help", "Control room phone", s.helpline)}${f("x_offer", "Seconds a driver has to answer", s.offer_seconds)}${f("x_late", "Minutes before a driver counts as late", s.late_minutes)}${f("x_absent", "Minutes a driver waits for a pilgrim", s.absent_minutes)}${f("x_m", "Metres from the stop that count as reached", s.arrive_metres)}${f("x_pick", "Metres from the pickup point where booking opens", s.pickup_metres)}${f("x_party", "Seats in one e-rickshaw", s.max_party)}${chk("x_share", "Offer the free seats to other groups on the same route, from the stops still ahead", s.share_rides)}<button class="btn main">Save settings</button></form>
    <form class="form" data-save="report"><h3>Daily report</h3><p class="full">Rides, people and waiting time for each day and route, without names or phone numbers.</p><button class="btn main">Copy for Excel</button></form>
    <form class="form" data-save="block"><h3>Block a phone number that makes false bookings</h3>${f("b_phone", "Phone")}<button class="btn main">Block</button><button class="btn" value="un">Unblock</button></form>
    <form class="form" data-save="password"><h3>Change your password</h3>${f("p_old", "Old password", "", "")}${f("p_new", "New password, 10 characters or more", "", "")}<button class="btn main">Change password</button></form>`;
  }
};
const rowsD = (L) => html`${L.map((x) => html`<tr><td><b>${x.vehicle}</b></td><td>${x.name}</td><td>${x.phone}</td><td>${routeName(x.route)}</td><td><span class="pill ${x.on_duty && x.online ? "on" : ""}">${x.pending ? "Waiting for approval" : !x.active ? "Not allowed" : x.busy ? "On a ride" : x.on_duty ? x.online ? "Free" : "Phone offline" : "Off duty"}</span></td><td>${x.done}</td><td><button class="btn" data-do="editd" data-id="${x.id}">Change</button></td></tr>`)}`;
function draw(force = true) {
  const A = tab === "live" && !DEMO ? ALERTS() : [];
  $("#alerts").hidden = !A.length;
  put($("#alerts"), html`${A}`);
  const el = $("#tab");
  if (!force) {
    drawMap();
    if (tab === "live" && !el.contains(document.activeElement)) put(el, V.live());
    if (tab === "drivers" && $("#joinbox")) put($("#joinbox"), V.joinbox());
    if (tab === "drivers" && $("#dl")) put($("#dl"), rowsD(B.drivers.filter((x) => (x.vehicle + x.name + x.phone).toLowerCase().includes(q.toLowerCase()))));
    return;
  }
  el._h = null;
  put(el, V[tab]());
  el.querySelectorAll("#p_old,#p_new").forEach((e) => e.type = "password");
  drawMap();
}
let setup = (_a = location.hash.match(/^#setup-([a-z0-9]{20,})$/)) == null ? void 0 : _a[1];
if (setup) {
  history.replaceState(null, "", location.pathname);
  token = null;
  store.set("staff", null);
  $("#login h2").textContent = "Choose your password";
  $("#userbox").hidden = true;
  $("label[for=pass]").textContent = "New password, 10 characters or more";
  $("#pass").autocomplete = "new-password";
  $("#login .main").textContent = "Save and log in";
}
const typing = () => $("#tab").contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || [...document.querySelectorAll("#tab [id^=tt],#tab [id^=tr]")].some((x) => x.value !== x.defaultValue);
const load = async (force) => {
  const k = token, r = await rpc("c_board", { token });
  if (k !== token) return;
  r.complaints || (r.complaints = { open: 0, last: 0, list: [] });
  const first = !B, c0 = B == null ? void 0 : B.complaints, was = B == null ? void 0 : B.stays_waiting, p0 = B == null ? void 0 : B.problems.length, w0 = B && waiting().length;
  r.problems || (r.problems = []);
  B = r;
  if (first) {
    if (!DEMO && r.settings.mode === "trial") tab = "setup";
    show();
    if (tab === "stays") await loadStays();
    if (tab === "complaints") await loadComplaints();
  } else {
    nums();
    if (was !== r.stays_waiting || p0 !== r.problems.length || c0.open !== r.complaints.open || w0 !== waiting().length) tabs();
    if (tab === "complaints" && (c0.open !== r.complaints.open || c0.last !== r.complaints.last)) await loadComplaints();
    if (r.complaints.last > c0.last && r.complaints.open > 0) {
      chime();
      toast("New complaint from a passenger. See Complaints.");
    } else if (r.problems.length > p0) {
      chime();
      toast("A pilgrim has reported a problem. See Live rides.");
    } else if (waiting().length > w0) {
      chime();
      toast("A new driver is waiting for approval", false);
    }
    draw(force === true);
    if (r.stays_waiting > was) {
      chime();
      toast("New Tent City request", false);
    }
    if (tab === "stays" && show1 === "requested" && S && r.stays_waiting !== S.counts.requested && !typing()) await loadStays();
  }
};
$("#login").onsubmit = (e) => {
  e.preventDefault();
  act(e.submitter, async () => {
    const r = await (setup ? rpc("c_setup", { code: setup, password: $("#pass").value }) : rpc("c_login", { username: val("user"), password: $("#pass").value }));
    if (r.error) throw Object.assign(new Error(r.error), { key: r.error });
    token = r.token;
    setup = null;
    store.set("staff", token);
    $("#pass").value = "";
    B = null;
    await load();
  });
};
$("#out").onclick = () => {
  rpc("c_logout", { token }).catch(() => {
  });
  token = B = P = F = K = null;
  find2 = "";
  tab = "live";
  store.set("staff", null);
  show();
};
const loadComplaints = async () => {
  K = await rpc("c_complaints", { token, show: show3 });
  if (tab === "complaints") draw();
};
const loadStays = async () => {
  S = await rpc("c_stays", { token, show: show1, find: find1 });
  if (tab === "stays") draw();
};
const loadStaff = async () => {
  P = await rpc("c_staff", { token });
  if (tab === "staff") draw();
};
const menu = (on) => {
  $("#menu").setAttribute("aria-expanded", on);
  $("#tabs").classList.toggle("open", on);
};
$("#menu").onclick = () => menu($("#menu").getAttribute("aria-expanded") !== "true");
const openTab = (e) => {
  var _a2;
  const k = (_a2 = e.target.closest("[data-tab]")) == null ? void 0 : _a2.dataset.tab;
  if (k) {
    tab = k;
    edit = null;
    menu(false);
    tabs();
    draw();
    if (k === "stays") act(null, loadStays);
    if (k === "complaints") act(null, loadComplaints);
    if (k === "staff") act(null, loadStaff);
  }
};
$("#tabs").onclick = openTab;
$("#main").addEventListener("click", (e) => {
  if (e.target.closest(".todo,.alerts")) {
    openTab(e);
    scrollTo({ top: 0 });
  }
});
const sheet = (h) => {
  put($("#print"), h);
  setTimeout(() => print(), 50);
};
const setAt = (a, b) => {
  $("#s_lat").value = (+a).toFixed(6);
  $("#s_lng").value = (+b).toFixed(6);
  drawMap();
};
$("#tab").oninput = (e) => {
  if (e.target.id === "t_find") find1 = e.target.value;
  if (e.target.id === "find") {
    q = e.target.value;
    draw(false);
  }
  if (e.target.id === "s_pos" && e.target.value.trim()) {
    const box = e.target, v = box.value;
    return void locate(v).then((p) => {
      if (box.value !== v) return;
      if (!p) return toast(NOPOS);
      setAt(p.lat, p.lng);
      toast(far0(p) ? "Position read, but it is not near Patna. Check it." : "Position read. Check the pin on the map.", far0(p));
    });
  }
  if (e.target.id === "s_lat") {
    const m = e.target.value.match(/^\s*\(?(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\)?\s*$/);
    if (m) setAt(m[1], m[2]);
  }
};
live.onclick = (p) => {
  if ($("#s_lat")) setAt(p.lat, p.lng);
};
function drawMap() {
  $("#map").classList.toggle("many", tab === "live");
  const el = $("#map"), S2 = B.info.stops.filter((s) => s.lat != null), stops = S2.map((s) => ({ id: "s" + s.id, lat: s.lat, lng: s.lng, kind: "stop", text: s.en, radius: s.pickup ? B.settings.pickup_metres : 0 }));
  if (tab === "live") return live.show(el, "live" + S2.length + B.drivers.some((d) => d.lat != null), [...stops, ...B.drivers.filter((d) => d.lat != null).map((d) => ({ id: "d" + d.id, lat: d.lat, lng: d.lng, kind: !d.online || d.seen > 90 ? "lost" : d.busy ? "busy" : "free", text: d.vehicle }))]);
  if (tab === "routes") {
    const a = num("s_lat"), b = num("s_lng"), pin = a && b ? [{ id: "new", lat: a, lng: b, kind: "me", text: "This stop" }] : [];
    return live.show(el, "routes" + S2.length + ((edit == null ? void 0 : edit.s) || "") + !!pin.length, stops.length || pin.length ? [...stops, ...pin] : [{ id: "new", lat: 25.596, lng: 85.23, kind: "lost", text: "Tap the map to place a stop" }]);
  }
  if (tab === "places") {
    const a = num("s_lat"), b = num("s_lng"), pin = a && b ? [{ id: "new", lat: a, lng: b, kind: "me", text: "This place" }] : [], P2 = B.places.filter((x) => x.id !== edit).map((x) => ({ id: "p" + x.id, lat: x.lat, lng: x.lng, kind: x.state === "open" ? "free" : x.state === "full" ? "busy" : "lost", text: x.name_en }));
    return live.show(el, "places" + P2.length + (edit || "") + !!pin.length, P2.length || pin.length ? [...P2, ...pin] : [{ id: "new", lat: 25.596, lng: 85.23, kind: "lost", text: "Tap the map to add a place" }]);
  }
  live.hide(el);
}
const savePlace = (x, o) => {
  var _a2;
  return rpc("c_save_place", { token, id: (_a2 = x.id) != null ? _a2 : null, kind: x.kind, hi: x.name_hi, en: x.name_en, pa: x.name_pa, note: x.note, lat: x.lat, lng: x.lng, state: x.state, ...o });
};
$("#tab").onchange = (e) => {
  const s = e.target, id = s.dataset.assign;
  if (s.id === "t_show") {
    show1 = s.value;
    return act(null, loadStays);
  }
  if (s.dataset.state) return act(null, async () => {
    await savePlace(B.places.find((x) => x.id === +s.dataset.state), { state: s.value });
    toast("Saved", false);
    await load(true);
  });
  if (s.id === "bd_on") return act(null, async () => {
    await rpc("c_boards", { token, allow: s.checked });
    toast(s.checked ? "Booking with the board is on" : "Booking with the board is off", false);
    s.blur();
    await load();
  });
  if (id && s.value) act(null, async () => {
    const d = +s.value;
    s.blur();
    s.value = "";
    await rpc("c_assign", { token, booking: +id, driver: d });
    toast("Driver asked", false);
    await load();
  });
};
$("#alerts").onclick = $("#tab").onclick = (e) => {
  var _a2;
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const id = +b.dataset.id, k = b.dataset.do;
  if (k === "new") {
    edit = null;
    return draw();
  }
  if (k === "editd") {
    edit = id;
    draw();
    return $("#d_name").focus();
  }
  if (k === "editr" || k === "edits") {
    edit = k === "editr" ? { r: id } : { s: id };
    draw();
    return $(k === "editr" ? "#r_hi" : "#s_hi").focus();
  }
  if (b.dataset.tab) return;
  if (k === "joinon" || k === "joinoff") {
    if (k === "joinoff" && !sure(b, "Tap again")) return;
    return act(b, async () => {
      await rpc("c_joining", { token, hours: k === "joinon" ? 12 : 0 });
      await load();
    });
  }
  if (k === "joincopy") return act(b, async () => {
    await navigator.clipboard.writeText(joinUrl());
    toast("Link copied. Send it only to drivers you have checked.", false);
  });
  if (k === "drivercopy") return act(b, async () => {
    await navigator.clipboard.writeText(base() + "driver");
    toast("Address copied. Send it to drivers.", false);
  });
  if (k === "joinprint") return sheet(html`<section><h1>चालक पंजीकरण</h1><h2>Driver registration</h2><div>${qr(joinUrl())}</div><p>फोन के कैमरे से स्कैन करें। नाम, मोबाइल, वाहन नंबर और पिन भरें।</p><p>Scan with your phone’s camera. Fill in your name, mobile number, vehicle number and a PIN.</p></section>`);
  if (k === "boards") return act(b, async () => {
    const K2 = await rpc("c_boards", { token }), on = new Set(B.info.routes.filter((r2) => r2.open).flatMap((r2) => r2.stops)), L = B.info.stops.filter((s) => s.open && s.pickup && s.lat != null && on.has(s.id));
    if (!L.length) return toast("No pickup point has a position yet.");
    sheet(html`${L.map((s) => html`<section><h1>${s.hi}</h1><h2>${s.pa}</h2><h2>${s.en}</h2><div>${qr(base() + "?stop=" + s.id + "&k=" + K2[s.id])}</div><p><b>निःशुल्क ई-रिक्शा</b> के लिए स्कैन करें</p><p><b>ਮੁਫ਼ਤ ਈ-ਰਿਕਸ਼ਾ</b> ਲਈ ਸਕੈਨ ਕਰੋ</p><p>Scan for a <b>free e-rickshaw</b></p><small>${CONFIG.owner.hi}</small></section>`)}`);
  });
  if (k === "approve" || k === "refuse") {
    if (k === "refuse" && !sure(b, "Tap again")) return;
    return act(b, async () => {
      await rpc("c_approve", { token, id, ok: k === "approve" });
      toast(k === "approve" ? "Approved. The driver can start duty." : "Refused", false);
      await load();
    });
  }
  if (k === "cshow") {
    show3 = b.dataset.show;
    return act(b, loadComplaints);
  }
  if (k === "csettle" || k === "creopen") return act(b, async () => {
    await rpc("c_complaint_done", { token, complaint: id, done: k === "csettle" });
    await loadComplaints();
    await load();
  });
  if (k === "solved") return act(b, async () => {
    await rpc("c_solved", { token, booking: id });
    await load();
  });
  if (k === "editn") {
    edit = id;
    draw();
    return $("#n_en").focus();
  }
  if (k === "deln") return sure(b, "Tap again") && act(b, async () => {
    await rpc("c_save_contact", { token, id, hi: "", en: "", pa: "", number: "", whatsapp: false, hours: "", remove: true });
    await load(true);
  });
  if (k === "evdel") return sure(b, "Tap again") && act(b, async () => {
    await rpc("c_save_event", { token, id, key: null, p: {}, remove: true });
    await load(true);
  });
  if (k === "evsave") return act(b, async () => {
    const e2 = EV()[id], o = e2.id && B.programme.find((x) => x.id === e2.id) || {}, p = Object.fromEntries([...b.closest("tr").querySelectorAll("[data-f]")].map((x) => [x.dataset.f, x.value.trim()]));
    await rpc("c_save_event", { token, id: e2.key ? null : e2.id, key: e2.key || null, p: { ...p, en: o.name_en, hi: o.name_hi, pa: o.name_pa, place_en: o.place_en, place_hi: o.place_hi, place_pa: o.place_pa } });
    toast("Saved", false);
    await load(true);
  });
  if (k === "editp") {
    edit = id;
    draw();
    return $("#q_en").focus();
  }
  if (k === "tfind") {
    find1 = val("t_find");
    return act(b, loadStays);
  }
  if (k === "tcopy") return act(b, async () => {
    const c = ["id", "name", "phone", "people", "assist", "arrive", "leave", "tent", "reply", "status"];
    await navigator.clipboard.writeText([c.join("	"), ...S.list.map((x) => c.map((y) => String(x[y]).replace(/\s+/g, " ").replace(/^[=+@-]/, "'$&")).join("	"))].join("\n"));
    toast("Copied. Paste it into Excel.", false);
  });
  if (k === "tyes" || k === "tno") {
    if (k === "tno" && !sure(b, "Tap again")) return;
    return act(b, async () => {
      await rpc("c_stay_decide", { token, stay: id, confirm: k === "tyes", tent: val("tt" + id), reply: val("tr" + id) });
      toast(k === "tyes" ? "Confirmed. The pilgrim sees it now." : "Declined. The pilgrim sees it now.", false);
      await load();
      await loadStays();
    });
  }
  if (k === "linkcopy") return act(b, async () => {
    await navigator.clipboard.writeText(P.link.url);
    toast("Link copied", false);
  });
  if (k === "stopstaff") return sure(b, "Tap again") && act(b, async () => {
    await rpc("c_staff_stop", { token, id });
    await loadStaff();
  });
  if (k === "here") return (_a2 = navigator.geolocation) == null ? void 0 : _a2.getCurrentPosition((p) => {
    setAt(p.coords.latitude, p.coords.longitude);
    toast(`Position filled in, exact to about ${Math.round(p.coords.accuracy)} m.`, p.coords.accuracy > 50);
  }, () => toast("The phone did not give its location."), { enableHighAccuracy: true });
  const r = k === "toggle" && B.info.routes.find((x) => x.id === id);
  if ((k === "cancel" || (r == null ? void 0 : r.open)) && !sure(b, "Tap again")) return;
  act(b, async () => {
    await { cancel: () => rpc("c_cancel", { token, booking: id }), unnotice: () => rpc("c_notice", { token, body: "", remove: id }), toggle: () => rpc("c_save_route", { token, id, hi: r.hi, en: r.en, pa: r.pa, stops: r.stops, open: !r.open, confirmed: r.confirmed }) }[k]();
    b.blur();
    await load(true);
  });
};
$("#tab").onsubmit = (e) => {
  e.preventDefault();
  const k = e.target.dataset.save, btn = e.submitter, on = (i) => $("#" + i).checked;
  act(btn, async () => {
    if (k === "find") {
      find2 = val("w_find");
      F = await rpc("c_find", { token, find: find2 });
      return draw();
    }
    if (k === "staff") {
      const r = await rpc("c_staff_invite", { token, username: val("y_name") });
      await loadStaff();
      P.link = { name: r.name, url: location.href.replace(/[?#].*/, "") + "#setup-" + r.code };
      return draw();
    }
    if (k === "erase") {
      const days = num("z_days");
      if (days == null || Number.isNaN(days)) return toast(ERR.bad_settings);
      if (!sure(btn, "Tap again to erase")) return;
      const r = await rpc("c_erase", { token, days, password: $("#z_pass").value });
      if (r.error) throw Object.assign(new Error(r.error), { key: r.error });
      toast(`Erased from ${r.rides} rides and ${r.stays} Tent City requests.`, false);
      return loadStaff();
    }
    if (k === "driver") await rpc("c_save_driver", { token, id: typeof edit === "number" ? edit : null, name: val("d_name"), phone: val("d_phone"), vehicle: val("d_vehicle"), pin: val("d_pin"), route: num("d_route"), active: on("d_active") });
    if (k === "import") {
      const rows = val("csv").split("\n").filter((x) => x.trim()).map((x) => {
        const [name, phone, vehicle, pin, route = ""] = x.split(/[,\t]/).map((y) => y.trim());
        return { name, phone, vehicle, pin, route };
      });
      toast(await rpc("c_import_drivers", { token, rows }) + " drivers added", false);
      await load(true);
      return;
    }
    if (k === "route") {
      const stops = val("r_stops").split(/[ ,]+/).filter(Boolean).map(Number);
      if (stops.some((x) => !B.info.stops.some((s) => s.id === x)) || new Set(stops).size !== stops.length) return toast("Use stop numbers from the list, each once.");
      await rpc("c_save_route", { token, id: (edit == null ? void 0 : edit.r) || null, hi: val("r_hi"), en: val("r_en"), pa: val("r_pa"), stops, open: on("r_open"), confirmed: on("r_conf") });
    }
    if (k === "stop") {
      if ([num("s_lat"), num("s_lng")].some(Number.isNaN)) return toast(ERR.bad_stop);
      await rpc("c_save_stop", { token, id: (edit == null ? void 0 : edit.s) || null, hi: val("s_hi"), en: val("s_en"), pa: val("s_pa"), map: val("s_map"), lat: num("s_lat"), lng: num("s_lng"), open: on("s_open"), pickup: on("s_pick"), dropoff: on("s_drop") });
    }
    if (k === "book") {
      const a = num("k_from"), z = num("k_to"), r = B.info.routes.find((x2) => x2.open && x2.stops.includes(a) && x2.stops.includes(z));
      if (!r || a === z) return toast(ERR.route_closed);
      const x = await rpc("c_book", { token, name: val("k_name"), phone: val("k_phone"), party: num("k_party"), assist: on("k_assist"), route: r.id, from_stop: a, to_stop: z });
      await load();
      tab = "live";
      tabs();
      draw();
      return toast("Booked as ride " + x.booking.id + ". The boarding code is in the list.", false);
    }
    if (k === "tent") {
      if (DEMO) {
        await rpc("c_stay_settings", { token, mode: "requests", beds: num("t_beds") || null, max_people: 60, arrive: null, leave: null, phone: "", url: "" });
        toast("Saved", false);
        await load();
        return loadStays();
      }
      if ([num("t_beds"), num("t_max")].some(Number.isNaN)) return toast(ERR.bad_stay_settings);
      await rpc("c_stay_settings", { token, mode: val("t_mode"), beds: num("t_beds"), max_people: num("t_max"), arrive: val("t_from") || null, leave: val("t_to") || null, phone: val("t_phone"), url: val("t_url") });
      toast("Saved", false);
      await load();
      return loadStays();
    }
    if (k === "place") {
      if ([num("s_lat"), num("s_lng")].some((x) => x == null || Number.isNaN(x))) return toast(ERR.bad_place);
      await savePlace({ id: edit, kind: val("q_kind"), name_en: val("q_en"), name_hi: val("q_hi"), name_pa: val("q_pa"), note: val("q_note"), lat: num("s_lat"), lng: num("s_lng"), state: val("q_state") });
    }
    if (k === "places") {
      const rows = (await lines("pcsv")).map(({ lat, lng, part: [a, en, note = "", hi = "", pa = ""] }, i) => {
        const kind = kindOf(a);
        if (!kind) throw Object.assign(new Error("kind"), { key: `row_${i + 1}: The type “${a}” is not known.` });
        return { kind, en, lat, lng, note, hi, pa };
      });
      toast(await rpc("c_import_places", { token, rows }) + " places added", false);
      await load(true);
      return;
    }
    if (k === "stops") {
      const rows = (await lines("scsv")).map(({ lat, lng, part: [en, use = "", route = "", hi = "", pa = ""] }) => ({ en, lat, lng, route, hi, pa, use: /pick/i.test(use) && !/drop/i.test(use) ? "pickup" : /drop/i.test(use) && !/pick/i.test(use) ? "drop" : "both" }));
      toast(await rpc("c_import_stops", { token, rows }) + " points saved", false);
      await load(true);
      return;
    }
    if (k === "desk") {
      const s = B.settings;
      await rpc("c_settings", { token, mode: s.mode, helpline: val("n_help"), offer_seconds: s.offer_seconds, late_minutes: s.late_minutes, absent_minutes: s.absent_minutes, arrive_metres: s.arrive_metres, pickup_metres: s.pickup_metres, max_party: s.max_party });
    }
    if (k === "contact") await rpc("c_save_contact", { token, id: edit, en: val("n_en"), hi: val("n_hi"), pa: val("n_pa"), number: val("n_no"), hours: val("n_hours"), whatsapp: on("n_wa") });
    if (k === "event") await rpc("c_save_event", { token, id: null, key: null, p: { day: val("v_day"), until: val("v_until"), time: val("v_time"), en: val("v_en"), hi: val("v_hi"), pa: val("v_pa"), place_en: val("v_pen"), place_hi: val("v_phi"), place_pa: val("v_ppa"), state: on("v_sure") ? "sure" : "confirm" } });
    if (k === "notice") await rpc("c_notice", { token, body: val("n_body") });
    if (k === "settings") await rpc("c_settings", { token, mode: val("x_mode"), helpline: val("x_help"), offer_seconds: num("x_offer"), late_minutes: num("x_late"), absent_minutes: num("x_absent"), arrive_metres: num("x_m"), pickup_metres: num("x_pick"), max_party: num("x_party") }).then(() => rpc("c_share", { token, share: $("#x_share").checked }));
    if (k === "block") await rpc("c_block", { token, phone: val("b_phone"), blocked: btn.value !== "un" });
    if (k === "password") await rpc("c_password", { token, old: $("#p_old").value, new: $("#p_new").value });
    if (k === "report") {
      const r = await rpc("c_report", { token });
      if (!r.length) return toast("No rides yet.");
      const c = Object.keys(r[0]);
      await navigator.clipboard.writeText([c.join("	"), ...r.map((x) => c.map((y) => {
        var _a2;
        return (_a2 = x[y]) != null ? _a2 : "";
      }).join("	"))].join("\n"));
      return toast("Copied. Paste it into Excel.", false);
    }
    edit = null;
    toast("Saved", false);
    await load(true);
  });
};
if (DEMO) {
  document.body.classList.add("desk");
  if (!token) location.replace("demo.html#" + DEMO + "-T");
}
show();
poll(async () => {
  if (token) await load();
}, () => DEMO ? 1500 : document.hidden ? 2e4 : ["live", "drivers", "stays", "complaints"].includes(tab) ? 5e3 : 12e3);

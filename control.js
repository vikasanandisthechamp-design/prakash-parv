'use strict';
lang = 'en';
let token = store.get('staff'), B = null, tab = 'live', edit = null, q = '';
const TABS = { live: 'Live rides', book: 'Book for someone', drivers: 'Drivers', routes: 'Routes and stops', notices: 'Notices', settings: 'Settings' };
const NAMES = { waiting: 'Waiting', offered: 'Asking driver', accepted: 'Driver coming', arrived: 'Driver reached', onboard: 'On ride' };
const ERR = { driver_busy: 'That driver is off duty or already has a ride.', vehicle_exists: 'That vehicle number is already registered.', bad_driver: 'Check the name, 10-digit phone and vehicle number.', bad_pin: 'The PIN must be 4 to 6 digits.', bad_stop: 'Fill in the name in all three languages, and both position numbers or neither. Latitude is about 25.6 and longitude about 85.2 in Patna.', bad_route: 'Fill in the name in all three languages and choose at least two stops.', bad_notice: 'Write a notice of 3 to 400 letters.', bad_settings: 'One of the numbers is outside the allowed range.', short_password: 'Use at least 10 characters.', too_late: 'That ride has already ended.', bad_setup: 'This setup link has been used or has expired. Ask for a new one.', route_closed: 'No open route joins those two stops, or pickup or drop is not allowed there.', bad_phone: 'Enter a correct 10-digit phone number.', bad_name: 'Enter the name.', bad_party: 'Too many people for one ride.', bad_login: 'The user name or password is wrong.' };
onError = e => { if (e.key === 'signed_out') { token = null; store.set('staff', null); return show(); } const m = String(e.key).match(/^row_(\d+): (.*)/); toast(m ? `Row ${m[1]}: ${ERR[m[2]] || m[2]} Nothing was saved.` : ERR[e.key] || errText(e)); };
const stopName = i => B.info.stops.find(s => s.id === i)?.en, routeName = i => B.info.routes.find(r => r.id === i)?.en || 'All routes';
const mins = x => Math.max(0, Math.round((Date.parse(B.now) - Date.parse(x)) / 60000)) + ' min', val = i => $('#' + i).value.trim(), num = i => val(i) === '' ? null : +val(i);
const f = (id, l, v = '', a = '') => html`<div><label for="${id}">${l}</label><input id="${id}" value="${v}" ${a}></div>`;
const chk = (id, l, on) => html`<label class="check"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}>${l}</label>`;

function show() { $('#login').hidden = !!token; $('#main').hidden = $('#out').hidden = !token || !B; if (token && B) { nums(); tabs(); draw(); } }
function tabs() { put($('#tabs'), html`${Object.entries(TABS).map(([k, v]) => html`<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${v}</button>`)}`); }
function nums() {
  const c = s => B.live.filter(x => s.includes(x.status)).length, d = B.today, m = s => s == null ? '–' : Math.round(s / 60 * 10) / 10 + ' min', late = B.live.filter(x => x.late).length;
  $('#modeName').textContent = { trial: 'Trial mode', live: 'Live', paused: 'Booking paused' }[B.settings.mode];
  put($('#nums'), html`${[[c(['waiting', 'offered']), 'waiting for a driver'], [c(['accepted', 'arrived']), 'driver coming or reached'], [c(['onboard']), 'on a ride'], [late, 'drivers late', late], [B.drivers.filter(x => x.on_duty && x.online).length + ' / ' + B.drivers.filter(x => x.active).length, 'drivers on duty'], [d.completed, 'rides done today'], [d.people, 'people carried today'], [m(d.match_seconds), 'average to confirm a driver'], [m(d.reach_seconds), 'average for driver to reach']].map(([n, l, hot]) => html`<div class="${hot ? 'hot' : ''}"><b>${n}</b>${l}</div>`)}`);
}
const V = {
  live() {
    const free = B.drivers.filter(d => d.on_duty && d.online && !d.busy);
    return html`<p class="hint">Rides are matched to drivers automatically. Use “Send driver” only to step in. Green drivers are free, orange ones are on a ride, and grey ones have stopped sending their position.</p>
    ${B.live.length ? html`<div class="scroll"><table><thead><tr><th>No.</th><th>State</th><th>Since booking</th><th>Pilgrim</th><th>Boarding code</th><th>People</th><th>From and to</th><th>Driver</th><th>Step in</th></tr></thead><tbody>${B.live.map(b => { const d = B.drivers.find(x => x.id === b.driver); return html`<tr class="${b.late ? 'late' : ''}"><td>${b.id}</td><td><span class="pill ${b.status}">${NAMES[b.status]}</span>${b.late ? ' late' : ''}${b.code_tries >= 5 ? ' code locked' : ''}</td><td>${mins(b.created_at)}</td><td>${b.name}<br>${b.phone}</td><td>${b.code}</td><td>${b.party}${b.assist ? ', needs help' : ''}</td><td>${stopName(b.from)} →<br>${stopName(b.to)}</td><td>${d ? html`${d.vehicle}<br>${d.name}, ${d.phone}` : '–'}</td>
      <td>${b.status === 'onboard' ? '' : html`<select data-assign="${b.id}" aria-label="Send driver for ride ${b.id}"><option value="">Send driver…</option>${free.map(x => html`<option value="${x.id}">${x.vehicle} ${x.name}</option>`)}</select> `}<button class="btn" data-do="cancel" data-id="${b.id}">Cancel</button></td></tr>`; })}</tbody></table></div>` : html`<p>No rides in progress.</p>`}`;
  },
  book() {
    const o = (id, l, x) => html`<div><label for="${id}">${l}</label><select id="${id}"><option value="">Choose</option>${x.map(s => html`<option value="${s.id}">${s.en}</option>`)}</select></div>`, S = B.info.stops.filter(s => s.open);
    return html`<p class="hint">For a pilgrim standing at a pickup point without a phone. This skips the location check, so first make sure they are there. Afterwards tell them the boarding code shown under Live rides.</p>
    <form class="form" data-save="book"><h3>Book for a pilgrim</h3>${o('k_from', 'Pickup point', S.filter(s => s.pickup))}${o('k_to', 'Drop point', S.filter(s => s.drop))}${f('k_name', 'Name')}${f('k_phone', 'Phone the driver can call')}${f('k_party', 'People', 1, 'inputmode=numeric')}${chk('k_assist', 'Elderly or disabled')}<button class="btn main">Book ride</button></form>`;
  },
  drivers() {
    const d = B.drivers.find(x => x.id === edit) || {}, s = q.toLowerCase(), L = B.drivers.filter(x => (x.vehicle + x.name + x.phone).toLowerCase().includes(s));
    return html`<form class="form" data-save="driver"><h3>${d.id ? 'Change driver ' + d.vehicle : 'Add a driver'}</h3>${f('d_name', 'Name', d.name)}${f('d_phone', 'Phone', d.phone)}${f('d_vehicle', 'Vehicle number', d.vehicle)}${f('d_pin', d.id ? 'New PIN (blank keeps the old one)' : 'PIN, 4 to 6 digits')}
    <div><label for="d_route">Route</label><select id="d_route"><option value="">All routes</option>${B.info.routes.map(r => html`<option value="${r.id}" ${r.id === d.route ? 'selected' : ''}>${r.en}</option>`)}</select></div>${chk('d_active', 'Allowed to drive', d.active !== false)}<button class="btn main">Save driver</button>${d.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ''}</form>
    <details><summary>Add many drivers at once</summary><form class="form" data-save="import"><div class="full"><label for="csv">One driver per line: name, phone, vehicle number, PIN, route number (blank for all)</label><textarea id="csv" rows="6" placeholder="Name, 9000000000, BR01ER1234, 4321, 1"></textarea><p class="hint">Route numbers: ${B.info.routes.map(r => r.id + ' ' + r.en).join(', ')}</p></div><button class="btn main">Add all</button></form></details>
    <div><label for="find">Find a driver</label><input id="find" value="${q}"></div>
    <div class="scroll"><table><thead><tr><th>Vehicle</th><th>Name</th><th>Phone</th><th>Route</th><th>State</th><th>Rides today</th><th></th></tr></thead><tbody id="dl">${rowsD(L)}</tbody></table></div>`;
  },
  routes() {
    const r = edit?.r && B.info.routes.find(x => x.id === edit.r) || {}, s = edit?.s && B.info.stops.find(x => x.id === edit.s) || {}, base = location.href.replace(/[^/]*$/, '');
    return html`<p class="hint">Until you tick “Confirmed by the administration”, pilgrims see the route marked as proposed. Closing a route cancels bookings on it that no driver has accepted.</p>
    <div class="scroll"><table><thead><tr><th>No.</th><th>Route</th><th>Stops in order</th><th>State</th><th></th></tr></thead><tbody>${B.info.routes.map(x => html`<tr><td>${x.id}</td><td>${x.en}</td><td>${x.stops.map(stopName).join(' → ')}</td><td><span class="pill ${x.open ? 'on' : ''}">${x.open ? 'Open' : 'Closed'}</span>${x.confirmed ? '' : ' proposed'}</td><td><button class="btn" data-do="toggle" data-id="${x.id}">${x.open ? 'Close now' : 'Open'}</button> <button class="btn" data-do="editr" data-id="${x.id}">Change</button></td></tr>`)}</tbody></table></div>
    <form class="form" data-save="route"><h3>${r.id ? 'Change ' + r.en : 'Add a route'}</h3>${f('r_hi', 'Name in Hindi', r.hi)}${f('r_pa', 'Name in Punjabi', r.pa)}${f('r_en', 'Name in English', r.en)}${f('r_stops', 'Stop numbers in order', (r.stops || []).join(', '), '')}${chk('r_open', 'Open', r.open !== false)}${chk('r_conf', 'Confirmed by the administration', r.confirmed)}<button class="btn main">Save route</button>${r.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ''}</form>
    <div class="scroll"><table><thead><tr><th>No.</th><th>Stop</th><th>Allowed</th><th>Position</th><th>Booking link for posters here</th><th></th></tr></thead><tbody>${B.info.stops.map(x => html`<tr><td>${x.id}</td><td>${x.en}${x.open ? '' : ' (closed)'}<br>${x.hi}</td><td>${[x.pickup && 'Pickup', x.drop && 'Drop'].filter(Boolean).join(' and ') || 'Neither'}</td><td>${x.lat != null ? html`<a href="${mapUrl(x)}" target="_blank" rel="noopener">${x.lat}, ${x.lng}</a>` : html`<b>${x.pickup ? 'Not set, so nobody can book here' : 'Not set'}</b>`}</td><td>${base}index.html?stop=${x.id}</td><td><button class="btn" data-do="edits" data-id="${x.id}">Change</button></td></tr>`)}</tbody></table></div>
    <form class="form" data-save="stop"><h3>${s.id ? 'Change ' + s.en : 'Add a stop'}</h3>${f('s_hi', 'Name in Hindi', s.hi)}${f('s_pa', 'Name in Punjabi', s.pa)}${f('s_en', 'Name in English', s.en)}${f('s_map', 'Words to search on the map', s.map)}${f('s_lat', 'Latitude', s.lat)}${f('s_lng', 'Longitude', s.lng)}${chk('s_pick', 'Pickup allowed', s.pickup !== false)}${chk('s_drop', 'Drop allowed', s.drop !== false)}${chk('s_open', 'Open', s.open !== false)}<p class="full hint">Paste “25.5960, 85.2300” from Google Maps into Latitude, or tap the place on the map above.</p><button type="button" class="btn" data-do="here">Use where I am standing</button><button class="btn main">Save stop</button>${s.id ? html`<button type="button" class="btn" data-do="new">Add new instead</button>` : ''}</form>`;
  },
  notices: () => html`<form class="form" data-save="notice"><div class="full"><label for="n_body">Notice shown to every pilgrim. Write it in each language that is needed.</label><textarea id="n_body" rows="3" maxlength="400"></textarea></div><button class="btn main">Show notice</button></form><ul class="notes">${B.info.notices.map(n => html`<li>${n.body}<small>${time(n.at)}</small><button class="btn quiet" data-do="unnotice" data-id="${n.id}">Remove</button></li>`)}</ul>`,
  settings() {
    const s = B.settings;
    return html`<form class="form" data-save="settings"><h3>Service</h3><div><label for="x_mode">Mode</label><select id="x_mode">${[['trial', 'Trial, shows a warning'], ['live', 'Live'], ['paused', 'Pause new bookings']].map(([k, v]) => html`<option value="${k}" ${k === s.mode ? 'selected' : ''}>${v}</option>`)}</select></div>${f('x_help', 'Control room phone', s.helpline)}${f('x_offer', 'Seconds a driver has to answer', s.offer_seconds)}${f('x_late', 'Minutes before a driver counts as late', s.late_minutes)}${f('x_absent', 'Minutes a driver waits for a pilgrim', s.absent_minutes)}${f('x_m', 'Metres from the stop that count as reached', s.arrive_metres)}${f('x_pick', 'Metres from the pickup point where booking opens', s.pickup_metres)}${f('x_party', 'Most people in one ride', s.max_party)}<button class="btn main">Save settings</button></form>
    <form class="form" data-save="report"><h3>Daily report</h3><p class="full">Rides, people and waiting time for each day and route, without names or phone numbers.</p><button class="btn main">Copy for Excel</button></form>
    <form class="form" data-save="block"><h3>Block a phone number that makes false bookings</h3>${f('b_phone', 'Phone')}<button class="btn main">Block</button><button class="btn" value="un">Unblock</button></form>
    <form class="form" data-save="password"><h3>Change your password</h3>${f('p_old', 'Old password', '', '')}${f('p_new', 'New password, 10 characters or more', '', '')}<button class="btn main">Change password</button></form>`;
  },
};
const rowsD = L => html`${L.map(x => html`<tr><td><b>${x.vehicle}</b></td><td>${x.name}</td><td>${x.phone}</td><td>${routeName(x.route)}</td><td><span class="pill ${x.on_duty && x.online ? 'on' : ''}">${!x.active ? 'Not allowed' : x.busy ? 'On a ride' : x.on_duty ? x.online ? 'Free' : 'Phone offline' : 'Off duty'}</span></td><td>${x.done}</td><td><button class="btn" data-do="editd" data-id="${x.id}">Change</button></td></tr>`)}`;
// Forms are redrawn only on purpose, so the 5-second refresh never wipes what someone is typing.
function draw(force = true) {
  const el = $('#tab');
  if (!force) { drawMap(); if (tab === 'live' && !el.contains(document.activeElement)) put(el, V.live()); if (tab === 'drivers' && $('#dl')) put($('#dl'), rowsD(B.drivers.filter(x => (x.vehicle + x.name + x.phone).toLowerCase().includes(q.toLowerCase())))); return; }
  el._h = null; put(el, V[tab]()); el.querySelectorAll('#p_old,#p_new').forEach(e => e.type = 'password'); drawMap();
}
// A one-time setup link ends in #setup-<code>. The code is taken out of the address bar at once.
let setup = location.hash.match(/^#setup-([a-z0-9]{20,})$/)?.[1];
if (setup) { history.replaceState(null, '', location.pathname); token = null; store.set('staff', null); $('#login h2').textContent = 'Choose your password'; $('#user').value = 'control'; $('#user').readOnly = true; $('label[for=pass]').textContent = 'New password, 10 characters or more'; $('#pass').autocomplete = 'new-password'; $('#login .main').textContent = 'Save and log in'; }
const load = async force => { const k = token, r = await rpc('c_board', { token }); if (k !== token) return; const first = !B; B = r; if (first) show(); else { nums(); draw(force === true); } };
$('#login').onsubmit = e => { e.preventDefault(); act(e.submitter, async () => { const r = await (setup ? rpc('c_setup', { code: setup, password: $('#pass').value }) : rpc('c_login', { username: val('user'), password: $('#pass').value })); if (r.error) throw Object.assign(new Error(r.error), { key: r.error }); token = r.token; setup = null; store.set('staff', token); $('#pass').value = ''; B = null; await load(); }); };
$('#out').onclick = () => { rpc('c_logout', { token }).catch(() => { }); token = B = null; store.set('staff', null); show(); };
$('#tabs').onclick = e => { const k = e.target.dataset.tab; if (k) { tab = k; edit = null; tabs(); draw(); } };
const setAt = (a, b) => { $('#s_lat').value = (+a).toFixed(6); $('#s_lng').value = (+b).toFixed(6); drawMap(); };
$('#tab').oninput = e => {
  if (e.target.id === 'find') { q = e.target.value; draw(false); }
  if (e.target.id === 's_lat') { const m = e.target.value.match(/^\s*\(?(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)\)?\s*$/); if (m) setAt(m[1], m[2]); }
};
live.onclick = p => { if (tab === 'routes' && $('#s_lat')) setAt(p.lat, p.lng); };
function drawMap() {
  const el = $('#map'), S = B.info.stops.filter(s => s.lat != null), stops = S.map(s => ({ id: 's' + s.id, lat: s.lat, lng: s.lng, kind: 'stop', text: s.en, radius: s.pickup ? B.settings.pickup_metres : 0 }));
  if (tab === 'live') return live.show(el, 'live' + S.length + B.drivers.some(d => d.lat != null), [...stops, ...B.drivers.filter(d => d.lat != null).map(d => ({ id: 'd' + d.id, lat: d.lat, lng: d.lng, kind: !d.online || d.seen > 90 ? 'lost' : d.busy ? 'busy' : 'free', text: d.vehicle }))]);
  if (tab === 'routes') { const a = num('s_lat'), b = num('s_lng'), pin = a && b ? [{ id: 'new', lat: a, lng: b, kind: 'me', text: 'This stop' }] : []; return live.show(el, 'routes' + S.length + (edit?.s || '') + !!pin.length, stops.length || pin.length ? [...stops, ...pin] : [{ id: 'new', lat: 25.5960, lng: 85.2300, kind: 'lost', text: 'Tap the map to place a stop' }]); }
  live.hide(el);
}
$('#tab').onchange = e => { const s = e.target, id = s.dataset.assign; if (id && s.value) act(null, async () => { const d = +s.value; s.blur(); s.value = ''; await rpc('c_assign', { token, booking: +id, driver: d }); toast('Driver asked', false); await load(); }); };
$('#tab').onclick = e => {
  const b = e.target.closest('[data-do]'); if (!b) return; const id = +b.dataset.id, k = b.dataset.do;
  if (k === 'new') { edit = null; return draw(); } if (k === 'editd') { edit = id; draw(); return $('#d_name').focus(); }
  if (k === 'editr' || k === 'edits') { edit = k === 'editr' ? { r: id } : { s: id }; draw(); return $(k === 'editr' ? '#r_hi' : '#s_hi').focus(); }
  if (k === 'here') return navigator.geolocation?.getCurrentPosition(p => { setAt(p.coords.latitude, p.coords.longitude); toast(`Position filled in, exact to about ${Math.round(p.coords.accuracy)} m.`, p.coords.accuracy > 50); }, () => toast('The phone did not give its location.'), { enableHighAccuracy: true });
  const r = k === 'toggle' && B.info.routes.find(x => x.id === id);
  if ((k === 'cancel' || r?.open) && !sure(b, 'Tap again')) return;
  act(b, async () => { await ({ cancel: () => rpc('c_cancel', { token, booking: id }), unnotice: () => rpc('c_notice', { token, body: '', remove: id }), toggle: () => rpc('c_save_route', { token, id, hi: r.hi, en: r.en, pa: r.pa, stops: r.stops, open: !r.open, confirmed: r.confirmed }) })[k](); b.blur(); await load(true); });
};
$('#tab').onsubmit = e => {
  e.preventDefault(); const k = e.target.dataset.save, btn = e.submitter, on = i => $('#' + i).checked;
  act(btn, async () => {
    if (k === 'driver') await rpc('c_save_driver', { token, id: typeof edit === 'number' ? edit : null, name: val('d_name'), phone: val('d_phone'), vehicle: val('d_vehicle'), pin: val('d_pin'), route: num('d_route'), active: on('d_active') });
    if (k === 'import') { const rows = val('csv').split('\n').filter(x => x.trim()).map(x => { const [name, phone, vehicle, pin, route = ''] = x.split(/[,\t]/).map(y => y.trim()); return { name, phone, vehicle, pin, route }; }); toast(await rpc('c_import_drivers', { token, rows }) + ' drivers added', false); await load(true); return; }
    if (k === 'route') { const stops = val('r_stops').split(/[ ,]+/).filter(Boolean).map(Number); if (stops.some(x => !B.info.stops.some(s => s.id === x)) || new Set(stops).size !== stops.length) return toast('Use stop numbers from the list, each once.'); await rpc('c_save_route', { token, id: edit?.r || null, hi: val('r_hi'), en: val('r_en'), pa: val('r_pa'), stops, open: on('r_open'), confirmed: on('r_conf') }); }
    if (k === 'stop') { if ([num('s_lat'), num('s_lng')].some(Number.isNaN)) return toast(ERR.bad_stop); await rpc('c_save_stop', { token, id: edit?.s || null, hi: val('s_hi'), en: val('s_en'), pa: val('s_pa'), map: val('s_map'), lat: num('s_lat'), lng: num('s_lng'), open: on('s_open'), pickup: on('s_pick'), dropoff: on('s_drop') }); }
    if (k === 'book') { const a = num('k_from'), z = num('k_to'), r = B.info.routes.find(x => x.open && x.stops.includes(a) && x.stops.includes(z)); if (!r || a === z) return toast(ERR.route_closed); const x = await rpc('c_book', { token, name: val('k_name'), phone: val('k_phone'), party: num('k_party'), assist: on('k_assist'), route: r.id, from_stop: a, to_stop: z }); await load(); tab = 'live'; tabs(); draw(); return toast('Booked as ride ' + x.booking.id + '. The boarding code is in the list.', false); }
    if (k === 'notice') await rpc('c_notice', { token, body: val('n_body') });
    if (k === 'settings') await rpc('c_settings', { token, mode: val('x_mode'), helpline: val('x_help'), offer_seconds: num('x_offer'), late_minutes: num('x_late'), absent_minutes: num('x_absent'), arrive_metres: num('x_m'), pickup_metres: num('x_pick'), max_party: num('x_party') });
    if (k === 'block') await rpc('c_block', { token, phone: val('b_phone'), blocked: btn.value !== 'un' });
    if (k === 'password') await rpc('c_password', { token, old: $('#p_old').value, new: $('#p_new').value });
    if (k === 'report') { const r = await rpc('c_report', { token }); if (!r.length) return toast('No rides yet.'); const c = Object.keys(r[0]); await navigator.clipboard.writeText([c.join('\t'), ...r.map(x => c.map(y => x[y] ?? '').join('\t'))].join('\n')); return toast('Copied. Paste it into Excel.', false); }
    edit = null; toast('Saved', false); await load(true);
  });
};
show(); poll(async () => { if (token) await load(); }, 5000);

'use strict';
let info = null, rides = {}, tokens = store.get('tokens') || [], party = 1, showForm = false;
const stop = id => info.stops.find(s => s.id === id), label = x => x ? x[lang] : '';
const LIVE = ['waiting', 'offered', 'accepted', 'arrived', 'onboard'];
const openRoutes = () => info.routes.filter(r => r.open);
// A pair of stops is served when one open route contains both; prefer the route with more drivers.
const findRoute = (a, b) => openRoutes().filter(r => r.stops.includes(a) && r.stops.includes(b)).sort((x, y) => y.drivers - x.drivers)[0];

function options(sel, list) { const v = sel.value; put(sel, html`<option value="">${t('choose')}</option>${list.map(s => html`<option value="${s.id}">${label(s)}</option>`)}`); sel.value = list.some(s => s.id == v) ? v : list.length === 1 ? list[0].id : ''; }
const wanted = +new URLSearchParams(location.search).get('stop');
// The same rule as the server: inside the circle, with the phone's own error margin counted in the pilgrim's favour up to 100 m.
function points() {
  const on = new Set(openRoutes().flatMap(r => r.stops)), p = geo.pos;
  return info.stops.filter(s => s.open && s.pickup && s.lat != null && on.has(s.id)).map(s => { const d = p ? metres(p, s) : 0; return { ...s, d, here: !!p && p.acc <= 300 && d - Math.min(p.acc, 100) <= info.pickup_metres }; }).sort((a, b) => a.d - b.d || (b.id === wanted) - (a.id === wanted));
}
const way = s => 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + s.lat + ',' + s.lng;
const checkBtn = () => html`<button type="button" class="btn main wide" data-geo>${t('loc_btn')}</button>`;
let here = [];
function drawForm() {
  if (!info) return;
  const all = points(), p = geo.pos; here = all.filter(s => s.here); const near = all.find(s => s.id === wanted && s.d < 5000) || all[0], pick = +$('#from').value; let w;
  if (!all.length) w = html`<p class="warn">${t('no_points')}</p>`;
  else if (geo.state === 'denied' || (geo.state === 'failed' && !p)) w = html`<p class="warn">${t('loc_' + geo.state)}</p>${checkBtn()}`;
  else if (!p) w = geo.state === 'asking' ? html`<p>${t('loc_wait')}</p>` : html`<p>${t('loc_why')}</p>${checkBtn()}`;
  else if (p.acc > 300) w = html`<p class="warn">${t('loc_weak')}</p>${checkBtn()}`;
  else if (here.length) w = html`<div class="at"><small>${t('at_point')}</small><b>${label(here.find(s => s.id === pick) || here[0])}</b></div>`;
  else w = html`<div class="go"><b>${t('go_first', { p: label(near) })}</b><p>${t('go_why', { d: far(near.d) })}</p><a class="btn main wide" href="${way(near)}" target="_blank" rel="noopener">${t('way')}</a></div>
    ${all.length > 1 ? html`<div><p class="hint"><b>${t('others')}</b></p><ul class="near">${all.filter(s => s !== near).slice(0, 4).map(s => html`<li><a href="${way(s)}" target="_blank" rel="noopener">${label(s)}</a><span>${far(s.d)}</span></li>`)}</ul></div>` : ''}`;
  put($('#where'), w); $('#ask').hidden = !here.length; $('#fromBox').hidden = here.length < 2;
  options($('#from'), here); if (here.length && !$('#from').value) $('#from').value = (here.find(s => s.id === wanted) || here[0]).id;
  const f = +$('#from').value; const ends = info.stops.filter(s => s.open && s.drop && s.id !== f && f && findRoute(f, s.id)); options($('#to'), ends);
  // Up to six destinations are buttons, one tap each; a longer list stays a menu.
  const few = ends.length <= 6; $('#to').hidden = few; $('#tolist').hidden = !few; put($('#tolist'), html`${few ? ends.map(s => html`<button type="button" data-to="${s.id}" aria-pressed="${s.id === +$('#to').value}">${label(s)}</button>`) : ''}`);
  const r = f && +$('#to').value && findRoute(f, +$('#to').value), el = $('#route'); el.hidden = !r || !!DEMO;
  if (r) put(el, html`<b>${label(r)}.</b> ${r.drivers ? t('drivers_now', { n: r.drivers }) : t('no_drivers')}${r.confirmed ? '' : html`<br><span class="draft">${t('draft')}</span>`}`);
  party = Math.min(party, info.max_party); $('#party').textContent = party; $('#limit').hidden = party < info.max_party; $('#limit').textContent = t('more_people', { n: info.max_party });
  drawMap(all);
}
// During a ride the map follows the e-rickshaw; before booking it shows you and the pickup circles.
function drawMap(all = info ? points() : []) {
  const el = $('#map'), ride = tokens.map(x => rides[x]).find(b => b?.driver), me = !DEMO && geo.pos && geo.pos.acc <= 300 ? [{ id: 'me', lat: geo.pos.lat, lng: geo.pos.lng, kind: 'me', text: t('you') }] : [];
  if (ride?.status === 'arrived') return live.hide(el); // the OTP matters now, not the map
  if (ride) { const go = stop(ride.status === 'onboard' ? ride.to : ride.from), d = ride.driver; live.track(ride.id + ride.status, d); const was = el.hidden, y = $('#rides').getBoundingClientRect(), seen = y.bottom > 0 && y.top < innerHeight; return live.show(el, 'r' + ride.id + ride.status + (d.lat != null), [{ id: 'go', lat: go.lat, lng: go.lng, kind: 'stop', text: label(go) }, ...(ride.status === 'onboard' ? [] : me), ...(d.lat != null ? [{ id: 'auto', lat: d.lat, lng: d.lng, kind: 'auto', text: plate(d.vehicle) }] : [])]).then(() => { if (was && seen && !el.hidden) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80 }); }); }
  if ($('#form').hidden || !me.length || !all.length) return live.hide(el);
  const near = all.slice(0, 4).filter((s, i) => !i || s.d < 5000); live.show(el, 'f' + here.map(s => s.id) + '/' + near[0].id, [...near.map((s, i) => ({ id: 's' + s.id, lat: s.lat, lng: s.lng, kind: 'stop', text: i ? '' : label(s), radius: info.pickup_metres })), ...me]);
}
function drawInfo() {
  if (!info) return;
  $('#mode').hidden = info.mode === 'live' && !DEMO; $('#mode .wrap').textContent = t(DEMO ? 'demo_strip' : info.mode === 'paused' ? 'paused_strip' : 'trial');
  $('#notes').hidden = !info.notices.length; put($('#notes ul'), html`${info.notices.map(n => html`<li>${n.body}<small>${time(n.at)}</small></li>`)}`);
  put($('#routes'), html`${info.routes.map(r => html`<li class="${r.open ? '' : 'shut'}"><h3>${label(r)}${r.open ? '' : ' (' + t('closed') + ')'}</h3><ol>${r.stops.map(i => html`<li><a href="${mapUrl(stop(i))}" target="_blank" rel="noopener">${label(stop(i))}</a></li>`)}</ol>${r.confirmed ? '' : html`<p class="hint draft">${t('draft')}</p>`}</li>`)}`);
  const L = CONFIG.leaders || []; $('#leaders').hidden = !L.length;
  put($('#leaders'), html`${L.map(p => html`<figure><img src="${p.img}" alt="" width="128" height="128" referrerpolicy="no-referrer"><figcaption><b>${p[lang][0]}</b>${p[lang][1]}</figcaption></figure>`)}<p>${t('photos')}: ${L.map((p, i) => html`${i ? ' · ' : ''}<a href="${p.page}" target="_blank" rel="noopener">${p.source}</a>`)}</p>`);
  put($('#helpline'), info.helpline ? html`<a href="tel:${info.helpline}">${info.helpline}</a>` : html`<a href="tel:06122219810">0612-2219810</a>`);
  drawForm();
}
// Road distance is guessed as 1.3 times the straight line, at 10 km an hour in the festival crowd.
const eta = m => Math.max(1, Math.round(m * 1.3 / 167));
function track(b, d) {
  if (b.status === 'arrived') return '';
  if (d.lat == null) return html`<p class="hint">${t('seen_none')}</p>`;
  return html`<div>${d.metres != null && d.seen < 120 ? html`<p class="eta">${t(b.status === 'onboard' ? 'drop_far' : 'auto_far', { d: far(d.metres), n: eta(d.metres) })}</p>` : ''}<p class="hint ${d.seen < 60 ? 'on' : ''}">${d.seen < 60 ? t('seen_now') : t('seen_ago', { n: Math.round(d.seen / 60) })}</p></div>`;
}
function card(tok, b) {
  const n = { accepted: 1, arrived: 2, onboard: 3, completed: 4 }[b.status] || 0, live = LIVE.includes(b.status), d = b.driver;
  return html`<article class="panel"><div><p class="state">${t('s_' + b.status)}</p><p class="trip">${label(stop(b.from))} → ${label(stop(b.to))}, ${t(b.party === 1 ? 'person' : 'persons', { n: b.party })}</p></div>
  ${b.status !== 'cancelled' && b.status !== 'absent' ? html`<ol class="prog">${[1, 2, 3, 4].map(i => html`<li class="${i <= n ? 'on' : ''}">${t('st' + i)}</li>`)}</ol>` : ''}
  ${b.ahead != null && b.status === 'waiting' ? html`<p>${b.ahead ? t('ahead', { n: b.ahead }) : t('next')}</p>` : ''}
  ${T['r_' + b.reason] ? html`<p>${t('r_' + b.reason)}</p>` : ''}
  ${d ? track(b, d) : ''}
  ${b.code ? html`<div class="code">${t('code')}<b>${b.code}</b></div>` : ''}
  ${b.status === 'onboard' ? html`<button class="btn main big wide" data-do="finish" data-tok="${tok}">${t('end_trip')}</button>` : ''}
  ${d ? html`<div><p class="hint">${t('check_vehicle')}</p><div class="who"><span class="plate">${plate(d.vehicle)}</span><b>${d.name}</b></div></div>` : ''}
  ${b.late ? html`<p class="warn">${t('late')}</p><button class="btn main" data-do="rematch" data-tok="${tok}">${t('rematch')}</button>` : ''}
  ${d && !DEMO ? html`<div class="acts"><a class="btn" href="tel:+91${d.phone}">${t('call_driver')} ${d.phone}</a></div>` : ''}
  ${live ? b.status === 'onboard' ? '' : html`<button class="btn quiet" data-do="cancel" data-tok="${tok}">${t('cancel')}</button>` : html`<button class="btn" data-do="close" data-tok="${tok}">${t('close')}</button>`}</article>`;
}
let before = {};
function drawRides() {
  if (!info) return;
  const mine = tokens.filter(x => rides[x]); put($('#rides'), html`${mine.map(x => card(x, rides[x]))}`);
  for (const x of mine) { const s = rides[x].status; if (before[x] && before[x] !== s && ['accepted', 'arrived', 'onboard', 'completed'].includes(s)) { chime(); try { navigator.vibrate?.([300, 100, 300]); } catch { } } before[x] = s; }
  $('#more').hidden = !mine.length || showForm; $('#form').hidden = mine.length > 0 && !showForm; drawForm();
}
const save = () => store.set('tokens', tokens);
async function refresh() { if (tokens.length) { const r = await rpc('p_status', { tokens }); rides = { ...rides, ...r }; drawRides(); } }
async function loadInfo() { info = await rpc('p_info'); drawInfo(); drawRides(); document.dispatchEvent(new Event('info')); }

$('#tolist').onclick = e => { const b = e.target.closest('[data-to]'); if (b) { $('#to').value = b.dataset.to; drawForm(); $(`[data-to="${b.dataset.to}"]`)?.focus(); } };
$('#from').onchange = $('#to').onchange = drawForm;
$('#less').onclick = () => { party = Math.max(1, party - 1); drawForm(); }; $('#plus').onclick = () => { party = Math.min(info?.max_party || 4, party + 1); drawForm(); };
$('#more').onclick = () => { showForm = true; drawRides(); $('#form').scrollIntoView({ block: 'center' }); };
$('#where').onclick = e => { if (e.target.closest('[data-geo]')) { geo.stop(); geo.pos = null; geo.start(); } };
geo.change = drawForm;
$('#form').onsubmit = e => {
  e.preventDefault(); act(e.submitter, async () => {
    const f = +$('#from').value, to = +$('#to').value, r = f && to && findRoute(f, to), phone = $('#phone').value, name = store.get('me')?.name || '';
    if (!r) return toast(t('e_bad_stop_pick'));
    const at = await geo.fresh(20000); if (!at) return toast(t('e_need_location'));
    const x = await rpc('p_book', { name, phone, party, assist: $('#assist').checked, route: r.id, from_stop: f, to_stop: to, lat: at.lat, lng: at.lng, accuracy: at.acc });
    tokens = [x.token, ...tokens].slice(0, 10); rides[x.token] = x.booking; save(); store.set('me', { name, phone }); showForm = false; drawRides(); scrollTo({ top: $('.ride').offsetTop - 80 });
  });
};
$('#rides').onclick = e => {
  const b = e.target.closest('[data-do]'); if (!b) return; const token = b.dataset.tok, what = b.dataset.do;
  if (what === 'close') { tokens = tokens.filter(x => x !== token); delete rides[token]; save(); return drawRides(); }
  if (what === 'cancel' && !sure(b, t('sure')) || what === 'finish' && !(rides[token].driver?.metres <= 150) && !sure(b, t('end_sure'))) return;
  act(b, async () => { rides[token] = await rpc('p_' + what, { token }); drawRides(); });
};
i18n(() => { drawInfo(); drawRides(); });
// Demonstration: this phone stands at the demo pickup point, and the name and number are filled in.
// The second phone is the driver (ride) or the control room (Tent City, ?show=tent).
const TENT = DEMO && new URLSearchParams(location.search).get('show') === 'tent';
if (DEMO) {
  document.body.classList.add('demo'); if (TENT) document.body.classList.add('tent'); geo.start = () => { }; geo.fresh = async () => geo.pos; let linked = false;
  if (!store.get('me')) store.set('me', { name: 'Demo Pilgrim', phone: '9' + String(Math.floor(Math.random() * 1e9)).padStart(9, '0') });
  loadInfo = async () => { info = await rpc('p_info'); const s = info.stops.find(x => x.pickup); geo.pos = { lat: s.lat, lng: s.lng, acc: 10, at: Date.now() }; geo.state = 'on'; drawInfo(); drawRides(); link(); document.dispatchEvent(new Event('info')); };
  const words = () => { $('#pairhow').textContent = t(TENT ? 'pair_how_t' : 'pair_how'); $('#pairwait').textContent = t(TENT ? 'pair_wait_t' : 'pair_wait'); $('#trydemo').textContent = t('demo_again'); }; words(); document.addEventListener('lang', words);
  const link = () => { const on = TENT ? info.desk : info.routes[0].drivers > 0; if (on && !linked) { chime(); toast(t(TENT ? 'demo_linked_t' : 'demo_linked'), false); } linked = on || linked; const wait = !linked && (TENT || !tokens.length); $('#pair').hidden = !wait; document.body.classList.toggle('pairing', wait); };
  const url = new URL('demo.html', location.href); url.search = ''; url.hash = DEMO + (TENT ? '-T' : ''); const q = qrcode(0, 'M'); q.addData(url.href); q.make(); $('#qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); $('#paircode').textContent = DEMO; $('#pairurl').textContent = url.host + url.pathname; $('#pairhere').href = url.href;
}
const me = store.get('me'); if (me) $('#phone').value = me.phone;
poll(loadInfo, DEMO ? 3000 : 20000); poll(refresh, DEMO ? 1500 : 4000);
// Ask at once if this phone has already said yes; otherwise wait for the button, so the question makes sense.
navigator.permissions?.query({ name: 'geolocation' }).then(s => { if (s.state === 'granted') geo.start(); }, () => { });
document.addEventListener('visibilitychange', () => { if (!document.hidden && geo.watch != null) geo.fresh(10000); });
// If an official site is down, its portrait is left out instead of showing a broken picture.
$('#leaders').addEventListener('error', e => e.target.closest('figure')?.remove(), true);

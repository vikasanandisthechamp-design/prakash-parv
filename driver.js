'use strict';
let info = null, me = null, token = store.get('driver'), audio = null, lock = null, skew = 0, rung = null, ending = false;
document.documentElement.style.overflowAnchor = 'none'; // each step starts at the top, with the map in view
const stop = id => info.stops.find(s => s.id === id), label = x => x ? x[lang] : '';
const now = () => Date.now() + skew;
onError = e => { if (e.key === 'signed_out') { token = null; me = null; store.set('driver', null); draw(); } else toast(errText(e)); };

function ring() {
  try { navigator.vibrate?.([500, 200, 500, 200, 500]); } catch { }
  if (!audio) return; for (let i = 0; i < 6; i++) { const o = audio.createOscillator(), g = audio.createGain(), s = audio.currentTime + i * .35; o.frequency.value = i % 2 ? 880 : 660; g.gain.setValueAtTime(.5, s); g.gain.exponentialRampToValueAtTime(.01, s + .3); o.connect(g).connect(audio.destination); o.start(s); o.stop(s + .3); }
}
// Sound and staying awake both need a tap first, so they start with "Start duty".
async function wake() { try { audio ||= new AudioContext(); audio.resume(); } catch { } try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { } }
const here = () => geo.pos && Date.now() - geo.pos.at < 60000 ? { lat: geo.pos.lat, lng: geo.pos.lng } : { lat: null, lng: null };
function set(v) { if (v.error) throw Object.assign(new Error(v.error), { key: v.error }); const had = me?.booking?.status; me = v; skew = Date.parse(v.now) - Date.now(); if (v.on_duty || v.booking) geo.start(); else geo.stop(); const b = v.booking; if (had === 'onboard' && !b && !ending) { chime(); toast(t('closed_by_p'), false); } if (window.sim) sim.follow(v, stop); if (b?.status === 'offered' && rung !== b.id + b.offered_at) { rung = b.id + b.offered_at; ring(); } draw(); if (had !== b?.status) scrollTo({ top: 0 }); }

const leg = (k, s, d) => html`<div class="leg"><small>${t(k)}</small><b>${label(s)}</b>${d != null ? html`<span>${t('away', { d: far(d) })}</span>` : ''}</div>`;
function draw() {
  $('#login').hidden = !!token; const el = $('#job'); if (!token || !me || !info) return put(el, '');
  $('#mode').hidden = info.mode === 'live' && !DEMO; $('#mode .wrap').textContent = t(DEMO ? 'demo_strip' : info.mode === 'paused' ? 'paused_strip' : 'trial');
  const b = me.booking, extra = b && html`<p><b>${t(b.party === 1 ? 'person' : 'persons', { n: b.party })}</b></p>${b.assist ? html`<p class="warn">${t('needs_help')}</p>` : ''}`; let h;
  if (b?.status === 'offered') h = html`<section class="offer"><h2>${t('new_ride')}<span id="left"></span></h2>${leg('from', stop(b.from), away(stop(b.from)))}${leg('to', stop(b.to))}${extra}<button class="btn ok big wide" data-do="yes">${t('accept')}</button><button class="btn wide" data-do="no">${t('decline')}</button></section>`;
  else if (b) {
    const s = b.status, call = DEMO ? '' : html`<a class="btn" href="tel:+91${b.phone}">${t('call_pilgrim')} ${b.phone}</a>`;
    h = html`<section class="job"><h2>${s === 'onboard' ? t('drive_to') : s === 'arrived' ? t('ask_code') : t('go_pick')}</h2>
    ${s === 'onboard' ? leg('to', stop(b.to), away(stop(b.to))) : html`${leg('from', stop(b.from), s === 'accepted' ? away(stop(b.from)) : null)}<p class="trip">${b.name}</p>`}${extra}
    ${s === 'accepted' ? html`<div class="acts">${stop(b.from).lat == null ? html`<a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.from))}">${t('open_map')}</a>` : ''}${call}</div><button class="btn main big wide" data-do="reached">${t('reached')}</button>` : ''}
    ${s === 'arrived' ? html`<input id="code" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${t('ask_code')}"><div class="acts">${call}</div><p class="hint" id="wait"></p><button class="btn" id="absent" data-do="absent" hidden>${t('absent')}</button>` : ''}
    ${s === 'onboard' ? html`${stop(b.to).lat == null ? html`<a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.to))}">${t('open_map')}</a>` : ''}<button class="btn ok big wide" data-do="finish">${t('finish')}</button>` : html`<button class="btn quiet" data-do="release">${t('problem')}</button>`}
    <p class="hint on">${t('d_share')}</p><p class="hint">${t('no_fare')}</p></section>`;
  } else h = html`<section class="duty ${me.on_duty ? 'on' : ''}"><p class="state">${t(me.on_duty ? 'is_on' : 'is_off')}</p>${me.on_duty ? html`<p>${t('wait_ride')}</p>` : me.missed >= 3 ? html`<p class="warn">${t('missed')}</p>` : ''}<button class="btn big ${me.on_duty ? '' : 'ok'}" data-do="duty">${t(me.on_duty ? 'off_duty' : 'on_duty')}</button></section>`;
  const r = info.routes.find(x => x.id === me.route), code = $('#code')?.value;
  const blind = me.on_duty && geo.state !== 'asking' && here().lat == null;
  if (put(el, html`${blind ? html`<p class="warn">${t('d_nogps')}</p>` : ''}${h}<div class="stats"><span><span class="plate">${plate(me.vehicle)}</span> ${me.name}</span><span>${t('done_today')}: <b>${me.done}</b></span></div><p class="hint">${t('my_route')}: ${r ? label(r) : t('any_route')}. ${me.helpline ? html`${t('control')}: <a href="tel:${me.helpline}">${me.helpline}</a>` : ''}</p>${window.sim ? sim.bar() : ''}${me.on_duty || b || DEMO ? '' : html`<button class="btn quiet" data-do="logout">${t('logout')}</button>`}`) && code && $('#code')) $('#code').value = code;
  clock(); drawMap();
}
// The driver sees the way inside this page, because leaving it for another app stops the live position.
function drawMap() {
  const b = me?.booking, p = geo.pos; if (!b || b.status === 'arrived') return live.hide($('#map'));
  const s = stop(b.status === 'onboard' ? b.to : b.from); live.show($('#map'), b.id + b.status + !!p, [{ id: 'go', lat: s.lat, lng: s.lng, kind: 'stop', text: label(s) }, ...(p ? [{ id: 'auto', lat: p.lat, lng: p.lng, kind: 'auto', text: '' }] : [])]);
}
const away = s => geo.pos && s.lat != null ? metres(geo.pos, s) : null;
function clock() {
  const b = me?.booking; if (!b) return;
  if ($('#left')) $('#left').textContent = Math.max(0, Math.round(me.offer_seconds - (now() - Date.parse(b.offered_at)) / 1000));
  if ($('#wait')) { const m = me.absent_minutes - (now() - Date.parse(b.arrived_at)) / 60000; $('#wait').textContent = m > 0 ? t('absent_in', { n: Math.ceil(m) }) : ''; $('#absent').hidden = m > 0; }
}
$('#login').onsubmit = e => {
  e.preventDefault(); act(e.submitter, async () => {
    const r = await rpc('d_login', { vehicle: $('#vehicle').value, pin: $('#pin').value }); if (r.error) throw Object.assign(new Error(r.error), { key: r.error });
    token = r.token; store.set('driver', token); $('#pin').value = ''; info ||= await rpc('p_info'); set(await rpc('d_poll', { token }));
  });
};
$('#job').onclick = e => {
  const b = e.target.closest('[data-do]'); if (!b) return; if (b.dataset.do === 'sim') { sim.toggle(); return draw(); } const k = b.dataset.do, booking = me.booking?.id;
  if (['absent', 'release'].includes(k) && !sure(b, t('confirm_tap'))) return;
  if (k === 'logout') { token = me = null; store.set('driver', null); return draw(); }
  if (k === 'finish') { const d = away(stop(me.booking.to)); if (d > 400 && !sure(b, t('not_drop', { d: far(d) }))) return; }
  if (k === 'duty') wake(); ending = k === 'finish';
  act(b, async () => set(await ({
    duty: async () => { if (me.on_duty) return rpc('d_duty', { token, on_duty: false }); if (!await geo.fresh(20000)) throw Object.assign(new Error('gps'), { key: 'need_gps' }); return rpc('d_duty', { token, on_duty: true, ...here() }); }, yes: () => rpc('d_respond', { token, booking, accept: true }), no: () => rpc('d_respond', { token, booking, accept: false }),
    reached: async () => { await geo.fresh(10000); return rpc('d_arrived', { token, booking, ...here() }); }, finish: () => rpc('d_finish', { token, booking, ...here() }),
    absent: () => rpc('d_absent', { token, booking }), release: () => rpc('d_release', { token, booking }),
  })[k]()));
};
// Four digits are enough: no button to find. A wrong OTP empties the box.
$('#job').addEventListener('input', e => { const c = e.target; if (c.id !== 'code' || !/^\d{4}$/.test(c.value.trim())) return; const booking = me.booking?.id, code = c.value.trim(); c.disabled = true; act(null, async () => { try { set(await rpc('d_start', { token, booking, code })); } finally { if (c.isConnected) { c.value = ''; c.disabled = false; c.focus(); } } }); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && me?.on_duty) wake(); });
geo.change = draw; i18n(draw); draw(); setInterval(clock, 1000);
if (DEMO) { document.body.classList.add('demo'); if (!token) location.replace('demo.html#' + DEMO); }
poll(async () => { info = await rpc('p_info'); if (window.sim) sim.setup(info); draw(); }, 30000);
poll(async () => { if (token && (!DEMO || info) && !document.querySelector('#job button:disabled')) { if (me?.on_duty) geo.fresh(20000); const k = token, v = await rpc('d_poll', { token, ...here() }); if (k === token) set(v); } }, DEMO ? 1500 : 4000);

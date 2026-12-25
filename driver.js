'use strict';
let info = null, me = null, token = store.get('driver'), pos = null, watch = null, audio = null, lock = null, skew = 0, rung = null;
const stop = id => info.stops.find(s => s.id === id), label = x => x ? x[lang] : '';
const now = () => Date.now() + skew;
onError = e => { if (e.key === 'signed_out') { token = null; me = null; store.set('driver', null); draw(); } else toast(errText(e)); };

function ring() {
  try { navigator.vibrate?.([500, 200, 500, 200, 500]); } catch { }
  if (!audio) return; for (let i = 0; i < 6; i++) { const o = audio.createOscillator(), g = audio.createGain(), s = audio.currentTime + i * .35; o.frequency.value = i % 2 ? 880 : 660; g.gain.setValueAtTime(.5, s); g.gain.exponentialRampToValueAtTime(.01, s + .3); o.connect(g).connect(audio.destination); o.start(s); o.stop(s + .3); }
}
// Sound and staying awake both need a tap first, so they start with "Start duty".
async function wake() { try { audio ||= new AudioContext(); audio.resume(); } catch { } try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { } }
function gps(on) {
  if (!navigator.geolocation) return;
  if (on && watch == null) watch = navigator.geolocation.watchPosition(p => pos = { lat: p.coords.latitude, lng: p.coords.longitude, at: Date.now() }, () => { }, { enableHighAccuracy: true, maximumAge: 10000 });
  if (!on && watch != null) { navigator.geolocation.clearWatch(watch); watch = pos = null; }
}
const here = () => pos && Date.now() - pos.at < 60000 ? { lat: pos.lat, lng: pos.lng } : { lat: null, lng: null };
function set(v) { if (v.error) throw Object.assign(new Error(v.error), { key: v.error }); me = v; skew = Date.parse(v.now) - Date.now(); gps(v.on_duty); const b = v.booking; if (b?.status === 'offered' && rung !== b.id + b.offered_at) { rung = b.id + b.offered_at; ring(); } draw(); }

const leg = (k, s) => html`<div class="leg"><small>${t(k)}</small><b>${label(s)}</b></div>`;
function draw() {
  $('#login').hidden = !!token; const el = $('#job'); if (!token || !me || !info) return put(el, '');
  $('#mode').hidden = info.mode === 'live'; $('#mode .wrap').textContent = t(info.mode === 'paused' ? 'paused_strip' : 'trial');
  const b = me.booking, extra = b && html`<p><b>${t(b.party === 1 ? 'person' : 'persons', { n: b.party })}</b></p>${b.assist ? html`<p class="warn">${t('needs_help')}</p>` : ''}`; let h;
  if (b?.status === 'offered') h = html`<section class="offer"><h2>${t('new_ride')}<span id="left"></span></h2>${leg('from', stop(b.from))}${leg('to', stop(b.to))}${extra}<button class="btn ok big wide" data-do="yes">${t('accept')}</button><button class="btn wide" data-do="no">${t('decline')}</button></section>`;
  else if (b) {
    const s = b.status, call = html`<a class="btn" href="tel:+91${b.phone}">${t('call_pilgrim')} ${b.phone}</a>`;
    h = html`<section class="job"><h2>${s === 'onboard' ? t('drive_to') : s === 'arrived' ? t('ask_code') : t('go_pick')}</h2>
    ${s === 'onboard' ? leg('to', stop(b.to)) : html`${leg('from', stop(b.from))}<p class="trip">${b.name}</p>`}${extra}
    ${s === 'accepted' ? html`<div class="acts"><a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.from))}">${t('open_map')}</a>${call}</div><button class="btn main big wide" data-do="reached">${t('reached')}</button>` : ''}
    ${s === 'arrived' ? html`<input id="code" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${t('ask_code')}"><button class="btn main big wide" data-do="start">${t('start')}</button><div class="acts">${call}</div><p class="hint" id="wait"></p><button class="btn" id="absent" data-do="absent" hidden>${t('absent')}</button>` : ''}
    ${s === 'onboard' ? html`<div class="acts"><a class="btn" target="_blank" rel="noopener" href="${mapUrl(stop(b.to))}">${t('open_map')}</a></div><button class="btn ok big wide" data-do="finish">${t('finish')}</button>` : html`<button class="btn quiet" data-do="release">${t('problem')}</button>`}
    <p class="hint">${t('no_fare')}</p></section>`;
  } else h = html`<section class="duty ${me.on_duty ? 'on' : ''}"><p class="state">${t(me.on_duty ? 'is_on' : 'is_off')}</p>${me.on_duty ? html`<p>${t('wait_ride')}</p>` : me.missed >= 3 ? html`<p class="warn">${t('missed')}</p>` : ''}<button class="btn big ${me.on_duty ? '' : 'ok'}" data-do="duty">${t(me.on_duty ? 'off_duty' : 'on_duty')}</button></section>`;
  const r = info.routes.find(x => x.id === me.route), code = $('#code')?.value;
  if (put(el, html`${h}<div class="stats"><span><span class="plate">${me.vehicle}</span> ${me.name}</span><span>${t('done_today')}: <b>${me.done}</b></span></div><p class="hint">${t('my_route')}: ${r ? label(r) : t('any_route')}. ${me.helpline ? html`${t('control')}: <a href="tel:${me.helpline}">${me.helpline}</a>` : ''}</p>${me.on_duty || b ? '' : html`<button class="btn quiet" data-do="logout">${t('logout')}</button>`}`) && code && $('#code')) $('#code').value = code;
  clock();
}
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
  const b = e.target.closest('[data-do]'); if (!b) return; const k = b.dataset.do, booking = me.booking?.id;
  if (['absent', 'release'].includes(k) && !sure(b, t('confirm_tap'))) return;
  if (k === 'logout') { token = me = null; store.set('driver', null); return draw(); }
  if (k === 'duty') wake();
  act(b, async () => set(await ({
    duty: () => rpc('d_duty', { token, on_duty: !me.on_duty }), yes: () => rpc('d_respond', { token, booking, accept: true }), no: () => rpc('d_respond', { token, booking, accept: false }),
    reached: () => rpc('d_arrived', { token, booking, ...here() }), start: () => rpc('d_start', { token, booking, code: $('#code').value }), finish: () => rpc('d_finish', { token, booking }),
    absent: () => rpc('d_absent', { token, booking }), release: () => rpc('d_release', { token, booking }),
  })[k]()));
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && me?.on_duty) wake(); });
i18n(draw); draw(); setInterval(clock, 1000);
poll(async () => { info = await rpc('p_info'); draw(); }, 30000);
poll(async () => { if (token && !document.querySelector('#job button:disabled')) { const k = token, v = await rpc('d_poll', { token, ...here() }); if (k === token) set(v); } }, 4000);

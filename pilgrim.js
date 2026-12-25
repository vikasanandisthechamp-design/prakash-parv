'use strict';
let info = null, rides = {}, tokens = store.get('tokens') || [], party = 1, showForm = false;
const stop = id => info.stops.find(s => s.id === id), label = x => x ? x[lang] : '';
const LIVE = ['waiting', 'offered', 'accepted', 'arrived', 'onboard'];
const openRoutes = () => info.routes.filter(r => r.open);
// A pair of stops is served when one open route contains both; prefer the route with more drivers.
const findRoute = (a, b) => openRoutes().filter(r => r.stops.includes(a) && r.stops.includes(b)).sort((x, y) => y.drivers - x.drivers)[0];

function options(sel, list) { const v = sel.value; put(sel, html`<option value="">${t('choose')}</option>${list.map(s => html`<option value="${s.id}">${label(s)}</option>`)}`); sel.value = list.some(s => s.id == v) ? v : ''; }
function drawForm() {
  if (!info) return;
  const on = new Set(openRoutes().flatMap(r => r.stops)), a = info.stops.filter(s => s.open && on.has(s.id)); options($('#from'), a);
  const f = +$('#from').value; options($('#to'), a.filter(s => s.id !== f && (!f || findRoute(f, s.id))));
  const r = f && +$('#to').value && findRoute(f, +$('#to').value), el = $('#route'); el.hidden = !r;
  if (r) put(el, html`<b>${label(r)}.</b> ${r.drivers ? t('drivers_now', { n: r.drivers }) : t('no_drivers')}${r.confirmed ? '' : html`<br><span class="draft">${t('draft')}</span>`}`);
  party = Math.min(party, info.max_party); $('#party').textContent = party; $('#limit').hidden = party < info.max_party; $('#limit').textContent = t('more_people', { n: info.max_party });
}
function drawInfo() {
  if (!info) return;
  $('#mode').hidden = info.mode === 'live'; $('#mode .wrap').textContent = t(info.mode === 'paused' ? 'paused_strip' : 'trial');
  $('#notes').hidden = !info.notices.length; put($('#notes ul'), html`${info.notices.map(n => html`<li>${n.body}<small>${time(n.at)}</small></li>`)}`);
  put($('#routes'), html`${info.routes.map(r => html`<li class="${r.open ? '' : 'shut'}"><h3>${label(r)}${r.open ? '' : ' (' + t('closed') + ')'}</h3><ol>${r.stops.map(i => html`<li><a href="${mapUrl(stop(i))}" target="_blank" rel="noopener">${label(stop(i))}</a></li>`)}</ol>${r.confirmed ? '' : html`<p class="hint draft">${t('draft')}</p>`}</li>`)}`);
  put($('#days'), html`${CONFIG.programme.map(p => html`<li><b>${p.d}</b>${p[lang]}</li>`)}`);
  put($('#helpline'), info.helpline ? html`<a href="tel:${info.helpline}">${info.helpline}</a>` : html`<span style="font-size:17px;font-weight:500">${t('no_helpline')}</span>`);
  drawForm();
}
function card(tok, b) {
  const n = { accepted: 1, arrived: 2, onboard: 3, completed: 4 }[b.status] || 0, live = LIVE.includes(b.status), d = b.driver;
  return html`<article class="panel"><div><p class="state">${t('s_' + b.status)}</p><p class="trip">${label(stop(b.from))} → ${label(stop(b.to))}, ${t(b.party === 1 ? 'person' : 'persons', { n: b.party })}</p></div>
  ${b.status !== 'cancelled' && b.status !== 'absent' ? html`<ol class="prog">${[1, 2, 3, 4].map(i => html`<li class="${i <= n ? 'on' : ''}">${t('st' + i)}</li>`)}</ol>` : ''}
  ${b.ahead != null && b.status === 'waiting' ? html`<p>${b.ahead ? t('ahead', { n: b.ahead }) : t('next')}</p>` : ''}
  ${T['r_' + b.reason] ? html`<p>${t('r_' + b.reason)}</p>` : ''}
  ${d ? html`<div><p class="hint">${t('check_vehicle')}</p><div class="who"><span class="plate">${d.vehicle}</span><b>${d.name}</b></div></div>` : ''}
  ${b.code ? html`<div class="code">${t('code')}<b>${b.code}</b></div>` : ''}
  ${b.late ? html`<p class="warn">${t('late')}</p><button class="btn main" data-do="rematch" data-tok="${tok}">${t('rematch')}</button>` : ''}
  ${d ? html`<div class="acts"><a class="btn" href="tel:+91${d.phone}">${t('call_driver')} ${d.phone}</a>${d.lat != null && b.status === 'accepted' ? html`<a class="btn" target="_blank" rel="noopener" href="${mapUrl(d)}">${t('see_map')}</a>` : ''}</div>` : ''}
  ${live ? b.status === 'onboard' ? '' : html`<button class="btn quiet" data-do="cancel" data-tok="${tok}">${t('cancel')}</button>` : html`<button class="btn" data-do="close" data-tok="${tok}">${t('close')}</button>`}</article>`;
}
let before = {};
function drawRides() {
  if (!info) return;
  const mine = tokens.filter(x => rides[x]); put($('#rides'), html`${mine.map(x => card(x, rides[x]))}`);
  for (const x of mine) { const s = rides[x].status; if (before[x] && before[x] !== s && ['accepted', 'arrived'].includes(s)) { try { navigator.vibrate?.([300, 100, 300]); } catch { } } before[x] = s; }
  $('#more').hidden = !mine.length || showForm; $('#form').hidden = mine.length > 0 && !showForm;
}
const save = () => store.set('tokens', tokens);
async function refresh() { if (tokens.length) { const r = await rpc('p_status', { tokens }); rides = { ...rides, ...r }; drawRides(); } }
async function loadInfo() { info = await rpc('p_info'); drawInfo(); drawRides(); }

$('#from').onchange = $('#to').onchange = drawForm;
$('#less').onclick = () => { party = Math.max(1, party - 1); drawForm(); }; $('#plus').onclick = () => { party = Math.min(info?.max_party || 4, party + 1); drawForm(); };
$('#more').onclick = () => { showForm = true; drawRides(); $('#from').focus(); };
$('#form').onsubmit = e => {
  e.preventDefault(); act(e.submitter, async () => {
    const f = +$('#from').value, to = +$('#to').value, r = f && to && findRoute(f, to), name = $('#name').value.trim(), phone = $('#phone').value;
    if (!r) return toast(t('e_bad_stop_pick'));
    const x = await rpc('p_book', { name, phone, party, assist: $('#assist').checked, route: r.id, from_stop: f, to_stop: to });
    tokens = [x.token, ...tokens].slice(0, 10); rides[x.token] = x.booking; save(); store.set('me', { name, phone }); showForm = false; drawRides(); $('#rides').scrollIntoView({ block: 'center' });
  });
};
$('#rides').onclick = e => {
  const b = e.target.closest('[data-do]'); if (!b) return; const token = b.dataset.tok, what = b.dataset.do;
  if (what === 'close') { tokens = tokens.filter(x => x !== token); delete rides[token]; save(); return drawRides(); }
  if (what === 'cancel' && !sure(b, t('sure'))) return;
  act(b, async () => { rides[token] = await rpc('p_' + what, { token }); drawRides(); });
};
i18n(() => { drawInfo(); drawRides(); });
const me = store.get('me'); if (me) { $('#name').value = me.name; $('#phone').value = me.phone; }
poll(async () => { await loadInfo(); const s = new URLSearchParams(location.search).get('stop'); if (s && !$('#from').value) { $('#from').value = s; drawForm(); } }, 20000); poll(refresh, 4000);

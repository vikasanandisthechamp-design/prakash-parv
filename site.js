'use strict';
// The guide around the booking panel: opening, kirtan, 3D scene, and every section drawn from guide.js.
Object.assign(T, {
  site: ['प्रकाश पर्व, पटना साहिब', 'ਪ੍ਰਕਾਸ਼ ਪੁਰਬ, ਪਟਨਾ ਸਾਹਿਬ', 'Prakash Parv, Patna Sahib'], hail: ['जी आयां नूं', 'ਜੀ ਆਇਆਂ ਨੂੰ', 'Ji aayan nu'], parv: ['360वां प्रकाश पर्व', '360ਵਾਂ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ', '360th Prakash Parv'],
  parv_when: ['तख्त श्री हरिमंदिर जी, पटना साहिब। 9 से 16 जनवरी 2027', 'ਤਖ਼ਤ ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਜੀ, ਪਟਨਾ ਸਾਹਿਬ। 9 ਤੋਂ 16 ਜਨਵਰੀ 2027', 'Takht Sri Harmandir Ji, Patna Sahib. 9 to 16 January 2027'],
  days_left: ['{n} दिन बाद', '{n} ਦਿਨ ਬਾਅਦ', '{n} days to go'], on_now: ['अभी चल रहा है', 'ਹੁਣ ਚੱਲ ਰਿਹਾ ਹੈ', 'Happening now'],
  n_ride: ['सवारी', 'ਸਵਾਰੀ', 'Ride'], n_events: ['कार्यक्रम', 'ਸਮਾਗਮ', 'Events'], n_travel: ['यात्रा', 'ਯਾਤਰਾ', 'Travel'], n_stay: ['ठहरना', 'ਰਿਹਾਇਸ਼', 'Stay'], n_help: ['मदद', 'ਮਦਦ', 'Help'], n_places: ['दर्शन', 'ਦਰਸ਼ਨ', 'Gurdwaras'],
  events_head: ['किस दिन क्या है', 'ਕਿਸ ਦਿਨ ਕੀ ਹੈ', 'What happens each day'], main_day: ['मुख्य दिन', 'ਮੁੱਖ ਦਿਨ', 'Main day'], january: ['जनवरी 2027', 'ਜਨਵਰੀ 2027', 'January 2027'], no_event: ['इस दिन का कार्यक्रम अभी घोषित नहीं है।', 'ਇਸ ਦਿਨ ਦਾ ਸਮਾਗਮ ਹਾਲੇ ਐਲਾਨਿਆ ਨਹੀਂ ਗਿਆ।', 'Nothing has been announced for this day yet.'],
  no_time: ['समय की घोषणा बाकी', 'ਸਮੇਂ ਦਾ ਐਲਾਨ ਬਾਕੀ', 'Time to be announced'], confirm: ['पुष्टि बाकी', 'ਪੁਸ਼ਟੀ ਬਾਕੀ', 'To be confirmed'], till: ['{d} जनवरी तक', '{d} ਜਨਵਰੀ ਤੱਕ', 'until {d} January'],
  places_head: ['गुरु साहिब की नगरी', 'ਗੁਰੂ ਸਾਹਿਬ ਦੀ ਨਗਰੀ', 'In the Guru’s city'], open_way: ['रास्ता देखें', 'ਰਾਹ ਦੇਖੋ', 'Directions'],
  trains_head: ['पंजाब और उत्तर भारत की विशेष ट्रेनें', 'ਪੰਜਾਬ ਅਤੇ ਉੱਤਰ ਭਾਰਤ ਦੀਆਂ ਵਿਸ਼ੇਸ਼ ਰੇਲਾਂ', 'Special trains from Punjab and the north'], to_patna: ['पटना की ओर', 'ਪਟਨਾ ਵੱਲ', 'To Patna'], from_patna: ['वापसी', 'ਵਾਪਸੀ', 'Return'], train_check: ['यात्रा से पहले 139 पर या NTES ऐप में समय जांच लें।', 'ਯਾਤਰਾ ਤੋਂ ਪਹਿਲਾਂ 139 ਤੇ ਜਾਂ NTES ਐਪ ਵਿੱਚ ਸਮਾਂ ਜਾਂਚ ਲਵੋ।', 'Check on 139 or in the NTES app before you travel.'],
  departs: ['छूटेगी', 'ਚੱਲੇਗੀ', 'Leaves'], arrives: ['पहुंचेगी', 'ਪਹੁੰਚੇਗੀ', 'Arrives'], halts: ['पटना साहिब स्टेशन पर रुकने वाली {n} और ट्रेनें', 'ਪਟਨਾ ਸਾਹਿਬ ਸਟੇਸ਼ਨ ਤੇ ਰੁਕਣ ਵਾਲੀਆਂ {n} ਹੋਰ ਰੇਲਾਂ', '{n} more trains that stop at Patna Sahib station'], halts_note: ['8 से 20 जनवरी तक, 2 मिनट का ठहराव। सभी ट्रेनें रोज नहीं चलतीं।', '8 ਤੋਂ 20 ਜਨਵਰੀ ਤੱਕ, 2 ਮਿੰਟ ਦਾ ਠਹਿਰਾਅ। ਸਾਰੀਆਂ ਰੇਲਾਂ ਰੋਜ਼ ਨਹੀਂ ਚੱਲਦੀਆਂ।', '8 to 20 January, for 2 minutes. Not every train runs daily.'], find_train: ['ट्रेन का नाम या नंबर', 'ਰੇਲ ਦਾ ਨਾਮ ਜਾਂ ਨੰਬਰ', 'Train name or number'],
  help_head: ['एक कॉल पर मदद', 'ਇੱਕ ਕਾਲ ਤੇ ਮਦਦ', 'Help is one call away'], help_112: ['पुलिस, आग, एम्बुलेंस। कोई भी आपात स्थिति, दिन-रात।', 'ਪੁਲਿਸ, ਅੱਗ, ਐਂਬੂਲੈਂਸ। ਕੋਈ ਵੀ ਐਮਰਜੈਂਸੀ, ਦਿਨ-ਰਾਤ।', 'Police, fire, ambulance. Any emergency, day or night.'], help_note: ['प्रकाश पर्व का विशेष नियंत्रण कक्ष और व्हाट्सऐप नंबर घोषित होते ही यहां जुड़ जाएंगे।', 'ਪ੍ਰਕਾਸ਼ ਪੁਰਬ ਦਾ ਵਿਸ਼ੇਸ਼ ਕੰਟਰੋਲ ਰੂਮ ਅਤੇ ਵਟਸਐਪ ਨੰਬਰ ਐਲਾਨ ਹੁੰਦੇ ਹੀ ਇੱਥੇ ਜੁੜ ਜਾਣਗੇ।', 'The special Prakash Parv control room and WhatsApp numbers will be added here once announced.'],
  notices_none: ['', '', ''], updated: ['जानकारी अपडेट: {d}', 'ਜਾਣਕਾਰੀ ਅੱਪਡੇਟ: {d}', 'Information updated: {d}'], sources: ['जानकारी के स्रोत', 'ਜਾਣਕਾਰੀ ਦੇ ਸਰੋਤ', 'Where this information comes from'], credits: ['चित्र और कीर्तन', 'ਤਸਵੀਰਾਂ ਅਤੇ ਕੀਰਤਨ', 'Pictures and kirtan'],
  draft_note: ['यह परीक्षण संस्करण है। कार्यक्रम और नंबरों की जिला प्रशासन से पुष्टि बाकी है।', 'ਇਹ ਪਰਖ ਸੰਸਕਰਣ ਹੈ। ਸਮਾਗਮਾਂ ਅਤੇ ਨੰਬਰਾਂ ਦੀ ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ ਤੋਂ ਪੁਸ਼ਟੀ ਬਾਕੀ ਹੈ।', 'This is a trial version. The programme and numbers still await the district administration’s confirmation.'],
  try_demo: ['दो फोन पर पूरी सवारी देखें', 'ਦੋ ਫ਼ੋਨਾਂ ਤੇ ਪੂਰੀ ਸਵਾਰੀ ਦੇਖੋ', 'See a full ride on two phones'], sound_on: ['कीर्तन चलाएं', 'ਕੀਰਤਨ ਚਲਾਓ', 'Play kirtan'], sound_off: ['कीर्तन बंद करें', 'ਕੀਰਤਨ ਬੰਦ ਕਰੋ', 'Mute kirtan'],
  pair_head: ['अब दूसरा फोन जोड़ें', 'ਹੁਣ ਦੂਜਾ ਫ਼ੋਨ ਜੋੜੋ', 'Now connect the second phone'], pair_how: ['दूसरे फोन के कैमरे से यह कोड स्कैन करें। वह चालक का फोन बन जाएगा।', 'ਦੂਜੇ ਫ਼ੋਨ ਦੇ ਕੈਮਰੇ ਨਾਲ ਇਹ ਕੋਡ ਸਕੈਨ ਕਰੋ। ਉਹ ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਬਣ ਜਾਵੇਗਾ।', 'Scan this with the second phone’s camera. That phone becomes the driver’s.'], pair_or: ['या उस पर खोलें', 'ਜਾਂ ਉਸ ਤੇ ਖੋਲ੍ਹੋ', 'or open on it'], pair_code: ['और यह कोड लिखें', 'ਅਤੇ ਇਹ ਕੋਡ ਲਿਖੋ', 'and type this code'], pair_wait: ['चालक के ड्यूटी शुरू करने का इंतजार है', 'ਚਾਲਕ ਦੇ ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰਨ ਦੀ ਉਡੀਕ ਹੈ', 'Waiting for the driver to start duty'],
});
const ICON = { ride: 'M3 15V8.5L5.5 5H17l3 6.5V15M3 15h18v2H3zM9 5v6h10.5M9 11v4', events: 'M4 6h16v14H4zM4 10h16M8 3v5m8-5v5', travel: 'M6 4h12v12H6zM6 11h12M8.5 20 7 16m8.500 4 1.500-4M9 13.500h.01M15 13.500h.01M12 4v7', stay: 'M3 19V7m0 9h18v3m0-3v-2.500a3 3 0 0 0-3-3h-8V16M6.500 12.500h.01', help: 'M6 3h3l1.500 4.500L8 9.500a12 12 0 0 0 6.500 6.500l2-2.500L21 15v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3Z', places: 'M4 21V11m16 10V11M2 21h20M8 21v-5a4 4 0 0 1 8 0v5M5 11c0-4 4-4.500 7-8 3 3.500 7 4 7 8Z' };
const icon = k => new Safe(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`), G = window.GUIDE, w = x => x ? (typeof x === 'string' ? x : x[lang]) : '';
const tag = x => x.status === 'confirm' ? html`<em class="tbc">${t('confirm')}</em>` : '', telHref = n => 'tel:' + n.replace(/[^\d+]/g, ''), nice = n => /^\d{10}$/.test(n) ? n.slice(0, 5) + ' ' + n.slice(5) : n;
const today = () => new Date(Date.now() + 19800000).toISOString().slice(0, 10), dayNo = d => +d.slice(8), weekday = (d, l = 'short') => WEEK[lang + l][new Date(d).getUTCDay()];
const WEEK = Object.fromEntries(Object.entries({ hishort: 'रवि सोम मंगल बुध गुरु शुक्र शनि', hilong: 'रविवार सोमवार मंगलवार बुधवार गुरुवार शुक्रवार शनिवार', pashort: 'ਐਤ ਸੋਮ ਮੰਗਲ ਬੁੱਧ ਵੀਰ ਸ਼ੁੱਕਰ ਸ਼ਨਿੱਚਰ', palong: 'ਐਤਵਾਰ ਸੋਮਵਾਰ ਮੰਗਲਵਾਰ ਬੁੱਧਵਾਰ ਵੀਰਵਾਰ ਸ਼ੁੱਕਰਵਾਰ ਸ਼ਨਿੱਚਰਵਾਰ', enshort: 'Sun Mon Tue Wed Thu Fri Sat', enlong: 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday' }).map(([k, v]) => [k, v.split(' ')]));
const DAYS = Array.from({ length: 14 }, (_, i) => '2027-01-' + String(i + 3).padStart(2, '0')); let day = DAYS.includes(today()) ? today() : '2027-01-13';
const onDay = d => G.events.filter(e => e.from <= d && (e.to || e.from) >= d);

function eventsView() {
  const list = onDay(day), main = G.event.mainDays.includes(day);
  return html`<div class="wrap"><h2>${t('events_head')}</h2><p class="month">${t('january')}</p></div>
  <div class="days" role="tablist">${DAYS.map(d => html`<button role="tab" data-day="${d}" aria-selected="${d === day}" class="${G.event.mainDays.includes(d) ? 'main' : ''}"><small>${weekday(d)}</small><b>${dayNo(d)}</b><i>${onDay(d).length ? new Safe('<u></u>'.repeat(Math.min(3, onDay(d).length))) : ''}</i></button>`)}</div>
  <div class="wrap day"><p class="day-name"><span class="num">${dayNo(day)}</span><span>${weekday(day, 'long')}${main ? html`<b>${t('main_day')}</b>` : ''}</span></p>
  ${list.length ? html`<ul>${list.map(e => html`<li class="k-${e.kind}"><span class="at-time ${e.time ? '' : 'none'}">${e.time || t('no_time')}</span><div><h3>${w(e.title)} ${tag(e)}</h3><p>${w(e.place)}</p>${e.detail || (e.to && e.to > day) ? html`<p class="more">${w(e.detail)} ${e.to && e.to > day ? t('till', { d: dayNo(e.to) }) : ''}</p>` : ''}</div></li>`)}</ul>` : html`<p>${t('no_event')}</p>`}</div>`;
}
const PICS = { takht: 'media/takht.jpg' };
const placesView = () => html`<div class="wrap"><h2>${t('places_head')}</h2><div class="places">${G.places.map((p, i) => html`<article class="${i ? '' : 'first'}">${PICS[p.id] ? html`<img src="${PICS[p.id]}" alt="${w(p.name)}" loading="lazy" width="1280" height="718">` : ''}<div><h3>${w(p.name)}</h3><p class="wherep">${w(p.where)}</p><p>${w(p.about)}</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name.en + (p.id === 'rajgir' ? '' : ' Patna'))}" target="_blank" rel="noopener">${t('open_way')}</a></div></article>`)}</div></div>`;
const items = id => { const s = G.sections.find(x => x.id === id); return html`<h2>${w(s.title)}</h2><dl class="facts">${s.items.map(i => html`<div><dt>${w(i.title)} ${tag(i)}</dt><dd>${phones(w(i.body))}</dd></div>`)}</dl>`; };
// Numbers inside a sentence become links too.
const phones = s => s.split(/(\b(?:[6-9]\d{9}|112|1098|139)\b)/).map((x, i) => i % 2 ? html`<a href="tel:${x}">${nice(x)}</a>` : x);
const trainDates = l => l.map(dayNo).join(', '), nextDay = s => { const [a, b] = s.split(' next day'); return b === undefined ? html`${s.replace(/ \(.*\)/, '')} <em class="tbc">${t('confirm')}</em>` : html`${a}<sup>+1</sup>`; };
function trainsView() {
  const S = G.trains.specials.list, col = (k, l) => html`<div><h4>${t(k)}</h4>${l.map(x => html`<article class="train"><b class="no">${x.number}</b><p>${x.from_station} → ${x.to_station}</p><p class="times"><span><small>${t('departs')}</small>${x.departs}</span><span><small>${t('arrives')}</small>${nextDay(x.arrives)}</span><span><small>${t('january')}</small>${trainDates(x.dates)}</span></p></article>`)}</div>`, up = x => /Patna|Patliputra/.test(x.to_station);
  return html`<h3 class="sub">${t('trains_head')}</h3><p class="caution">${phones(t('train_check'))}</p><div class="trains">${col('to_patna', S.filter(up))}${col('from_patna', S.filter(x => !up(x)))}</div>
  <details class="halts"><summary>${t('halts', { n: G.trains.halts.list.length })}</summary><p>${t('halts_note')}</p><input id="findtrain" placeholder="${t('find_train')}" aria-label="${t('find_train')}"><ul>${G.trains.halts.list.map(x => html`<li data-find="${(x.number + ' ' + x.name).toLowerCase()}"><b>${x.number}</b><span>${x.name}</span><time>${x.arrives}</time></li>`)}</ul></details>`;
}
function helpView() {
  const c = G.contacts, groups = Object.keys(G.contactGroups).filter(g => c.some(x => x.group === g && x.id !== '112'));
  return html`<div class="wrap"><h2>${t('help_head')}</h2><a class="sos" href="tel:112"><b>112</b><span>${t('help_112')}</span></a><div class="phones">${groups.map(g => html`<section><h3>${w(G.contactGroups[g])}</h3><ul>${c.filter(x => x.group === g && x.id !== '112').map(x => html`<li><span>${w(x.label)}${x.hours && !/24x7/.test(x.hours) ? html`<small>${hours(x.hours)}</small>` : x.hours ? html`<small>24×7</small>` : ''}</span><span class="nums">${x.numbers.map(n => html`<a href="${telHref(n)}">${nice(n)}</a>`)}</span></li>`)}</ul></section>`)}</div><p class="later">${t('help_note')}</p></div>`;
}
const hours = h => lang === 'en' ? h : h.replace('Mon-Fri', lang === 'hi' ? 'सोम-शुक्र' : 'ਸੋਮ-ਸ਼ੁੱਕਰ').replace('20 Dec 2026 to 20 Jan 2027', lang === 'hi' ? '20 दिसंबर से 20 जनवरी' : '20 ਦਸੰਬਰ ਤੋਂ 20 ਜਨਵਰੀ');
function draw() {
  put($('#guide'), html`<section class="arcade night" id="events">${eventsView()}</section>
  <section class="marble" id="notes" hidden><div class="wrap"><h2>${t('notices')}</h2><ul class="notes"></ul></div></section>
  <section class="marble" id="places">${placesView()}</section>
  <section class="kesri arcade" id="help">${helpView()}</section>
  <section class="marble" id="travel"><div class="wrap split">${items('arrive')}</div><div class="wrap">${trainsView()}</div></section>
  <section class="marble tint" id="stay"><div class="wrap split">${items('stay')}</div><div class="wrap split">${items('langar')}</div></section>
  <section class="marble" id="routesec"><div class="wrap"><h2>${t('routes_head')}</h2><ul class="routes" id="routes"></ul></div></section>
  <section class="marble tint" id="health"><div class="wrap split">${items('health')}</div><div class="wrap split">${items('safety')}</div></section>
  <section class="night arcade foot"><div class="wrap"><div id="leaders" class="leaders" hidden></div><p class="own">${CONFIG.owner[lang]}</p><p>${t('control')}: <span id="helpline"></span></p><p class="trialnote">${t('draft_note')}</p><p>${t('updated', { d: G.version.split('-').reverse().join('.') })}</p>
  <details><summary>${t('sources')}</summary><ul>${Object.values(G.sources).map(s => html`<li><a href="${s.url}" target="_blank" rel="noopener">${s.title}</a> <small>${s.date}</small></li>`)}</ul></details>
  <details><summary>${t('credits')}</summary><ul><li>Kirtan: <a href="https://commons.wikimedia.org/wiki/File:Video_of_a_kirtan_performance_at_Gurdwara_Guru_Nanak_Mission_Centre_in_Springdale,_Brampton,_Ontario,_Canada,_23_February_2026_02.webm" target="_blank" rel="noopener">recorded at Gurdwara Guru Nanak Mission Centre, Brampton, 23 February 2026</a>, by MaplesyrupSushi, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Sound only, levelled and looped; this version carries the same licence.</li><li>Photograph: <a href="https://commons.wikimedia.org/wiki/File:Takht_Sri_Patna_Sahib_02.jpg" target="_blank" rel="noopener">Takht Sri Patna Sahib</a>, by Shivamsetu, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, reduced in size.</li><li>Maps: OpenStreetMap contributors.</li></ul></details>
  <nav><a href="driver.html">${t('driver_link')}</a><a href="control.html">${t('control_link')}</a><a href="demo.html">${t('try_demo')}</a></nav></div></section>`);
  const nav = [['ride', 'top'], ['events', 'events'], ['help', 'help'], ['travel', 'travel'], ['stay', 'stay']]; put($('#dock'), html`${nav.map(([k, h]) => html`<a href="#${h}">${icon(k)}<span>${t('n_' + k)}</span></a>`)}`);
  put($('#links'), html`${[...nav.slice(1, 2), ['places', 'places'], ...nav.slice(2)].map(([k, h]) => html`<a href="#${h}">${t('n_' + k)}</a>`)}`);
  const d = $('.days'), b = d.querySelector('[aria-selected=true]'); d.scrollLeft = b.offsetLeft - d.clientWidth / 2 + 31;
  const n = Math.ceil((Date.parse(G.event.from) - Date.parse(today())) / 864e5); $('#count').textContent = n > 0 ? t('days_left', { n }) : today() <= G.event.to ? t('on_now') : ''; soundLabel();
}
$('#guide').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; day = b.dataset.day; const x = $('.days').scrollLeft; put($('#events'), eventsView()); $('.days').scrollLeft = x; $(`[data-day="${day}"]`).focus({ preventScroll: true }); });
$('#guide').addEventListener('input', e => { if (e.target.id === 'findtrain') { const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('[data-find]').forEach(l => l.hidden = !l.dataset.find.includes(q)); } });

// ---- kirtan: starts with the visitor's own tap, stops when the page is hidden, and remembers a mute
const K = $('#kirtan'); let fade;
function level(to, then) { clearInterval(fade); fade = setInterval(() => { const d = to - K.volume; if (Math.abs(d) < .03) { K.volume = to; clearInterval(fade); then?.(); } else K.volume = Math.max(0, Math.min(1, K.volume + Math.sign(d) * .03)); }, 50); }
function sound(on) { store.set('mute', on ? null : true); if (on) { K.volume = 0; K.play().then(() => level(.6), () => { }).finally(soundLabel); } else level(0, () => { K.pause(); soundLabel(); }); $('#sound').setAttribute('aria-pressed', on); }
function soundLabel() { const on = $('#sound').getAttribute('aria-pressed') === 'true'; $('#sound').setAttribute('aria-label', t(on ? 'sound_off' : 'sound_on')); $('#sound').title = t(on ? 'sound_off' : 'sound_on'); }
$('#sound').onclick = () => sound($('#sound').getAttribute('aria-pressed') !== 'true');
document.addEventListener('visibilitychange', () => { if ($('#sound').getAttribute('aria-pressed') !== 'true') return; if (document.hidden) K.pause(); else K.play().catch(() => { }); });

// ---- opening gate and the 3D Takht
let scene = null; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, skip = !!DEMO || location.hash.length > 1 || new URLSearchParams(location.search).has('stop') || sessionStorage.getItem('pp_in');
function enter() { document.body.classList.add('in'); $('#gate').inert = true; setTimeout(() => $('#gate').remove(), 1600); scene?.enter(); try { sessionStorage.setItem('pp_in', 1); } catch { } }
document.querySelectorAll('[data-enter]').forEach(b => b.onclick = () => { document.querySelector(`[data-lang="${b.dataset.enter}"]`).click(); if (!store.get('mute')) sound(true); enter(); });
if (skip) enter();
if (!DEMO) import(new URL('takht.js?v=07362c21', document.baseURI)).then(m => { scene = m.start($('#scene'), 'media/', { still: calm }); if (!scene) throw 0; document.body.classList.add('lit'); if (document.body.classList.contains('in')) scene.enter(); onScroll(); }).catch(() => document.body.classList.add('flat'));
const onScroll = () => { const h = $('.hero').offsetHeight, y = scrollY; scene?.scroll(y / Math.max(1, h - innerHeight * .35)); document.body.classList.toggle('down', y > innerHeight * .5); };
addEventListener('scroll', onScroll, { passive: true });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('#dock a,#links a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + (e.target.id === 'ride' ? 'top' : e.target.id))); }), { rootMargin: '-45% 0px -50% 0px' });
document.addEventListener('lang', () => { draw(); drawInfoAgain(); }); const drawInfoAgain = () => { if (typeof drawInfo === 'function') { $('#routes')._h = null; drawInfo(); } document.querySelectorAll('#ride,#events,#help,#travel,#stay,#places').forEach(s => spy.observe(s)); };
draw(); addEventListener('load', drawInfoAgain);

'use strict';
// One live map per page. Leaflet loads only when a map is first shown; if it cannot load, the page works without the map.
const live = {
  el: null, map: null, loading: null, marks: {}, key: '', onclick: null,
  load() {
    return this.loading ||= window.L ? Promise.resolve() : new Promise((ok, no) => {
      const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'vendor/leaflet.css'; document.head.append(c);
      const s = document.createElement('script'); s.src = 'vendor/leaflet.js'; s.onload = ok; s.onerror = () => { this.loading = null; no(); }; document.head.append(s);
    });
  },
  // points: [{ id, lat, lng, kind, text, radius }]. The view is fitted again only when `key` changes, so it never fights the user's finger.
  async show(el, key, points) {
    this.want = [key, points]; points = points.filter(p => p.lat != null && p.lng != null); if (!points.length) return this.hide(el);
    try { await this.load(); } catch { return; }
    if (this.want[0] !== key || !this.want[1].length) return;
    el.hidden = false;
    if (!this.map) {
      this.map = L.map(el, { zoomControl: true, attributionControl: true }).setView([points[0].lat, points[0].lng], 15);
      this.map.attributionControl.setPrefix(''); L.tileLayer(CONFIG.tiles, { maxZoom: 19, attribution: CONFIG.tilesCredit }).addTo(this.map);
      this.map.on('click', e => this.onclick?.(e.latlng));
    }
    const seen = new Set();
    for (const p of points) {
      seen.add(p.id); let m = this.marks[p.id]; const at = [p.lat, p.lng], look = p.kind + '|' + p.text + '|' + (p.radius || '');
      if (m && m.look !== look) { this.drop(p.id); m = null; }
      if (!m) {
        m = this.marks[p.id] = { look, pin: L.marker(at, { keyboard: false, zIndexOffset: p.kind === 'auto' ? 1000 : 0, icon: L.divIcon({ className: 'pin ' + p.kind, iconSize: null, html: String(html`<i>${p.kind === 'auto' ? new Safe(AUTO) : ''}</i>${p.text ? html`<b>${p.text}</b>` : ''}`) }) }).addTo(this.map) };
        if (p.radius) m.ring = L.circle(at, { radius: p.radius, color: '#14743c', weight: 2, fillOpacity: .12, interactive: false }).addTo(this.map);
      } else if (!m.pin.getLatLng().equals(at)) { const e = m.pin.getElement(); e.classList.add('glide'); clearTimeout(m.stop); m.stop = setTimeout(() => e.classList.remove('glide'), 1300); m.pin.setLatLng(at); m.ring?.setLatLng(at); }
    }
    for (const id of Object.keys(this.marks)) if (!seen.has(id)) this.drop(id);
    const auto = points.find(p => p.kind === 'auto'), lost = auto && key === this.key && !this.map.getBounds().contains([auto.lat, auto.lng]);
    if (key !== this.key || lost) { this.key = key; this.map.invalidateSize(); this.map.fitBounds(L.latLngBounds(points.map(p => [p.lat, p.lng])).pad(.2), { maxZoom: 16, animate: false }); }
  },
  drop(id) { this.marks[id].pin.remove(); this.marks[id].ring?.remove(); delete this.marks[id]; },
  hide(el) { this.want = ['', []]; this.key = ''; el.hidden = true; },
};
const AUTO = '<svg viewBox="0 0 48 40" width="42" height="35" aria-hidden="true"><path d="M7 5h26q4 0 6 4l5 12v9H4V9q0-4 3-4Z" fill="#c71e00" stroke="#fff" stroke-width="2"/><path d="M9 10h12v9H9ZM25 10h8l4 9H25Z" fill="#fff6e8"/><circle cx="13" cy="32" r="5.5" fill="#2a1414" stroke="#fff" stroke-width="2"/><circle cx="35" cy="32" r="5.5" fill="#2a1414" stroke="#fff" stroke-width="2"/></svg>';

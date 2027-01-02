// The only file to edit when the service moves to its real server.
window.CONFIG = {
  apiUrl: 'https://lsbnybjliwjixchxlgxv.supabase.co',            // e.g. https://xxxx.supabase.co  (empty = same address as these pages)
  apiKey: 'sb_publishable_vheXeGeBHp5dHSSzqfZHLg_ZniIwDfR',            // the publishable key; never a secret or service key
  // The official address, once it works, e.g. 'https://prakashparv.com'. Then links to the old address open there. Empty = nobody is moved.
  home: '', old: 'prakash-parv.vercel.app',
  // Reads the position from a short Google Maps link (api/place.mjs on Vercel). Empty = only full links and numbers can be pasted.
  resolver: 'https://prakash-parv.vercel.app/api/place',
  // Patna's map is our own (map/). This outside server is used only for places beyond it.
  tiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', tilesCredit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, Overture',
  owner: { hi: 'जिला प्रशासन, पटना', pa: 'ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ, ਪਟਨਾ', en: 'District Administration, Patna' },
  // Shown in the main banner, in this order. Official portraits, used as published; both sites allow free reuse with the source named.
  // Check names and offices before launch. An empty list hides this part.
  leaders: [],
};

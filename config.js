// The only file to edit when the service moves to its real server.
window.CONFIG = {
  apiUrl: 'https://lsbnybjliwjixchxlgxv.supabase.co',            // e.g. https://xxxx.supabase.co  (empty = same address as these pages)
  apiKey: 'sb_publishable_vheXeGeBHp5dHSSzqfZHLg_ZniIwDfR',            // the publishable key; never a secret or service key
  // Map pictures. OpenStreetMap's free server suits a trial; it gives no guarantee for a crowd, so change this before the event.
  tiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', tilesCredit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  owner: { hi: 'जिला प्रशासन, पटना', pa: 'ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ, ਪਟਨਾ', en: 'District Administration, Patna' },
  // Shown in the main banner, in this order. Official portraits, used as published; both sites allow free reuse with the source named.
  // Check names and offices before launch. An empty list hides this part.
  leaders: [
    { img: 'https://www.pmindia.gov.in/wp-content/uploads/2025/12/01.jpg', page: 'https://www.pmindia.gov.in/en/image-gallery/', source: "Prime Minister's Office",
      hi: ['श्री नरेंद्र मोदी', 'माननीय प्रधानमंत्री'], pa: ['ਸ਼੍ਰੀ ਨਰਿੰਦਰ ਮੋਦੀ', 'ਮਾਣਯੋਗ ਪ੍ਰਧਾਨ ਮੰਤਰੀ'], en: ['Shri Narendra Modi', "Hon'ble Prime Minister"] },
    { img: 'https://betastate.bihar.gov.in/file_2/FileUpload/2026/Apr/16-Apr-2026/Slider/134207909393459714.jpeg', page: 'https://betastate.bihar.gov.in/iprdwebsite/default.aspx', source: 'IPRD, Government of Bihar',
      hi: ['श्री सम्राट चौधरी', 'माननीय मुख्यमंत्री, बिहार'], pa: ['ਸ਼੍ਰੀ ਸਮਰਾਟ ਚੌਧਰੀ', 'ਮਾਣਯੋਗ ਮੁੱਖ ਮੰਤਰੀ, ਬਿਹਾਰ'], en: ['Shri Samrat Choudhary', "Hon'ble Chief Minister, Bihar"] },
  ],
  // From press reports up to 24 Dec 2026. The administration should confirm before launch.
  programme: [
    { d: '9–16', hi: 'मुख्य समारोह, तख्त श्री हरिमंदिर जी', pa: 'ਮੁੱਖ ਸਮਾਗਮ, ਤਖ਼ਤ ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਜੀ', en: 'Main celebrations, Takht Sri Harmandir Ji' },
    { d: '9–10', hi: 'अंतरराष्ट्रीय सिख सम्मेलन, ज्ञान भवन', pa: 'ਅੰਤਰਰਾਸ਼ਟਰੀ ਸਿੱਖ ਸੰਮੇਲਨ, ਗਿਆਨ ਭਵਨ', en: 'International Sikh conference, Gyan Bhawan' },
    { d: '10', hi: 'सभ्याचार कार्यक्रम, गांधी मैदान', pa: 'ਸੱਭਿਆਚਾਰਕ ਪ੍ਰੋਗਰਾਮ, ਗਾਂਧੀ ਮੈਦਾਨ', en: 'Sabhyachar cultural programme, Gandhi Maidan' },
    { d: '15', hi: 'ड्रोन शो, कंगन घाट', pa: 'ਡਰੋਨ ਸ਼ੋਅ, ਕੰਗਣ ਘਾਟ', en: 'Drone show, Kangan Ghat' },
    { d: '16', hi: 'आतिशबाजी, तड़के', pa: 'ਆਤਿਸ਼ਬਾਜ਼ੀ, ਤੜਕੇ', en: 'Fireworks, early hours' },
  ],
};

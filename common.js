"use strict";
const T = {
  demo_again: ["डेमो फिर से शुरू करें", "ਡੈਮੋ ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ", "Start the demo again"],
  pair_here: ["इसी फोन पर नए टैब में खोलें", "ਇਸੇ ਫ਼ੋਨ ਤੇ ਨਵੇਂ ਟੈਬ ਵਿੱਚ ਖੋਲ੍ਹੋ", "Or open it here in a new tab"],
  pair_how_t: ["दूसरे फोन के कैमरे से यह कोड स्कैन करें। वह नियंत्रण कक्ष बन जाएगा।", "ਦੂਜੇ ਫ਼ੋਨ ਦੇ ਕੈਮਰੇ ਨਾਲ ਇਹ ਕੋਡ ਸਕੈਨ ਕਰੋ। ਉਹ ਕੰਟਰੋਲ ਰੂਮ ਬਣ ਜਾਵੇਗਾ।", "Scan this with the second phone’s camera. That phone becomes the control room."],
  pair_wait_t: ["नियंत्रण कक्ष के जुड़ने का इंतजार", "ਕੰਟਰੋਲ ਰੂਮ ਦੇ ਜੁੜਨ ਦੀ ਉਡੀਕ", "Waiting for the control room to connect"],
  demo_linked_t: ["नियंत्रण कक्ष जुड़ गया। अब अनुरोध भेजें।", "ਕੰਟਰੋਲ ਰੂਮ ਜੁੜ ਗਿਆ। ਹੁਣ ਬੇਨਤੀ ਭੇਜੋ।", "The control room is connected. Now send a request."],
  demo_strip: ["डेमो {n}। असली बुकिंग नहीं।", "ਡੈਮੋ {n}। ਅਸਲ ਬੁਕਿੰਗ ਨਹੀਂ।", "Demo {n}. Not a real booking."],
  demo_linked: ["चालक का फोन जुड़ गया और ड्यूटी पर है।", "ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਜੁੜ ਗਿਆ ਅਤੇ ਡਿਊਟੀ ਤੇ ਹੈ।", "Driver’s phone connected and on duty."],
  stand_at: ["डेमो: यह फोन यहां है", "ਡੈਮੋ: ਇਹ ਫ਼ੋਨ ਇੱਥੇ ਹੈ", "Demo: this phone stands at"],
  add_phone: ["एक और चालक या यात्री जोड़ें", "ਇੱਕ ਹੋਰ ਚਾਲਕ ਜਾਂ ਯਾਤਰੀ ਜੋੜੋ", "Add another driver or passenger"],
  add_close: ["बंद करें", "ਬੰਦ ਕਰੋ", "Close"],
  drivers_on: ["ड्यूटी पर चालक: {n}", "ਡਿਊਟੀ ਤੇ ਚਾਲਕ: {n}", "Drivers on duty: {n}"],
  add_how: ["कोड स्कैन करने वाला हर नया फोन एक और चालक बनता है, कुल 5 तक। दूसरा यात्री जोड़ने के लिए यह पता खोलें, कोड लिखें और “यात्री” दबाएं।", "ਕੋਡ ਸਕੈਨ ਕਰਨ ਵਾਲਾ ਹਰ ਨਵਾਂ ਫ਼ੋਨ ਇੱਕ ਹੋਰ ਚਾਲਕ ਬਣਦਾ ਹੈ, ਕੁੱਲ 5 ਤੱਕ। ਦੂਜਾ ਯਾਤਰੀ ਜੋੜਨ ਲਈ ਇਹ ਪਤਾ ਖੋਲ੍ਹੋ, ਕੋਡ ਲਿਖੋ ਅਤੇ “ਯਾਤਰੀ” ਦਬਾਓ।", "Every new phone that scans this becomes one more driver, up to 5. For a second passenger, open this address, type the code and press “As a passenger”."],
  sim_dist: ["डेमो ई-रिक्शा {n}, पिकअप से {m} मीटर दूर। सबसे पास वाले खाली चालक का फोन पहले बजता है।", "ਡੈਮੋ ਈ-ਰਿਕਸ਼ਾ {n}, ਪਿਕਅੱਪ ਤੋਂ {m} ਮੀਟਰ ਦੂਰ। ਸਭ ਤੋਂ ਨੇੜੇ ਵਾਲੇ ਖਾਲੀ ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਪਹਿਲਾਂ ਵੱਜਦਾ ਹੈ।", "Demo e-rickshaw {n}, {m} m from the pickup point. The nearest free driver’s phone rings first."],
  sim_on: ["गाड़ी अपने आप चलती दिखेगी (डेमो)", "ਗੱਡੀ ਆਪਣੇ ਆਪ ਚੱਲਦੀ ਦਿਖੇਗੀ (ਡੈਮੋ)", "The drive is simulated for this demo"],
  sim_off: ["इस फोन की असली लोकेशन चल रही है", "ਇਸ ਫ਼ੋਨ ਦੀ ਅਸਲ ਲੋਕੇਸ਼ਨ ਚੱਲ ਰਹੀ ਹੈ", "Using this phone's real location"],
  sim_real: ["असली GPS लगाएं", "ਅਸਲ GPS ਲਗਾਓ", "Use real GPS"],
  sim_fake: ["डेमो ड्राइव लगाएं", "ਡੈਮੋ ਡਰਾਈਵ ਲਗਾਓ", "Simulate the drive"],
  title: ["प्रकाश पर्व निःशुल्क सवारी", "ਪ੍ਰਕਾਸ਼ ਪੁਰਬ ਮੁਫ਼ਤ ਸਵਾਰੀ", "Prakash Parv free rides"],
  welcome: ["बिहार है तैयार, जी आयां नूं", "ਬਿਹਾਰ ਹੈ ਤਿਆਰ, ਜੀ ਆਇਆਂ ਨੂੰ", "Bihar hai taiyar, ji aayan nu"],
  event: ["श्री गुरु गोबिंद सिंह जी महाराज का 360वां प्रकाश पर्व, पटना साहिब, जनवरी 2027", "ਸ੍ਰੀ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਮਹਾਰਾਜ ਦਾ 360ਵਾਂ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ, ਪਟਨਾ ਸਾਹਿਬ, ਜਨਵਰੀ 2027", "360th Prakash Parv of Sri Guru Gobind Singh Ji Maharaj, Patna Sahib, January 2027"],
  trial: ["परीक्षण संस्करण। असली सवारी अभी उपलब्ध नहीं है।", "ਪਰਖ ਸੰਸਕਰਣ। ਅਸਲ ਸਵਾਰੀ ਹਾਲੇ ਉਪਲਬਧ ਨਹੀਂ।", "Trial version. Real rides are not running yet."],
  paused_strip: ["बुकिंग अभी रुकी हुई है।", "ਬੁਕਿੰਗ ਹਾਲੇ ਰੁਕੀ ਹੋਈ ਹੈ।", "Booking is paused right now."],
  book_head: ["ई-रिक्शा बुलाएं", "ਈ-ਰਿਕਸ਼ਾ ਬੁਲਾਓ", "Book an e-rickshaw"],
  free: ["किराया नहीं लगेगा", "ਕੋਈ ਕਿਰਾਇਆ ਨਹੀਂ", "No fare to pay"],
  from: ["कहां से", "ਕਿੱਥੋਂ", "From"],
  to: ["कहां तक", "ਕਿੱਥੇ ਤੱਕ", "To"],
  choose: ["स्थान चुनें", "ਥਾਂ ਚੁਣੋ", "Choose a stop"],
  people: ["कितने लोग", "ਕਿੰਨੇ ਲੋਕ", "How many people"],
  more_people: ["{n} से अधिक लोग हों तो दूसरी सवारी भी बुक करें।", "{n} ਤੋਂ ਵੱਧ ਲੋਕ ਹੋਣ ਤਾਂ ਦੂਜੀ ਸਵਾਰੀ ਵੀ ਬੁੱਕ ਕਰੋ।", "For more than {n} people, book a second ride."],
  assist: ["बुजुर्ग या दिव्यांग यात्री साथ हैं", "ਬਜ਼ੁਰਗ ਜਾਂ ਦਿਵਿਆਂਗ ਯਾਤਰੀ ਨਾਲ ਹਨ", "An elderly or disabled person is travelling"],
  name: ["आपका नाम", "ਤੁਹਾਡਾ ਨਾਮ", "Your name"],
  phone: ["मोबाइल नंबर", "ਮੋਬਾਈਲ ਨੰਬਰ", "Mobile number"],
  privacy: ["नाम और नंबर केवल आपके चालक और नियंत्रण कक्ष को दिखेगा। आपकी लोकेशन सहेजी नहीं जाती, केवल पिकअप स्थान से दूरी सहेजी जाती है।", "ਨਾਮ ਅਤੇ ਨੰਬਰ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਚਾਲਕ ਅਤੇ ਕੰਟਰੋਲ ਰੂਮ ਨੂੰ ਦਿਖੇਗਾ। ਤੁਹਾਡੀ ਲੋਕੇਸ਼ਨ ਸੰਭਾਲੀ ਨਹੀਂ ਜਾਂਦੀ, ਸਿਰਫ਼ ਪਿਕਅੱਪ ਥਾਂ ਤੋਂ ਦੂਰੀ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ।", "Only your driver and the control room see your name and number. Your location is not stored, only how far you were from the pickup point."],
  book_btn: ["सवारी बुक करें", "ਸਵਾਰੀ ਬੁੱਕ ਕਰੋ", "Book ride"],
  another: ["एक और सवारी बुक करें", "ਇੱਕ ਹੋਰ ਸਵਾਰੀ ਬੁੱਕ ਕਰੋ", "Book another ride"],
  drivers_now: ["इस मार्ग पर अभी {n} चालक ड्यूटी पर हैं", "ਇਸ ਰੂਟ ਤੇ ਹੁਣ {n} ਚਾਲਕ ਡਿਊਟੀ ਤੇ ਹਨ", "Drivers on duty on this route now: {n}"],
  no_drivers: ["इस मार्ग पर अभी कोई चालक ड्यूटी पर नहीं है। बुक करने पर आप कतार में रहेंगे।", "ਇਸ ਰੂਟ ਤੇ ਹੁਣ ਕੋਈ ਚਾਲਕ ਡਿਊਟੀ ਤੇ ਨਹੀਂ। ਬੁੱਕ ਕਰਨ ਤੇ ਤੁਸੀਂ ਕਤਾਰ ਵਿੱਚ ਰਹੋਗੇ।", "No driver is on duty on this route now. You will wait in the queue if you book."],
  draft: ["प्रस्तावित मार्ग, प्रशासन की पुष्टि बाकी", "ਪ੍ਰਸਤਾਵਿਤ ਰੂਟ, ਪ੍ਰਸ਼ਾਸਨ ਦੀ ਪੁਸ਼ਟੀ ਬਾਕੀ", "Proposed route, not yet confirmed by the administration"],
  closed: ["बंद", "ਬੰਦ", "Closed"],
  routes_head: ["निःशुल्क मार्ग", "ਮੁਫ਼ਤ ਰੂਟ", "Free routes"],
  notices: ["सूचनाएं", "ਸੂਚਨਾਵਾਂ", "Notices"],
  programme: ["कार्यक्रम, जनवरी 2027", "ਪ੍ਰੋਗਰਾਮ, ਜਨਵਰੀ 2027", "Programme, January 2027"],
  programme_note: ["समाचार रिपोर्टों पर आधारित। समय बदल सकता है।", "ਖ਼ਬਰਾਂ ਤੇ ਆਧਾਰਿਤ। ਸਮਾਂ ਬਦਲ ਸਕਦਾ ਹੈ।", "Based on press reports. Timings can change."],
  help: ["मदद", "ਮਦਦ", "Help"],
  emergency: ["आपातकाल", "ਐਮਰਜੈਂਸੀ", "Emergency"],
  control: ["नियंत्रण कक्ष", "ਕੰਟਰੋਲ ਰੂਮ", "Control room"],
  no_helpline: ["नंबर जल्द जोड़ा जाएगा", "ਨੰਬਰ ਜਲਦੀ ਜੋੜਿਆ ਜਾਵੇਗਾ", "Number to be added"],
  s_waiting: ["चालक खोजा जा रहा है", "ਚਾਲਕ ਲੱਭਿਆ ਜਾ ਰਿਹਾ ਹੈ", "Finding a driver"],
  s_offered: ["चालक से पूछा जा रहा है", "ਚਾਲਕ ਨੂੰ ਪੁੱਛਿਆ ਜਾ ਰਿਹਾ ਹੈ", "Asking a driver"],
  s_accepted: ["चालक आ रहा है", "ਚਾਲਕ ਆ ਰਿਹਾ ਹੈ", "Your driver is coming"],
  s_arrived: ["चालक पहुंच गया है", "ਚਾਲਕ ਪਹੁੰਚ ਗਿਆ ਹੈ", "Your driver has reached"],
  s_onboard: ["आप सवारी में हैं", "ਤੁਸੀਂ ਸਵਾਰੀ ਵਿੱਚ ਹੋ", "You are on the ride"],
  s_completed: ["सवारी पूरी हुई। धन्यवाद।", "ਸਵਾਰੀ ਪੂਰੀ ਹੋਈ। ਧੰਨਵਾਦ।", "Ride complete. Thank you."],
  s_cancelled: ["बुकिंग रद्द हुई", "ਬੁਕਿੰਗ ਰੱਦ ਹੋਈ", "Booking cancelled"],
  s_absent: ["चालक ने प्रतीक्षा की, पर आप नहीं मिले", "ਚਾਲਕ ਨੇ ਉਡੀਕ ਕੀਤੀ, ਪਰ ਤੁਸੀਂ ਨਹੀਂ ਮਿਲੇ", "The driver waited but did not find you"],
  r_route_closed: ["यह मार्ग अभी बंद कर दिया गया है।", "ਇਹ ਰੂਟ ਹੁਣੇ ਬੰਦ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ।", "This route has just been closed."],
  r_control: ["नियंत्रण कक्ष ने रद्द की।", "ਕੰਟਰੋਲ ਰੂਮ ਨੇ ਰੱਦ ਕੀਤੀ।", "The control room cancelled it."],
  ahead: ["आपसे आगे {n} बुकिंग", "ਤੁਹਾਡੇ ਤੋਂ ਅੱਗੇ {n} ਬੁਕਿੰਗ", "{n} bookings ahead of you"],
  next: ["अगली बारी आपकी है", "ਅਗਲੀ ਵਾਰੀ ਤੁਹਾਡੀ ਹੈ", "You are next"],
  code: ["बैठते समय चालक को यह OTP बताएं", "ਬੈਠਣ ਵੇਲੇ ਚਾਲਕ ਨੂੰ ਇਹ OTP ਦੱਸੋ", "Give this OTP to the driver when you board"],
  end_trip: ["सवारी समाप्त करें", "ਸਵਾਰੀ ਖ਼ਤਮ ਕਰੋ", "End trip"],
  end_sure: ["उतर गए? फिर दबाएं", "ਉਤਰ ਗਏ? ਫਿਰ ਦਬਾਓ", "Got down? Tap again to end"],
  closed_by_p: ["यात्री ने सवारी पूरी की।", "ਯਾਤਰੀ ਨੇ ਸਵਾਰੀ ਪੂਰੀ ਕੀਤੀ।", "The passenger has ended the trip."],
  check_vehicle: ["वाहन नंबर मिला लें", "ਵਾਹਨ ਨੰਬਰ ਮਿਲਾ ਲਵੋ", "Check the vehicle number"],
  call_driver: ["चालक को फोन करें", "ਚਾਲਕ ਨੂੰ ਫ਼ੋਨ ਕਰੋ", "Call driver"],
  see_map: ["चालक को नक्शे पर देखें", "ਚਾਲਕ ਨੂੰ ਨਕਸ਼ੇ ਤੇ ਵੇਖੋ", "See driver on map"],
  late: ["चालक को देर हो रही है। चाहें तो दूसरा चालक मांगें।", "ਚਾਲਕ ਨੂੰ ਦੇਰ ਹੋ ਰਹੀ ਹੈ। ਚਾਹੋ ਤਾਂ ਦੂਜਾ ਚਾਲਕ ਮੰਗੋ।", "The driver is running late. You can ask for another one."],
  rematch: ["दूसरा चालक मांगें", "ਦੂਜਾ ਚਾਲਕ ਮੰਗੋ", "Get another driver"],
  cancel: ["बुकिंग रद्द करें", "ਬੁਕਿੰਗ ਰੱਦ ਕਰੋ", "Cancel booking"],
  sure: ["पक्का रद्द करें?", "ਪੱਕਾ ਰੱਦ ਕਰੀਏ?", "Tap again to cancel"],
  close: ["हटाएं", "ਹਟਾਓ", "Remove"],
  st1: ["चालक तय", "ਚਾਲਕ ਤੈਅ", "Driver confirmed"],
  st2: ["पहुंच गया", "ਪਹੁੰਚ ਗਿਆ", "Reached you"],
  st3: ["सवारी में", "ਸਵਾਰੀ ਵਿੱਚ", "On the way"],
  st4: ["पूरी", "ਪੂਰੀ", "Done"],
  person: ["1 व्यक्ति", "1 ਵਿਅਕਤੀ", "1 person"],
  persons: ["{n} लोग", "{n} ਲੋਕ", "{n} people"],
  offline: ["नेटवर्क नहीं है, दोबारा कोशिश हो रही है", "ਨੈੱਟਵਰਕ ਨਹੀਂ, ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਹੋ ਰਹੀ ਹੈ", "No network, trying again"],
  // location
  m: ["मी", "ਮੀ", "m"],
  km: ["किमी", "ਕਿਮੀ", "km"],
  loc_why: ["ई-रिक्शा पिकअप स्थान से मिलता है। देखें कि सबसे पास कौन सा है।", "ਈ-ਰਿਕਸ਼ਾ ਪਿਕਅੱਪ ਥਾਂ ਤੋਂ ਮਿਲਦਾ ਹੈ। ਵੇਖੋ ਕਿ ਸਭ ਤੋਂ ਨੇੜੇ ਕਿਹੜੀ ਹੈ।", "E-rickshaws leave from pickup points. See which one is nearest to you."],
  loc_btn: ["मेरा पिकअप स्थान खोजें", "ਮੇਰੀ ਪਿਕਅੱਪ ਥਾਂ ਲੱਭੋ", "Find my pickup point"],
  loc_wait: ["आपकी लोकेशन देखी जा रही है…", "ਤੁਹਾਡੀ ਲੋਕੇਸ਼ਨ ਵੇਖੀ ਜਾ ਰਹੀ ਹੈ…", "Finding your location…"],
  loc_denied: ["लोकेशन बंद है। फोन और ब्राउज़र की सेटिंग में इस साइट के लिए लोकेशन की अनुमति दें, फिर दोबारा दबाएं।", "ਲੋਕੇਸ਼ਨ ਬੰਦ ਹੈ। ਫ਼ੋਨ ਅਤੇ ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਸੈਟਿੰਗ ਵਿੱਚ ਇਸ ਸਾਈਟ ਲਈ ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ, ਫਿਰ ਦੁਬਾਰਾ ਦਬਾਓ।", "Location is off. Allow location for this site in your phone and browser settings, then try again."],
  photos: ["फोटो", "ਫੋਟੋ", "Photos"],
  loc_failed: ["लोकेशन नहीं मिली। खुली जगह पर जाकर दोबारा दबाएं।", "ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਮਿਲੀ। ਖੁੱਲ੍ਹੀ ਥਾਂ ਤੇ ਜਾ ਕੇ ਦੁਬਾਰਾ ਦਬਾਓ।", "We could not find your location. Step into the open and try again."],
  loc_weak: ["लोकेशन सटीक नहीं है। फोन में “सटीक लोकेशन” चालू करें या खुली जगह पर जाएं।", "ਲੋਕੇਸ਼ਨ ਸਹੀ ਨਹੀਂ ਹੈ। ਫ਼ੋਨ ਵਿੱਚ “ਸਟੀਕ ਲੋਕੇਸ਼ਨ” ਚਾਲੂ ਕਰੋ ਜਾਂ ਖੁੱਲ੍ਹੀ ਥਾਂ ਤੇ ਜਾਓ।", "Your location is not exact enough. Turn on “Precise location” on your phone or step into the open."],
  no_points: ["पिकअप स्थान अभी तय हो रहे हैं। बुकिंग जल्द शुरू होगी।", "ਪਿਕਅੱਪ ਥਾਵਾਂ ਹਾਲੇ ਤੈਅ ਹੋ ਰਹੀਆਂ ਹਨ। ਬੁਕਿੰਗ ਜਲਦੀ ਸ਼ੁਰੂ ਹੋਵੇਗੀ।", "Pickup points are still being set. Booking opens soon."],
  at_point: ["आप यहां हैं", "ਤੁਸੀਂ ਇੱਥੇ ਹੋ", "You are at"],
  go_first: ["पहले {p} पहुंचें", "ਪਹਿਲਾਂ {p} ਪਹੁੰਚੋ", "First reach {p}"],
  go_why: ["यह {d} दूर है। वहां पहुंचते ही बुकिंग खुल जाएगी और ई-रिक्शा वहीं आएगा।", "ਇਹ {d} ਦੂਰ ਹੈ। ਉੱਥੇ ਪਹੁੰਚਦੇ ਹੀ ਬੁਕਿੰਗ ਖੁੱਲ੍ਹ ਜਾਵੇਗੀ ਅਤੇ ਈ-ਰਿਕਸ਼ਾ ਉੱਥੇ ਹੀ ਆਵੇਗਾ।", "It is {d} away. Booking opens when you get there, and the e-rickshaw will come to you there."],
  points: ["पिकअप स्थान", "ਪਿਕਅੱਪ ਥਾਵਾਂ", "Pickup points"],
  way: ["रास्ता देखें", "ਰਸਤਾ ਵੇਖੋ", "Directions"],
  others: ["दूसरे पिकअप स्थान", "ਹੋਰ ਪਿਕਅੱਪ ਥਾਵਾਂ", "Other pickup points"],
  you: ["आप", "ਤੁਸੀਂ", "You"],
  auto_far: ["ई-रिक्शा {d} दूर है, लगभग {n} मिनट", "ਈ-ਰਿਕਸ਼ਾ {d} ਦੂਰ ਹੈ, ਲਗਭਗ {n} ਮਿੰਟ", "The e-rickshaw is {d} away, about {n} min"],
  drop_far: ["पहुंचने में {d} बाकी, लगभग {n} मिनट", "ਪਹੁੰਚਣ ਵਿੱਚ {d} ਬਾਕੀ, ਲਗਭਗ {n} ਮਿੰਟ", "{d} to go, about {n} min"],
  seen_now: ["लाइव लोकेशन", "ਲਾਈਵ ਲੋਕੇਸ਼ਨ", "Live location"],
  seen_ago: ["{n} मिनट पुरानी लोकेशन। चालक का फोन अभी लोकेशन नहीं भेज रहा।", "{n} ਮਿੰਟ ਪੁਰਾਣੀ ਲੋਕੇਸ਼ਨ। ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਹੁਣ ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਭੇਜ ਰਿਹਾ।", "Location from {n} min ago. The driver’s phone is not sending it now."],
  seen_none: ["चालक की लोकेशन अभी नहीं मिल रही।", "ਚਾਲਕ ਦੀ ਲੋਕੇਸ਼ਨ ਹੁਣ ਨਹੀਂ ਮਿਲ ਰਹੀ।", "The driver’s location is not available now."],
  stay_near: ["पिकअप स्थान पर ही रहें।", "ਪਿਕਅੱਪ ਥਾਂ ਤੇ ਹੀ ਰਹੋ।", "Please stay at the pickup point."],
  driver_link: ["चालक लॉगिन", "ਚਾਲਕ ਲੌਗਇਨ", "Driver login"],
  control_link: ["नियंत्रण कक्ष लॉगिन", "ਕੰਟਰੋਲ ਰੂਮ ਲੌਗਇਨ", "Control room login"],
  // driver
  d_title: ["चालक", "ਚਾਲਕ", "Driver"],
  vehicle: ["वाहन नंबर", "ਵਾਹਨ ਨੰਬਰ", "Vehicle number"],
  pin: ["पिन", "ਪਿੰਨ", "PIN"],
  login: ["लॉगिन", "ਲੌਗਇਨ", "Log in"],
  logout: ["लॉगआउट", "ਲੌਗਆਉਟ", "Log out"],
  on_duty: ["ड्यूटी शुरू करें", "ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰੋ", "Start duty"],
  off_duty: ["ड्यूटी बंद करें", "ਡਿਊਟੀ ਬੰਦ ਕਰੋ", "End duty"],
  is_on: ["आप ड्यूटी पर हैं", "ਤੁਸੀਂ ਡਿਊਟੀ ਤੇ ਹੋ", "You are on duty"],
  is_off: ["आप ड्यूटी पर नहीं हैं", "ਤੁਸੀਂ ਡਿਊਟੀ ਤੇ ਨਹੀਂ ਹੋ", "You are off duty"],
  wait_ride: ["सवारी आते ही फोन बजेगा। यह पेज खुला रखें।", "ਸਵਾਰੀ ਆਉਂਦੇ ਹੀ ਫ਼ੋਨ ਵੱਜੇਗਾ। ਇਹ ਪੇਜ ਖੁੱਲ੍ਹਾ ਰੱਖੋ।", "The phone rings when a ride comes. Keep this page open."],
  missed: ["तीन सवारी का जवाब नहीं मिला, इसलिए ड्यूटी बंद हो गई।", "ਤਿੰਨ ਸਵਾਰੀਆਂ ਦਾ ਜਵਾਬ ਨਹੀਂ ਮਿਲਿਆ, ਇਸ ਲਈ ਡਿਊਟੀ ਬੰਦ ਹੋ ਗਈ।", "Three rides were not answered, so your duty ended."],
  done_today: ["आज की सवारी", "ਅੱਜ ਦੀਆਂ ਸਵਾਰੀਆਂ", "Rides today"],
  my_route: ["आपका मार्ग", "ਤੁਹਾਡਾ ਰੂਟ", "Your route"],
  any_route: ["सभी मार्ग", "ਸਾਰੇ ਰੂਟ", "All routes"],
  new_ride: ["नई सवारी", "ਨਵੀਂ ਸਵਾਰੀ", "New ride"],
  accept: ["हां, मैं आ रहा/रही हूं", "ਹਾਂ, ਮੈਂ ਆ ਰਿਹਾ/ਰਹੀ ਹਾਂ", "Yes, I am coming"],
  decline: ["नहीं", "ਨਹੀਂ", "No"],
  go_pick: ["यात्री को लेने जाएं", "ਯਾਤਰੀ ਨੂੰ ਲੈਣ ਜਾਓ", "Go to the pilgrim"],
  open_map: ["नक्शा खोलें", "ਨਕਸ਼ਾ ਖੋਲ੍ਹੋ", "Open map"],
  call_pilgrim: ["यात्री को फोन करें", "ਯਾਤਰੀ ਨੂੰ ਫ਼ੋਨ ਕਰੋ", "Call pilgrim"],
  reached: ["मैं पहुंच गया/गई", "ਮੈਂ ਪਹੁੰਚ ਗਿਆ/ਗਈ", "I have reached"],
  ask_code: ["यात्री से 4 अंकों का OTP पूछें", "ਯਾਤਰੀ ਤੋਂ 4 ਅੰਕਾਂ ਦਾ OTP ਪੁੱਛੋ", "Ask the passenger for the 4-digit OTP"],
  start: ["सवारी शुरू करें", "ਸਵਾਰੀ ਸ਼ੁਰੂ ਕਰੋ", "Start ride"],
  absent: ["यात्री नहीं मिला", "ਯਾਤਰੀ ਨਹੀਂ ਮਿਲਿਆ", "Pilgrim not found"],
  absent_in: ["यात्री न मिले तो {n} मिनट प्रतीक्षा करें", "ਯਾਤਰੀ ਨਾ ਮਿਲੇ ਤਾਂ {n} ਮਿੰਟ ਉਡੀਕ ਕਰੋ", "If the pilgrim is not there, wait {n} minutes"],
  problem: ["वाहन खराब या रास्ता बंद", "ਵਾਹਨ ਖ਼ਰਾਬ ਜਾਂ ਰਸਤਾ ਬੰਦ", "Breakdown or road closed"],
  confirm_tap: ["पक्का करने के लिए दोबारा दबाएं", "ਪੱਕਾ ਕਰਨ ਲਈ ਦੁਬਾਰਾ ਦਬਾਓ", "Tap again to confirm"],
  drive_to: ["यहां पहुंचाएं", "ਇੱਥੇ ਪਹੁੰਚਾਓ", "Take them to"],
  finish: ["सवारी पूरी हुई", "ਸਵਾਰੀ ਪੂਰੀ ਹੋਈ", "Ride complete"],
  needs_help: ["बुजुर्ग या दिव्यांग यात्री, बैठने में मदद करें", "ਬਜ਼ੁਰਗ ਜਾਂ ਦਿਵਿਆਂਗ ਯਾਤਰੀ, ਬੈਠਣ ਵਿੱਚ ਮਦਦ ਕਰੋ", "Elderly or disabled pilgrim, please help them board"],
  may_share: ["खाली सीटों पर इसी रास्ते के दूसरे यात्री भी बैठ सकते हैं, आगे के स्टॉप से भी।", "ਖਾਲੀ ਸੀਟਾਂ ਤੇ ਇਸੇ ਰਾਹ ਦੇ ਦੂਜੇ ਯਾਤਰੀ ਵੀ ਬੈਠ ਸਕਦੇ ਹਨ, ਅਗਲੇ ਸਟਾਪਾਂ ਤੋਂ ਵੀ।", "Others on the same route may take the free seats, also at the stops ahead."],
  pick_people: ["कितने लोग हैं, यह चुनें।", "ਕਿੰਨੇ ਲੋਕ ਹਨ, ਇਹ ਚੁਣੋ।", "Choose how many people."],
  halts_before: ["आपसे पहले {n} जगह रुकेगा।", "ਤੁਹਾਡੇ ਤੋਂ ਪਹਿਲਾਂ {n} ਥਾਂ ਰੁਕੇਗਾ।", "Halts before you: {n}."],
  with_others: ["आपके साथ {n} और यात्री जाएंगे।", "ਤੁਹਾਡੇ ਨਾਲ {n} ਹੋਰ ਯਾਤਰੀ ਜਾਣਗੇ।", "You share this e-rickshaw with others ({n})."],
  wait_others: ["बाकी यात्री बैठ रहे हैं, फिर ई-रिक्शा चलेगा।", "ਬਾਕੀ ਯਾਤਰੀ ਬੈਠ ਰਹੇ ਹਨ, ਫਿਰ ਈ-ਰਿਕਸ਼ਾ ਚੱਲੇਗਾ।", "The others are boarding. Then the e-rickshaw will leave."],
  add_on: ["आपके रास्ते में एक और बुकिंग", "ਤੁਹਾਡੇ ਰਾਹ ਵਿੱਚ ਇੱਕ ਹੋਰ ਬੁਕਿੰਗ", "One more booking on your way"],
  add_yes: ["हां, इन्हें भी ले लूंगा/लूंगी", "ਹਾਂ, ਇਨ੍ਹਾਂ ਨੂੰ ਵੀ ਲੈ ਲਵਾਂਗਾ/ਲਵਾਂਗੀ", "Yes, I will take them too"],
  seats_now: ["अभी {n} यात्री, कुल सीटें {m}", "ਹੁਣ {n} ਯਾਤਰੀ, ਕੁੱਲ ਸੀਟਾਂ {m}", "{n} people so far, {m} seats"],
  later: ["इसके बाद", "ਇਸ ਤੋਂ ਬਾਅਦ", "After this"],
  up: ["{n} बैठेंगे", "{n} ਬੈਠਣਗੇ", "{n} will board"],
  down: ["{n} उतरेंगे", "{n} ਉਤਰਨਗੇ", "{n} will get down"],
  got_down: ["ये यहां उतर गए", "ਇਹ ਇੱਥੇ ਉਤਰ ਗਏ", "They have got down here"],
  left_one: ["एक बुकिंग रद्द हो गई। बाकी यात्रियों को लेने जाएं।", "ਇੱਕ ਬੁਕਿੰਗ ਰੱਦ ਹੋ ਗਈ। ਬਾਕੀ ਯਾਤਰੀਆਂ ਨੂੰ ਲੈਣ ਜਾਓ।", "One booking was cancelled. The others are still waiting for you."],
  on_board: ["बैठ गए", "ਬੈਠ ਗਏ", "On board"],
  go_now: ["बाकी को छोड़कर चलें", "ਬਾਕੀਆਂ ਨੂੰ ਛੱਡ ਕੇ ਚੱਲੋ", "Go without the others"],
  go_why: ["जो नहीं आए, उन्हें दूसरा ई-रिक्शा मिलेगा।", "ਜੋ ਨਹੀਂ ਆਏ, ਉਨ੍ਹਾਂ ਨੂੰ ਦੂਜਾ ਈ-ਰਿਕਸ਼ਾ ਮਿਲੇਗਾ।", "Those who did not come will get another e-rickshaw."],
  otp_any: ["किसी भी यात्री का OTP लिखें", "ਕਿਸੇ ਵੀ ਯਾਤਰੀ ਦਾ OTP ਲਿਖੋ", "Type any passenger’s OTP"],
  total: ["कुल {n} यात्री", "ਕੁੱਲ {n} ਯਾਤਰੀ", "{n} people in all"],
  no_fare: ["यात्री से किराया न लें", "ਯਾਤਰੀ ਤੋਂ ਕਿਰਾਇਆ ਨਾ ਲਵੋ", "Do not take any fare"],
  d_share: ["यात्री आपकी लोकेशन लाइव देख रहे हैं। यह पेज खुला और स्क्रीन चालू रखें।", "ਯਾਤਰੀ ਤੁਹਾਡੀ ਲੋਕੇਸ਼ਨ ਲਾਈਵ ਵੇਖ ਰਹੇ ਹਨ। ਇਹ ਪੇਜ ਖੁੱਲ੍ਹਾ ਅਤੇ ਸਕ੍ਰੀਨ ਚਾਲੂ ਰੱਖੋ।", "The pilgrim sees you live. Keep this page open and the screen on."],
  d_nogps: ["लोकेशन नहीं मिल रही, इसलिए नई सवारी नहीं आएगी। फोन की लोकेशन चालू करें।", "ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਮਿਲ ਰਹੀ, ਇਸ ਲਈ ਨਵੀਂ ਸਵਾਰੀ ਨਹੀਂ ਆਵੇਗੀ। ਫ਼ੋਨ ਦੀ ਲੋਕੇਸ਼ਨ ਚਾਲੂ ਕਰੋ।", "No location, so no new rides will come. Turn on phone location."],
  away: ["{d} दूर", "{d} ਦੂਰ", "{d} away"],
  not_drop: ["आप उतरने के स्थान से {d} दूर हैं। फिर भी पूरी करें?", "ਤੁਸੀਂ ਉਤਰਨ ਦੀ ਥਾਂ ਤੋਂ {d} ਦੂਰ ਹੋ। ਫਿਰ ਵੀ ਪੂਰੀ ਕਰੀਏ?", "You are {d} from the drop point. Tap again to finish"],
  // onboarding, complaints and rarer cases
  sahib360: ["360वां प्रकाश पर्व, पटना साहिब", "360ਵਾਂ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ, ਪਟਨਾ ਸਾਹਿਬ", "360th Prakash Parv, Patna Sahib"],
  d_ride: ["सवारी चाहिए? यात्री वाला ऐप खोलें", "ਸਵਾਰੀ ਚਾਹੀਦੀ ਹੈ? ਯਾਤਰੀ ਵਾਲਾ ਐਪ ਖੋਲ੍ਹੋ", "Need a ride? Open the passenger app"],
  log_head: ["चालक लॉगिन", "ਚਾਲਕ ਲੌਗਇਨ", "Driver login"],
  g_reg: ["पंजीकरण", "ਰਜਿਸਟ੍ਰੇਸ਼ਨ", "Register"],
  g_ok: ["मंजूरी", "ਮਨਜ਼ੂਰੀ", "Approval"],
  g_duty: ["ड्यूटी", "ਡਿਊਟੀ", "Duty"],
  pend_next: ["मंजूरी के बाद यहीं “ड्यूटी शुरू करें” का बटन दिखेगा।", "ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਾਅਦ ਇੱਥੇ ਹੀ “ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰੋ” ਦਾ ਬਟਨ ਦਿਖੇਗਾ।", "After approval the “Start duty” button appears here."],
  new_driver: ["पहली बार? पंजीकरण करें", "ਪਹਿਲੀ ਵਾਰ? ਰਜਿਸਟਰ ਕਰੋ", "First time? Register"],
  old_driver: ["पहले से पंजीकृत? लॉगिन करें", "ਪਹਿਲਾਂ ਤੋਂ ਰਜਿਸਟਰ? ਲੌਗਇਨ ਕਰੋ", "Already registered? Log in"],
  reg_head: ["चालक पंजीकरण", "ਚਾਲਕ ਰਜਿਸਟ੍ਰੇਸ਼ਨ", "Driver registration"],
  reg_why: ["एक बार भरें, एक मिनट लगेगा।", "ਇੱਕ ਵਾਰ ਭਰੋ, ਇੱਕ ਮਿੰਟ ਲੱਗੇਗਾ।", "Fill this in once. It takes a minute."],
  reg_btn: ["पंजीकरण करें", "ਰਜਿਸਟਰ ਕਰੋ", "Register"],
  reg_code: ["नियंत्रण कक्ष का QR मिल गया। पंजीकरण के बाद तुरंत ड्यूटी शुरू कर सकते हैं।", "ਕੰਟਰੋਲ ਰੂਮ ਦਾ QR ਮਿਲ ਗਿਆ। ਰਜਿਸਟਰ ਕਰਨ ਤੋਂ ਬਾਅਦ ਤੁਰੰਤ ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰ ਸਕਦੇ ਹੋ।", "Control room QR accepted. You can start duty right after registering."],
  pin_new: ["नया पिन बनाएं, 4 अंक", "ਨਵਾਂ ਪਿੰਨ ਬਣਾਓ, 4 ਅੰਕ", "Choose a new PIN, 4 digits"],
  pin_why: ["यह पिन याद रखें। फोन बदलने पर इसी से लॉगिन होगा।", "ਇਹ ਪਿੰਨ ਯਾਦ ਰੱਖੋ। ਫ਼ੋਨ ਬਦਲਣ ਤੇ ਇਸੇ ਨਾਲ ਲੌਗਇਨ ਹੋਵੇਗਾ।", "Remember this PIN. You need it to log in on another phone."],
  pend_head: ["पंजीकरण हो गया", "ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਹੋ ਗਈ", "You are registered"],
  pend: ["नियंत्रण कक्ष की मंजूरी का इंतजार है। मंजूरी मिलते ही यह पेज अपने आप खुल जाएगा।", "ਕੰਟਰੋਲ ਰੂਮ ਦੀ ਮਨਜ਼ੂਰੀ ਦੀ ਉਡੀਕ ਹੈ। ਮਨਜ਼ੂਰੀ ਮਿਲਦੇ ਹੀ ਇਹ ਪੇਜ ਆਪਣੇ ਆਪ ਖੁੱਲ੍ਹ ਜਾਵੇਗਾ।", "Waiting for the control room to approve you. This page opens by itself when they do."],
  approved: ["मंजूरी मिल गई। अब ड्यूटी शुरू करें।", "ਮਨਜ਼ੂਰੀ ਮਿਲ ਗਈ। ਹੁਣ ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰੋ।", "You are approved. Start your duty now."],
  sound_tap: ["घंटी चालू करने के लिए यहां दबाएं", "ਘੰਟੀ ਚਾਲੂ ਕਰਨ ਲਈ ਇੱਥੇ ਦਬਾਓ", "Tap here to turn the ringing on"],
  say_ride: ["नई सवारी। {a} से {b}।", "ਨਵੀਂ ਸਵਾਰੀ। {a} ਤੋਂ {b}।", "New ride. {a} to {b}."],
  keep_open: ["यह पेज खुला रखें। कतार में आपकी जगह सुरक्षित है।", "ਇਹ ਪੇਜ ਖੁੱਲ੍ਹਾ ਰੱਖੋ। ਕਤਾਰ ਵਿੱਚ ਤੁਹਾਡੀ ਥਾਂ ਸੁਰੱਖਿਅਤ ਹੈ।", "Keep this page open. Your place in the queue is safe."],
  checking: ["नेटवर्क कमजोर है। देख रहे हैं कि बुकिंग हुई या नहीं…", "ਨੈੱਟਵਰਕ ਕਮਜ਼ੋਰ ਹੈ। ਵੇਖ ਰਹੇ ਹਾਂ ਕਿ ਬੁਕਿੰਗ ਹੋਈ ਜਾਂ ਨਹੀਂ…", "Weak network. Checking whether your booking went through…"],
  report: ["शिकायत करें", "ਸ਼ਿਕਾਇਤ ਕਰੋ", "Report a problem"],
  q_money: ["पैसे मांगे", "ਪੈਸੇ ਮੰਗੇ", "Asked for money"],
  q_rude: ["बुरा व्यवहार", "ਮਾੜਾ ਵਿਹਾਰ", "Bad behaviour"],
  q_unsafe: ["असुरक्षित लग रहा है", "ਅਸੁਰੱਖਿਅਤ ਲੱਗ ਰਿਹਾ ਹੈ", "I feel unsafe"],
  q_other: ["दूसरी समस्या", "ਹੋਰ ਸਮੱਸਿਆ", "Something else"],
  reported: ["शिकायत नियंत्रण कक्ष को भेज दी गई है।", "ਸ਼ਿਕਾਇਤ ਕੰਟਰੋਲ ਰੂਮ ਨੂੰ ਭੇਜ ਦਿੱਤੀ ਗਈ ਹੈ।", "Your report has gone to the control room."],
  call112: ["खतरे में 112 पर फोन करें", "ਖ਼ਤਰੇ ਵਿੱਚ 112 ਤੇ ਫ਼ੋਨ ਕਰੋ", "In danger, call 112"],
  by_board: ["बोर्ड का QR मिल गया, इसलिए लोकेशन के बिना भी बुक कर सकते हैं।", "ਬੋਰਡ ਦਾ QR ਮਿਲ ਗਿਆ, ਇਸ ਲਈ ਲੋਕੇਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਵੀ ਬੁੱਕ ਕਰ ਸਕਦੇ ਹੋ।", "You scanned the board here, so you can book without location."],
  r_expired: ["यह पेज 30 मिनट से खुला नहीं था, इसलिए बुकिंग हट गई। चाहें तो फिर से बुक करें।", "ਇਹ ਪੇਜ 30 ਮਿੰਟ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਸੀ, ਇਸ ਲਈ ਬੁਕਿੰਗ ਹਟ ਗਈ। ਚਾਹੋ ਤਾਂ ਫਿਰ ਬੁੱਕ ਕਰੋ।", "This page was not open for 30 minutes, so the booking was dropped. You can book again."],
  r_auto: ["90 मिनट बाद सवारी अपने आप पूरी मानी गई।", "90 ਮਿੰਟ ਬਾਅਦ ਸਵਾਰੀ ਆਪਣੇ ਆਪ ਪੂਰੀ ਮੰਨੀ ਗਈ।", "The ride was closed by itself after 90 minutes."],
  e_easy_pin: ["यह पिन बहुत आसान है। 1111 या 1234 जैसा पिन न रखें।", "ਇਹ ਪਿੰਨ ਬਹੁਤ ਸੌਖਾ ਹੈ। 1111 ਜਾਂ 1234 ਵਰਗਾ ਪਿੰਨ ਨਾ ਰੱਖੋ।", "That PIN is too easy to guess. Do not use one like 1111 or 1234."],
  no_driver_yet: ["अभी कोई चालक ड्यूटी पर नहीं है। जो पहला चालक ड्यूटी शुरू करेगा, वही आपको मिलेगा।", "ਹੁਣ ਕੋਈ ਚਾਲਕ ਡਿਊਟੀ ਤੇ ਨਹੀਂ ਹੈ। ਜਿਹੜਾ ਪਹਿਲਾ ਚਾਲਕ ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰੇਗਾ, ਉਹੀ ਤੁਹਾਨੂੰ ਮਿਲੇਗਾ।", "No driver is on duty right now. You will get the first one who starts."],
  gone: ["सवारी रद्द हो गई", "ਸਵਾਰੀ ਰੱਦ ਹੋ ਗਈ", "This ride was cancelled"],
  gone_why: ["अब पिकअप पर जाने की जरूरत नहीं है। अगली सवारी यहीं आएगी।", "ਹੁਣ ਪਿਕਅੱਪ ਤੇ ਜਾਣ ਦੀ ਲੋੜ ਨਹੀਂ। ਅਗਲੀ ਸਵਾਰੀ ਇੱਥੇ ਹੀ ਆਵੇਗੀ।", "You do not need to go to the pickup point. The next ride will appear here."],
  gone_ok: ["ठीक है", "ਠੀਕ ਹੈ", "OK"],
  e_not_approved: ["नियंत्रण कक्ष की मंजूरी अभी बाकी है।", "ਕੰਟਰੋਲ ਰੂਮ ਦੀ ਮਨਜ਼ੂਰੀ ਹਾਲੇ ਬਾਕੀ ਹੈ।", "The control room has not approved you yet."],
  e_bad_vehicle: ["वाहन नंबर सही लिखें, जैसे BR01ER1234।", "ਵਾਹਨ ਨੰਬਰ ਸਹੀ ਲਿਖੋ, ਜਿਵੇਂ BR01ER1234।", "Enter the vehicle number correctly, such as BR01ER1234."],
  e_bad_pin: ["पिन 4 से 6 अंकों का रखें।", "ਪਿੰਨ 4 ਤੋਂ 6 ਅੰਕਾਂ ਦਾ ਰੱਖੋ।", "The PIN must have 4 to 6 digits."],
  e_vehicle_exists: ["यह वाहन पहले से पंजीकृत है। अपने पिन से लॉगिन करें या नियंत्रण कक्ष से बात करें।", "ਇਹ ਵਾਹਨ ਪਹਿਲਾਂ ਤੋਂ ਰਜਿਸਟਰ ਹੈ। ਆਪਣੇ ਪਿੰਨ ਨਾਲ ਲੌਗਇਨ ਕਰੋ ਜਾਂ ਕੰਟਰੋਲ ਰੂਮ ਨਾਲ ਗੱਲ ਕਰੋ।", "This vehicle is already registered. Log in with your PIN or speak to the control room."],
  e_old_code: ["यह QR पुराना हो गया। फिर से दबाएं, नियंत्रण कक्ष मंजूरी देगा।", "ਇਹ QR ਪੁਰਾਣਾ ਹੋ ਗਿਆ। ਫਿਰ ਦਬਾਓ, ਕੰਟਰੋਲ ਰੂਮ ਮਨਜ਼ੂਰੀ ਦੇਵੇਗਾ।", "This QR has expired. Press again and the control room will approve you."],
  e_too_many_waiting: ["अभी बहुत पंजीकरण बाकी हैं। नियंत्रण कक्ष से QR लें।", "ਹਾਲੇ ਬਹੁਤ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਬਾਕੀ ਹਨ। ਕੰਟਰੋਲ ਰੂਮ ਤੋਂ QR ਲਵੋ।", "Too many registrations are waiting. Ask the control room for its QR."],
  e_too_fast: ["यहां से बहुत ज्यादा कोशिशें हुईं। कुछ मिनट बाद दोबारा करें।", "ਇੱਥੋਂ ਬਹੁਤ ਜ਼ਿਆਦਾ ਕੋਸ਼ਿਸ਼ਾਂ ਹੋਈਆਂ। ਕੁਝ ਮਿੰਟ ਬਾਅਦ ਦੁਬਾਰਾ ਕਰੋ।", "Too many tries from here. Try again in a few minutes."],
  e_no_shows: ["इस नंबर से तीन बार यात्री नहीं मिले। नियंत्रण कक्ष से बात करें।", "ਇਸ ਨੰਬਰ ਤੋਂ ਤਿੰਨ ਵਾਰ ਯਾਤਰੀ ਨਹੀਂ ਮਿਲੇ। ਕੰਟਰੋਲ ਰੂਮ ਨਾਲ ਗੱਲ ਕਰੋ।", "Nobody was there for three rides booked with this number. Speak to the control room."],
  // errors
  e_need_location: ["बुक करने के लिए लोकेशन चालू करें।", "ਬੁੱਕ ਕਰਨ ਲਈ ਲੋਕੇਸ਼ਨ ਚਾਲੂ ਕਰੋ।", "Turn on location to book."],
  e_weak_location: ["लोकेशन सटीक नहीं है। खुली जगह पर जाकर दोबारा कोशिश करें।", "ਲੋਕੇਸ਼ਨ ਸਹੀ ਨਹੀਂ ਹੈ। ਖੁੱਲ੍ਹੀ ਥਾਂ ਤੇ ਜਾ ਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Your location is not exact enough. Step into the open and try again."],
  e_not_at_pickup: ["आप पिकअप स्थान पर नहीं हैं। पहले वहां पहुंचें।", "ਤੁਸੀਂ ਪਿਕਅੱਪ ਥਾਂ ਤੇ ਨਹੀਂ ਹੋ। ਪਹਿਲਾਂ ਉੱਥੇ ਪਹੁੰਚੋ।", "You are not at the pickup point. Reach it first."],
  e_pickup_not_set: ["यह पिकअप स्थान अभी चालू नहीं है।", "ਇਹ ਪਿਕਅੱਪ ਥਾਂ ਹਾਲੇ ਚਾਲੂ ਨਹੀਂ ਹੈ।", "This pickup point is not open yet."],
  e_paused: ["बुकिंग अभी रुकी है।", "ਬੁਕਿੰਗ ਹਾਲੇ ਰੁਕੀ ਹੈ।", "Booking is paused."],
  e_bad_name: ["अपना नाम लिखें।", "ਆਪਣਾ ਨਾਮ ਲਿਖੋ।", "Enter your name."],
  e_bad_phone: ["10 अंकों का सही मोबाइल नंबर लिखें।", "10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।", "Enter a correct 10-digit mobile number."],
  e_bad_stop_pick: ["कहां जाना है, चुनें।", "ਕਿੱਥੇ ਜਾਣਾ ਹੈ, ਚੁਣੋ।", "Choose where you want to go."],
  e_route_closed: ["यह मार्ग अभी बंद है।", "ਇਹ ਰੂਟ ਹੁਣ ਬੰਦ ਹੈ।", "This route is closed now."],
  e_too_many: ["इस नंबर से पहले ही अधिकतम बुकिंग चल रही हैं।", "ਇਸ ਨੰਬਰ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਵੱਧ ਤੋਂ ਵੱਧ ਬੁਕਿੰਗ ਹਨ।", "This number already has the most rides allowed."],
  e_blocked: ["इस नंबर से बुकिंग बंद है। नियंत्रण कक्ष से बात करें।", "ਇਸ ਨੰਬਰ ਤੋਂ ਬੁਕਿੰਗ ਬੰਦ ਹੈ। ਕੰਟਰੋਲ ਰੂਮ ਨਾਲ ਗੱਲ ਕਰੋ।", "Booking is blocked for this number. Speak to the control room."],
  e_too_late: ["यह बुकिंग अब नहीं बदली जा सकती।", "ਇਹ ਬੁਕਿੰਗ ਹੁਣ ਬਦਲੀ ਨਹੀਂ ਜਾ ਸਕਦੀ।", "This booking can no longer be changed."],
  e_not_late: ["चालक अभी समय पर है।", "ਚਾਲਕ ਹਾਲੇ ਸਮੇਂ ਤੇ ਹੈ।", "The driver is still on time."],
  e_bad_login: ["नंबर या पिन गलत है।", "ਨੰਬਰ ਜਾਂ ਪਿੰਨ ਗ਼ਲਤ ਹੈ।", "The login details are wrong."],
  e_locked: ["बहुत बार गलत लिखा गया। 15 मिनट बाद कोशिश करें।", "ਬਹੁਤ ਵਾਰ ਗ਼ਲਤ ਲਿਖਿਆ ਗਿਆ। 15 ਮਿੰਟ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Too many wrong tries. Try again in 15 minutes."],
  e_passed: ["वह स्टॉप पीछे छूट गया, इसलिए यह बुकिंग दूसरे ई-रिक्शा को गई।", "ਉਹ ਸਟਾਪ ਪਿੱਛੇ ਰਹਿ ਗਿਆ, ਇਸ ਲਈ ਇਹ ਬੁਕਿੰਗ ਦੂਜੇ ਈ-ਰਿਕਸ਼ਾ ਨੂੰ ਗਈ।", "You have already passed that stop, so this booking goes to another e-rickshaw."],
  e_offer_gone: ["यह सवारी अब आपके पास नहीं है।", "ਇਹ ਸਵਾਰੀ ਹੁਣ ਤੁਹਾਡੇ ਕੋਲ ਨਹੀਂ ਹੈ।", "This ride is no longer with you."],
  e_need_gps: ["फोन की लोकेशन चालू करें, फिर दबाएं।", "ਫ਼ੋਨ ਦੀ ਲੋਕੇਸ਼ਨ ਚਾਲੂ ਕਰੋ, ਫਿਰ ਦਬਾਓ।", "Turn on phone location, then press again."],
  e_too_far: ["आप अभी स्थान से दूर हैं। वहां पहुंचकर दबाएं।", "ਤੁਸੀਂ ਹਾਲੇ ਥਾਂ ਤੋਂ ਦੂਰ ਹੋ। ਉੱਥੇ ਪਹੁੰਚ ਕੇ ਦਬਾਓ।", "You are still far from the stop. Press when you are there."],
  e_bad_code: ["OTP गलत है।", "OTP ਗ਼ਲਤ ਹੈ।", "The OTP is wrong."],
  e_not_onboard: ["यह सवारी पहले ही पूरी हो चुकी है।", "ਇਹ ਸਵਾਰੀ ਪਹਿਲਾਂ ਹੀ ਪੂਰੀ ਹੋ ਚੁੱਕੀ ਹੈ।", "This ride is already closed."],
  e_bad_demo: ["यह डेमो कोड नहीं मिला। पहले फोन पर दिख रहा कोड लिखें।", "ਇਹ ਡੈਮੋ ਕੋਡ ਨਹੀਂ ਮਿਲਿਆ। ਪਹਿਲੇ ਫ਼ੋਨ ਤੇ ਦਿਖ ਰਿਹਾ ਕੋਡ ਲਿਖੋ।", "That demo code was not found. Type the code shown on the first phone."],
  e_demo_full: ["आज के डेमो पूरे हो गए। कल फिर कोशिश करें।", "ਅੱਜ ਦੇ ਡੈਮੋ ਪੂਰੇ ਹੋ ਗਏ। ਕੱਲ੍ਹ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "Today's demonstrations are used up. Try again tomorrow."],
  e_code_locked: ["OTP 5 बार गलत हुआ। नियंत्रण कक्ष से बात करें।", "OTP 5 ਵਾਰ ਗ਼ਲਤ ਹੋਇਆ। ਕੰਟਰੋਲ ਰੂਮ ਨਾਲ ਗੱਲ ਕਰੋ।", "Wrong OTP 5 times. Speak to the control room."],
  e_wait_more: ["अभी थोड़ी और प्रतीक्षा करें।", "ਹਾਲੇ ਥੋੜ੍ਹੀ ਹੋਰ ਉਡੀਕ ਕਰੋ।", "Please wait a little longer."],
  e_finish_ride: ["पहले यह सवारी पूरी करें।", "ਪਹਿਲਾਂ ਇਹ ਸਵਾਰੀ ਪੂਰੀ ਕਰੋ।", "Finish this ride first."],
  e_network: ["नेटवर्क नहीं मिला। दोबारा कोशिश करें।", "ਨੈੱਟਵਰਕ ਨਹੀਂ ਮਿਲਿਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "No network. Please try again."],
  e_other: ["काम नहीं हुआ। दोबारा कोशिश करें।", "ਕੰਮ ਨਹੀਂ ਹੋਇਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।", "That did not work. Please try again."]
};
const LANGS = ["hi", "pa", "en"];
const DEMO = (/^[A-Z2-9]{6}$/.exec((new URLSearchParams(location.search).get("demo") || "").toUpperCase()) || [])[0];
const NTH = DEMO && (/^[1-5]$/.exec(new URLSearchParams(location.search).get("d") || "") || [])[0] || "";
const box = (k) => (DEMO && k !== "lang" ? "pp_" + DEMO + NTH + "_" : "pp_") + k;
const store = { get(k) {
  try {
    return JSON.parse(localStorage.getItem(box(k)));
  } catch (e) {
    return null;
  }
}, set(k, v) {
  try {
    v == null ? localStorage.removeItem(box(k)) : localStorage.setItem(box(k), JSON.stringify(v));
  } catch (e) {
  }
} };
let lang = LANGS.includes(store.get("lang")) ? store.get("lang") : "hi";
const t = (k, v = {}) => (T[k] ? T[k][LANGS.indexOf(lang)] : k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const $ = (s) => document.querySelector(s);
class Safe {
  constructor(s) {
    this.s = s;
  }
  toString() {
    return this.s;
  }
}
const esc = (v) => v instanceof Safe ? v.s : Array.isArray(v) ? v.map(esc).join("") : v == null || v === false ? "" : String(v).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const html = (a, ...v) => new Safe(a.reduce((o, s, i) => o + esc(v[i - 1]) + s));
const put = (el, h) => {
  const s = String(h);
  if (el._h !== s) {
    el._h = s;
    el.innerHTML = s;
    rearm(el);
    return true;
  }
  return false;
};
const time = (x) => x ? new Date(x).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }) : "";
const plate = (v) => v.startsWith("DEMO") ? "DEMO " + (v.slice(10) || 1) : v;
const mapUrl = (s) => "https://www.google.com/maps/search/?api=1&query=" + (s.lat != null ? s.lat + "," + s.lng : encodeURIComponent(s.map || s.en));
const AGAIN = /* @__PURE__ */ new Set(["p_book", "p_cancel", "p_finish", "p_problem", "p_stay_ask", "d_duty", "d_respond", "d_arrived", "d_start", "d_finish", "d_go", "d_demo_join", "c_demo_join"]);
const nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function rpc(fn, args) {
  for (let i = 0; ; i++) try {
    return await once(fn, args);
  } catch (e) {
    if (e.key !== "network" || !AGAIN.has(fn) || i >= 3) throw e;
    $("#offline").hidden = false;
    await nap(700 * 2 ** i);
  }
}
async function once(fn, args = {}) {
  if (window.DEMO_RPC) return window.DEMO_RPC(fn, args);
  if (DEMO && fn === "p_info") {
    fn = "p_demo_info";
    args = { code: DEMO };
  }
  const C = window.CONFIG, ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 1e4);
  let r, body;
  try {
    r = await fetch(C.apiUrl + "/rest/v1/rpc/" + fn, { method: "POST", signal: ctl.signal, headers: { "content-type": "application/json", ...C.apiKey && { apikey: C.apiKey } }, body: JSON.stringify(args) });
    body = await r.text();
    body = body ? JSON.parse(body) : null;
    if (r.status >= 500 || r.status === 429) throw 0;
  } catch (e) {
    throw Object.assign(new Error("network"), { key: "network" });
  } finally {
    clearTimeout(timer);
  }
  if (!r.ok) throw Object.assign(new Error((body == null ? void 0 : body.message) || "other"), { key: (body == null ? void 0 : body.message) || "other" });
  return body;
}
let toastTimer;
function toast(m, bad = true) {
  const e = $("#toast");
  e.textContent = m;
  e.className = bad ? "show bad" : "show";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => e.className = "", 5e3);
}
const errText = (e) => t(T["e_" + e.key] ? "e_" + e.key : "e_other");
async function act(btn, f) {
  if (btn == null ? void 0 : btn.disabled) return;
  if (btn) btn.disabled = true;
  $("#toast").className = "";
  try {
    return await f();
  } catch (e) {
    onError(e);
  } finally {
    if (btn) btn.disabled = false;
  }
}
let onError = (e) => toast(errText(e));
let armed = null;
const arm = (btn) => {
  armed.btn = btn;
  btn.dataset.sure = 1;
  btn.textContent = armed.label;
};
function rearm(el) {
  const b = armed && [...el.querySelectorAll("button")].find((x) => x.outerHTML === armed.key);
  if (b) arm(b);
}
function disarm() {
  if (armed == null ? void 0 : armed.btn.isConnected) {
    delete armed.btn.dataset.sure;
    armed.btn.textContent = armed.old;
  }
  armed = null;
}
function sure(btn, label) {
  if (btn.dataset.sure) {
    armed = null;
    return true;
  }
  disarm();
  const me = armed = { key: btn.outerHTML, old: btn.textContent, label };
  arm(btn);
  setTimeout(() => {
    if (armed === me) disarm();
  }, 5e3);
  return false;
}
function poll(f, ms) {
  let busy = false, bad = 0, last = 0, vary = 1, timer;
  const wait = () => (typeof ms === "function" ? ms() : ms) * Math.min(3, 1 + bad / 2) * vary;
  const due = () => Date.now() - last >= wait() ? go() : timer = setTimeout(due, 400);
  const go = async () => {
    if (busy) return;
    busy = true;
    clearTimeout(timer);
    try {
      await f();
      bad = 0;
      $("#offline").hidden = true;
    } catch (e) {
      if (e.key === "network") {
        if (++bad > 1) $("#offline").hidden = false;
      } else onError(e);
    } finally {
      busy = false;
      last = Date.now();
      vary = 0.9 + Math.random() * 0.2;
      timer = setTimeout(due, 400);
    }
  };
  go();
  document.addEventListener("visibilitychange", () => document.hidden || go());
  addEventListener("online", go);
  return go;
}
function i18n(redraw) {
  const paint = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach((e) => e.textContent = t(e.dataset.t));
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    document.querySelectorAll("[data-owner]").forEach((e) => e.textContent = CONFIG.owner[lang]);
  };
  document.querySelectorAll("[data-lang]").forEach((b) => b.onclick = () => {
    lang = b.dataset.lang;
    store.set("lang", lang);
    paint();
    redraw();
    document.dispatchEvent(new Event("lang"));
  });
  paint();
}
const metres = (a, b) => {
  const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lng - a.lng) * r / 2) ** 2;
  return 12742e3 * Math.asin(Math.sqrt(h));
};
const far = (m) => m < 950 ? Math.max(10, Math.round(m / 10) * 10) + " " + t("m") : (m / 1e3).toFixed(m < 9950 ? 1 : 0) + " " + t("km");
const geo = {
  pos: null,
  state: "off",
  watch: null,
  change: () => {
  },
  set(state) {
    this.state = state;
    this.change();
  },
  got(p) {
    this.pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy, at: Date.now() };
    this.set("on");
    return this.pos;
  },
  lost(e) {
    if (e.code === 1) {
      this.pos = null;
      this.stop();
      this.set("denied");
    } else if (!this.pos || Date.now() - this.pos.at > 6e4) this.set("failed");
  },
  start() {
    if (!navigator.geolocation) return this.set("denied");
    if (this.watch != null) return;
    if (!this.pos) this.set("asking");
    this.watch = navigator.geolocation.watchPosition((p) => this.got(p), (e) => this.lost(e), { enableHighAccuracy: true, maximumAge: 5e3, timeout: 3e4 });
  },
  stop() {
    if (this.watch != null) navigator.geolocation.clearWatch(this.watch);
    this.watch = null;
  },
  fresh(age) {
    if (this.pos && Date.now() - this.pos.at < age) return Promise.resolve(this.pos);
    if (!navigator.geolocation) return Promise.resolve(null);
    const recent = () => this.pos && Date.now() - this.pos.at < 9e4 ? this.pos : null;
    return new Promise((ok) => {
      setTimeout(() => recent() && ok(recent()), 4e3);
      navigator.geolocation.getCurrentPosition((p) => ok(this.got(p)), (e) => {
        this.lost(e);
        ok(recent());
      }, { enableHighAccuracy: true, maximumAge: 5e3, timeout: 12e3 });
    });
  }
};
let bell;
addEventListener("pointerdown", () => {
  try {
    bell || (bell = new AudioContext());
    bell.resume();
  } catch (e) {
  }
}, { passive: true });
function chime() {
  if (!bell || bell.state !== "running") return;
  [[660, 0], [990, 0.16]].forEach(([f, d]) => {
    const o = bell.createOscillator(), g = bell.createGain(), a = bell.currentTime + d;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.22, a);
    g.gain.exponentialRampToValueAtTime(1e-3, a + 0.7);
    o.connect(g).connect(bell.destination);
    o.start(a);
    o.stop(a + 0.7);
  });
}
if (navigator.serviceWorker && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {
});

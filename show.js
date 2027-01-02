"use strict";
Object.assign(T, {
  site: ["360वां प्रकाश पर्व, पटना साहिब", "360ਵਾਂ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ, ਪਟਨਾ ਸਾਹਿਬ", "360th Prakash Parv, Patna Sahib"],
  b_ride: ["ई-रिक्शा, नया डेमो", "ਈ-ਰਿਕਸ਼ਾ, ਨਵਾਂ ਡੈਮੋ", "E-rickshaw, new demo"],
  b_three: ["1 यात्री, 3 चालक", "1 ਯਾਤਰੀ, 3 ਚਾਲਕ", "1 passenger, 3 drivers"],
  w_three: ["किस चालक का फोन पहले बजता है?", "ਕਿਸ ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਪਹਿਲਾਂ ਵੱਜਦਾ ਹੈ?", "Which driver is asked first?"],
  b_tent: ["टेंट सिटी, नया डेमो", "ਟੈਂਟ ਸਿਟੀ, ਨਵਾਂ ਡੈਮੋ", "Tent City, new demo"],
  b_full: ["पूरी स्क्रीन", "ਪੂਰੀ ਸਕ੍ਰੀਨ", "Full screen"],
  p_ride: ["यात्री का फोन", "ਯਾਤਰੀ ਦਾ ਫ਼ੋਨ", "Passenger’s phone"],
  p_driver: ["चालक का फोन", "ਚਾਲਕ ਦਾ ਫ਼ੋਨ", "Driver’s phone"],
  p_tent: ["श्रद्धालु का फोन", "ਸ਼ਰਧਾਲੂ ਦਾ ਫ਼ੋਨ", "Pilgrim’s phone"],
  p_desk: ["नियंत्रण कक्ष", "ਕੰਟਰੋਲ ਰੂਮ", "Control room"],
  b_tell: ["शिकायत", "ਸ਼ਿਕਾਇਤ", "Complaint"],
  w_tell: ["शिकायत और सुझाव", "ਸ਼ਿਕਾਇਤ ਅਤੇ ਸੁਝਾਅ", "Complaint and feedback"],
  w_ride: ["ई-रिक्शा बुकिंग", "ਈ-ਰਿਕਸ਼ਾ ਬੁਕਿੰਗ", "E-rickshaw booking"],
  w_tent: ["टेंट सिटी बुकिंग", "ਟੈਂਟ ਸਿਟੀ ਬੁਕਿੰਗ", "Tent City booking"]
});
const STEPS = {
  ride: [["चालक ड्यूटी शुरू करता है", "ਚਾਲਕ ਡਿਊਟੀ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ", "The driver starts duty"], ["यात्री जगह चुनकर बुक करता है", "ਯਾਤਰੀ ਥਾਂ ਚੁਣ ਕੇ ਬੁੱਕ ਕਰਦਾ ਹੈ", "The passenger picks a place and books"], ["चालक का फोन बजता है, वह स्वीकार करता है", "ਚਾਲਕ ਦਾ ਫ਼ੋਨ ਵੱਜਦਾ ਹੈ, ਉਹ ਸਵੀਕਾਰ ਕਰਦਾ ਹੈ", "The driver’s phone rings and they accept"], ["यात्री ई-रिक्शा को आते देखता है", "ਯਾਤਰੀ ਈ-ਰਿਕਸ਼ਾ ਨੂੰ ਆਉਂਦਾ ਵੇਖਦਾ ਹੈ", "The passenger watches it arrive"], ["OTP बताते ही सवारी शुरू", "OTP ਦੱਸਦੇ ਹੀ ਸਵਾਰੀ ਸ਼ੁਰੂ", "The OTP starts the ride"], ["यात्री सवारी समाप्त करता है", "ਯਾਤਰੀ ਸਵਾਰੀ ਖ਼ਤਮ ਕਰਦਾ ਹੈ", "The passenger ends the ride"], ["दोनों फोन पर सवारी पूरी", "ਦੋਵੇਂ ਫ਼ੋਨਾਂ ਤੇ ਸਵਾਰੀ ਪੂਰੀ", "Closed on both phones"]],
  tent: [["श्रद्धालु दिन और लोगों की संख्या चुनता है", "ਸ਼ਰਧਾਲੂ ਦਿਨ ਅਤੇ ਲੋਕਾਂ ਦੀ ਗਿਣਤੀ ਚੁਣਦਾ ਹੈ", "The pilgrim picks days and people"], ["अनुरोध नियंत्रण कक्ष में दिखता है", "ਬੇਨਤੀ ਕੰਟਰੋਲ ਰੂਮ ਵਿੱਚ ਦਿਖਦੀ ਹੈ", "The request shows in the control room"], ["नियंत्रण कक्ष टेंट लिखकर पुष्टि करता है", "ਕੰਟਰੋਲ ਰੂਮ ਟੈਂਟ ਲਿਖ ਕੇ ਪੁਸ਼ਟੀ ਕਰਦਾ ਹੈ", "The control room writes the tent and confirms"], ["श्रद्धालु को पक्की जगह तुरंत दिखती है", "ਸ਼ਰਧਾਲੂ ਨੂੰ ਪੱਕੀ ਥਾਂ ਤੁਰੰਤ ਦਿਖਦੀ ਹੈ", "The pilgrim sees the confirmed place at once"]],
  tell: [["यात्री बताता है क्या हुआ", "ਯਾਤਰੀ ਦੱਸਦਾ ਹੈ ਕੀ ਹੋਇਆ", "The passenger says what happened"], ["नियंत्रण कक्ष को शिकायत मिलती है", "ਕੰਟਰੋਲ ਰੂਮ ਨੂੰ ਸ਼ਿਕਾਇਤ ਮਿਲਦੀ ਹੈ", "The control room gets the complaint"], ["नियंत्रण कक्ष कार्रवाई करके “Settled” दबाता है", "ਕੰਟਰੋਲ ਰੂਮ ਕਾਰਵਾਈ ਕਰਕੇ “Settled” ਦਬਾਉਂਦਾ ਹੈ", "The control room deals with it and presses Settled"], ["यात्री को दिखता है कि शिकायत निपट गई", "ਯਾਤਰੀ ਨੂੰ ਦਿਖਦਾ ਹੈ ਕਿ ਸ਼ਿਕਾਇਤ ਨਿਪਟ ਗਈ", "The passenger sees that it was settled"]]
};
let show = store.get("show"), step = -1;
const keep = (code, k, v) => {
  try {
    localStorage.setItem("pp_" + code + "_" + k, JSON.stringify(v));
  } catch (e) {
  }
};
function paint() {
  const tent = (show == null ? void 0 : show.kind) === "tent", tell = (show == null ? void 0 : show.kind) === "tell", three = (show == null ? void 0 : show.kind) === "three";
  document.body.classList.toggle("three", three);
  [2, 3, 4].forEach((i) => {
    if (three) $("#n" + i).textContent = t("p_driver") + " " + (i - 1);
  });
  $("#n1").textContent = t(tent ? "p_tent" : "p_ride");
  if (!three) $("#n2").textContent = t(tent || tell ? "p_desk" : "p_driver");
  $("#which").textContent = t(tell ? "w_tell" : tent ? "w_tent" : three ? "w_three" : "w_ride");
  put($("#steps"), html`${STEPS[tell ? "tell" : tent ? "tent" : "ride"].map((s, i) => html`<li class="${i === step ? "now" : i < step ? "past" : ""}"><span>${s[LANGS.indexOf(lang)]}</span></li>`)}`);
}
function frames() {
  const c = show.code, tent = show.kind === "tent", tell = show.kind === "tell";
  $("#f1").src = "./?demo=" + c + (tent ? "&show=tent" : tell ? "&show=tell#complaint" : "");
  $("#f2").src = tent || tell ? "control.html?demo=" + c + (tell ? "&show=tell" : "") : "driver.html?demo=" + c + "&d=1";
  [3, 4].forEach((i) => {
    $("#f" + i).src = show.kind === "three" ? "driver.html?demo=" + c + "&d=" + (i - 1) : "about:blank";
  });
  step = -1;
  paint();
  fit();
}
const begin = (kind, btn) => act(btn, async () => {
  const r = kind === "tell" && ["ride", "three", "tell"].includes(show == null ? void 0 : show.kind) && Date.now() - show.at < 216e5 ? { code: show.code } : await rpc("p_demo_start", {});
  if (kind === "tent" || kind === "tell") keep(r.code, "staff", (await rpc("c_demo_join", { code: r.code })).token);
  else for (let i = 0; i < (kind === "three" ? 3 : 1); i++) {
    const j = await rpc("d_demo_join", { code: r.code });
    keep(r.code + j.n, "driver", j.token);
    keep(r.code + j.n, "n", j.n);
  }
  show = { code: r.code, kind, at: Date.now() };
  store.set("show", show);
  frames();
});
function look() {
  const A = $("#f1").contentDocument, B = $("#f2").contentDocument, has = (d, s) => !!(d == null ? void 0 : d.querySelector(s));
  let n = 0;
  if (!show || !(A == null ? void 0 : A.body) || !(B == null ? void 0 : B.body)) return;
  if (show.kind === "tent") n = has(A, "#tent .confirmed") ? 3 : has(B, "[data-do=tyes]") ? 2 : has(A, "#tent [data-tok]") ? 1 : 0;
  else if (show.kind === "tell") n = has(A, "#complaint .mine li:first-child em.ok") ? 3 : has(B, "[data-do=csettle]") ? 2 : has(A, "#complaint .mine li") ? 1 : 0;
  else {
    const on = A.querySelectorAll("#rides article:first-child .prog .on").length;
    n = on === 4 ? 6 : on === 3 ? 5 : on === 2 ? 4 : on === 1 ? 3 : has(A, "#rides article") ? 2 : has(B, ".duty.on") || show.kind === "three" && [3, 4].some((i) => has($("#f" + i).contentDocument, ".duty.on")) ? 1 : 0;
  }
  if (n !== step) {
    step = n;
    paint();
  }
}
const fit = () => {
  const box = $(".pairs"), hands = [...document.querySelectorAll(".hand")].filter((h) => h.offsetParent), c = getComputedStyle(box), cap = $("#n1").offsetHeight + 8, edge = 2 * parseFloat(getComputedStyle(hands[0]).marginLeft);
  const wide = box.clientWidth - parseFloat(c.paddingLeft) * 2 - $(".pairs section").offsetWidth - hands.length * (parseFloat(c.columnGap) + edge), high = innerWidth < 900 ? 640 : box.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - cap - edge;
  const k = innerWidth < 900 ? high / 844 : Math.min(high / 844, wide / hands.length / 390);
  hands.forEach((h) => {
    h.firstElementChild.style.transform = `scale(${k})`;
    h.style.width = 390 * k + "px";
    h.style.height = 844 * k + "px";
  });
};
$("#ride").onclick = (e) => begin("ride", e.currentTarget);
$("#three").onclick = (e) => begin("three", e.currentTarget);
$("#tent").onclick = (e) => begin("tent", e.currentTarget);
$("#tell").onclick = (e) => begin("tell", e.currentTarget);
$("#full").onclick = () => {
  var _a, _b;
  return document.fullscreenElement ? document.exitFullscreen() : (_b = (_a = document.documentElement).requestFullscreen) == null ? void 0 : _b.call(_a).catch(() => {
  });
};
i18n(() => {
  paint();
  if (show) frames();
});
paint();
addEventListener("resize", fit);
fit();
setInterval(look, 400);
const asked = new URLSearchParams(location.search).get("show");
if (show && Date.now() - show.at < 216e5 && (!asked || asked === show.kind)) frames();
else begin(["tent", "three", "tell"].includes(asked) ? asked : "ride");

/* UtilityMap: логика лендинга. Без библиотек и внешних запросов. */
(() => {
"use strict";
const CFG = window.SITE_CONFIG || {};
const I = window.SITE_I18N;
const t = I.t;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const icon = id => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;

/* ---------- меню ---------- */
const burger = $("#burger"), menu = $("#menu");
function setMenu(open){
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
}
if (burger){
  burger.onclick = () => setMenu(!menu.classList.contains("open"));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")){ setMenu(false); burger.focus(); } });
  document.addEventListener("click", e => { if (!e.target.closest(".top")) setMenu(false); });
}
$$("[data-lang-btn]").forEach(b => b.onclick = () => I.set(b.dataset.langBtn, true));

/* ---------- данные из config.js ---------- */
const apk = CFG.apk || {};
$$("[data-apk]").forEach(a => {
  if (apk.url){ a.href = apk.url; return; }
  a.href = "#download"; a.removeAttribute("download");
  a.addEventListener("click", () => { const m = $("#apkMissing"); if (m) m.hidden = false; });
});
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
if (isIOS && $("#iosNote")) $("#iosNote").hidden = false;

function renderConfig(){
  const size = apk.sizeMb ? String(apk.sizeMb).replace(".", ",") + " " + t("unit.mb") : t("stub.size");
  $$("[data-apk-size]").forEach(e => e.textContent = size);
  $$("[data-apk-min]").forEach(e => e.textContent = apk.minAndroid ? `Android ${apk.minAndroid}+` : "Android");
  const v = apk.version || "";
  $$("[data-apk-version]").forEach(e => e.textContent = !v ? t("stub.version") : /test/i.test(v) ? v.replace(/-?test/i, "") + " " + t("get.test") : v);
  const c = CFG.contacts || {}, s = CFG.social || {};
  const link = (name, url) => `<li><a href="${esc(url)}"${/^http/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${esc(name)}</a></li>`;
  const stub = name => `<li><span class="stub">${esc(name)}: ${esc(t("stub.contact"))}</span></li>`;
  $$("[data-contacts]").forEach(ul => ul.innerHTML =
    (c.email ? link(c.email, "mailto:" + c.email) : "") +
    (c.phone ? link(c.phone, "tel:" + c.phone.replace(/[^+\d]/g, "")) : "") +
    (c.telegram ? link("Telegram", c.telegram) : "") +
    (c.email || c.phone || c.telegram ? "" : stub("Email")) +
    Object.entries({Instagram: s.instagram, YouTube: s.youtube, GitHub: s.github}).filter(x => x[1]).map(x => link(...x)).join(""));
}

/* ---------- карта города ----------
   Координаты мира: 1080 × 660, та же проекция, что в приложении.
   Главные улицы, канал, железная дорога и районы стоят на своих местах, кварталы сгенерированы. */
const px = (lat, lng) => [(lng - 71.545) * 5825, (41.05 - lat) * 7720];
const DISTRICTS = [
  ["1-й микрорайон", "1-mavze", 41.00476, 71.58844, 1], ["2-й микрорайон", "2-mavze", 40.99850, 71.58842],
  ["3-й микрорайон", "3-mavze", 41.00358, 71.60313], ["6-й микрорайон", "6-mavze", 40.99686, 71.61588],
  ["Давлатабад", "Davlatobod", 41.00223, 71.60902, 1], ["Янги Наманган", "Yangi Namangan", 41.03415, 71.63436, 1],
  ["Янги Замин", "Yangi Zamin", 41.03376, 71.64743], ["Янги Курилиш", "Yangi Qurilish", 41.00175, 71.70725, 1],
  ["Центр", "Markaz", 41.00577, 71.64360, 1], ["Чорсу", "Chorsu", 41.00057, 71.68227, 1],
  ["Сардоба", "Sardoba", 40.99249, 71.65857, 1], ["Гулистан", "Guliston", 41.00262, 71.64269],
  ["Маърифат", "Maʼrifat", 40.98830, 71.66725], ["Лола", "Lola", 40.97775, 71.71812, 1],
  ["Урта Гирвон", "Oʻrta Girvon", 40.99130, 71.63094], ["Ирвадон", "Irvadon", 40.97879, 71.61532, 1],
  ["Урта Ровустон", "Oʻrta Rovuston", 40.97447, 71.60077], ["Оромгох", "Oromgoh", 41.02864, 71.63849],
  ["Шаршара", "Sharshara", 41.00009, 71.69809], ["Орзу", "Orzu", 41.01288, 71.56774],
  ["Ёшлик", "Yoshlik", 41.04486, 71.63233], ["Парк Бобура", "Bobur bogʻi", 40.99679, 71.67174]
].map(d => { const [x, y] = px(d[2], d[3]); return {ru: d[0], uz: d[1], x, y, major: !!d[4]}; });

function rng(seed){ return () => { seed = seed + 0x6D2B79F5 | 0; let r = Math.imul(seed ^ seed >>> 15, 1 | seed); r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r; return ((r ^ r >>> 14) >>> 0) / 4294967296; }; }

function curve(p){ // плавная линия через точки
  let d = `M${p[0]}`;
  for (let i = 0; i < p.length - 1; i++){
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(n => n.toFixed(1))}`;
  }
  return d;
}
const ROADS = {
  big: [
    [[-140,380],[0,405],[180,414],[280,421],[315,469],[360,519],[395,589],[440,624],[540,644],[640,657],[750,657],[870,649],[915,619],[950,560],[1000,480],[1080,440],[1240,410]],
    [[-140,190],[0,215],[180,254],[240,267],[290,287],[350,259],[420,244],[500,237],[620,219],[680,199],[780,144],[860,109],[940,49],[1000,-20],[1060,-140]],
    [[540,404],[590,387],[660,371],[720,379],[750,389],[800,349],[870,341],[940,329],[1080,310],[1240,280]],
    [[180,-140],[210,-10],[220,89],[260,169],[300,209],[305,289],[315,359],[280,421]]
  ],
  mid: [
    [[280,421],[340,369],[390,339],[460,341],[520,349],[590,359],[660,371]],
    [[755,-140],[750,-10],[745,89],[750,154],[740,239],[780,329],[800,379]],
    [[720,419],[750,489],[780,559],[795,664],[805,820]],
    [[360,470],[400,469],[490,484],[590,429],[670,449],[720,414],[750,389]],
    [[720,414],[820,484],[940,549],[1080,600],[1240,650]],
    [[500,237],[520,130],[500,20],[520,-140]],
    [[490,484],[480,560],[540,644],[550,820]],
    [[800,379],[880,420],[960,430],[1080,440]]
  ]
};
function buildCity(){
  const R = rng(41), W = 28, H = 22, b = ["", "", ""];
  const warp = (x, y) => [x + 16 * Math.sin(y / 95) + 9 * Math.sin((x + y) / 60), y + 18 * Math.sin(x / 125) + 7 * Math.sin((x - y) / 70)];
  const P = {};
  const node = (i, j) => P[i + "_" + j] || (P[i + "_" + j] = (([x, y]) => [x + (R() - .5) * 9, y + (R() - .5) * 7])(warp(i * W, j * H)));
  for (let j = -7; j < 37; j++) for (let i = -6; i < 46; i++){
    if (R() < .035) continue;
    const q = [node(i, j), node(i + 1, j), node(i + 1, j + 1), node(i, j + 1)];
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    b[Math.floor(R() * 3)] += "M" + q.map(([x, y]) => (cx + (x - cx) * .8).toFixed(1) + " " + (cy + (y - cy) * .76).toFixed(1)).join("L") + "Z";
  }
  const roads = (list, w, c) => `<path d="${list.map(curve).join("")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rail = curve([[60,700],[180,599],[300,499],[360,464],[460,449],[540,409],[610,339],[690,289],[770,259],[830,219],[940,164],[1080,90],[1240,0]]);
  const parks = "M620 285L652 262L688 280L676 322L640 331ZM760 195L830 188L847 230L792 252L755 236ZM398 392L440 374L472 398L432 432ZM722 396L760 400L752 424L728 420ZM95 470L150 455L165 500L110 512Z";
  return `<symbol id="city" viewBox="-140 -140 1380 960" overflow="visible">
    <rect x="-140" y="-140" width="1380" height="960" fill="var(--m-land)"/>
    <path d="${b[0]}" fill="var(--m-b1)"/><path d="${b[1]}" fill="var(--m-b2)"/><path d="${b[2]}" fill="var(--m-b3)"/>
    <path d="${parks}" fill="var(--m-park)" stroke="var(--m-park)" stroke-width="6" stroke-linejoin="round"/>
    <path d="${curve([[725,-140],[725,-10],[715,159],[750,289],[780,349],[810,429],[840,549],[870,709],[880,820]])}" fill="none" stroke="var(--m-river)" stroke-width="6"/>
    <path d="${curve([[520,-140],[640,40],[760,120],[880,190],[940,169],[1080,120],[1240,90]])}" fill="none" stroke="var(--m-river)" stroke-width="7"/>
    ${roads(ROADS.mid, 10, "var(--m-edge)")}${roads(ROADS.big, 14, "var(--m-edge)")}${roads(ROADS.mid, 7, "var(--m-road)")}${roads(ROADS.big, 10.5, "var(--m-road)")}
    <path d="${rail}" fill="none" stroke="var(--m-rail)" stroke-width="2.4" stroke-dasharray="9 5"/>
  </symbol>`;
}
if ($("[data-city]")){
  const holder = document.createElement("div");
  holder.innerHTML = `<svg class="sprite" aria-hidden="true">${buildCity()}</svg>`;
  document.body.prepend(holder.firstChild);
  const paint = s => s.insertAdjacentHTML("afterbegin", `<use href="#city" x="-140" y="-140" width="1380" height="960"/>`);
  // карты ниже первого экрана рисуем, когда до них почти долистали
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ near.unobserve(e.target); paint(e.target); } }), {rootMargin: "900px 0px"});
  $$("[data-city]").forEach((s, i) => i ? near.observe(s) : paint(s));
}
// метка: остриё в точке (0,0), высота 34
const pin = (type, attr = "") => `<g class="lay pin c-${type}" ${attr}><path class="pin-b" d="M0 0C-3-5-13-13-13-21.500A13 13 0 0 1 13-21.500C13-13 3-5 0 0Z"/><use class="pin-i" href="#i-${type}" x="-8" y="-29.500" width="16" height="16"/></g>`;

/* ---------- телефон на первом экране ---------- */
const sig = $("#heroSig");
if (sig){
  // точки взяты из приложения: 7 меток зоны «1-й и 2-й микрорайоны» в демо-данных
  const pts = [[193,445],[127,437],[246,451],[120,341],[268,455],[123,389],[285,506]];
  sig.innerHTML = `<circle class="lay app-zone" cx="195" cy="432" r="159"/>` +
    pts.map(p => `<g transform="translate(${p[0] - 18} ${p[1] - 46}) scale(1.06)"><g class="lay pin"><path class="app-pin" d="M17 1C8.700 1 2 7.400 2 15.400 2 26 17 43 17 43s15-17 15-27.600C32 7.400 25.300 1 17 1z"/><use href="#i-water" x="8" y="6" width="18" height="18" fill="#fff"/></g></g>`).join("") +
    `<g transform="translate(195 612)"><g class="lay app-pill"><rect x="-122" y="-15" width="244" height="30" rx="15"/><text y="4.500"></text></g></g>`;
  const pins = $$(".pin", sig), zone = $(".app-zone", sig), pill = $(".app-pill", sig), toast = $(".app-toast");
  const on = el => el.classList.add("on");
  if (calm.matches) [...pins, zone, pill, toast].forEach(on);
  else {
    pins.forEach((p, i) => setTimeout(on, 500 + i * 330, p));
    setTimeout(on, 3000, zone); setTimeout(on, 3500, pill); setTimeout(on, 4300, toast);
  }
}

/* ---------- пять шагов ---------- */
const howMap = $("#howMap"), steps = $$(".step");
let step = 0;
if (howMap){
  const [X, Y] = [798, 381];
  const at = (x, y, s, html) => `<g transform="translate(${x} ${y}) scale(${s})">${html}</g>`;
  const homes = [[-78,-26],[-62,38],[66,-44],[84,14],[52,50],[-20,-58]];
  howMap.insertAdjacentHTML("beforeend",
    `<g class="z" id="howZone"><circle class="lay zone c-light" data-from="3" cx="${X}" cy="${Y}" r="46"/></g>` +
    homes.map(h => at(X + h[0], Y + h[1], .62, `<g class="lay c-light" data-from="4"><circle r="13" fill="var(--green)" stroke="#fff" stroke-width="1.600"/><use href="#i-bell" x="-8" y="-8" width="16" height="16" fill="none" stroke="#fff" stroke-width="2"/></g>`)).join("") +
    [[-24,-12],[22,-16],[27,17],[-17,23]].map(p => at(X + p[0], Y + p[1], .62, pin("light", 'data-from="2"'))).join("") +
    at(X, Y, .95, pin("light", 'data-from="1"')) +
    at(X, Y + 46, 1, `<g class="lay" data-from="5"><circle r="12" fill="var(--green)" stroke="#fff" stroke-width="1.500"/><use href="#i-shield" x="-8" y="-8" width="16" height="16" fill="none" stroke="#fff" stroke-width="2"/></g>`));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(steps.indexOf(e.target) + 1); }),
    {rootMargin: matchMedia("(min-width:900px)").matches ? "-48% 0px -48% 0px" : "-72% 0px -24% 0px"});
  steps.forEach(s => io.observe(s));
  setStep(1);
}
function setStep(n){
  if (n === step) return;
  step = n;
  steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
  $$("[data-from]", howMap).forEach(e => e.classList.toggle("on", +e.dataset.from <= n));
  $("#howZone").classList.toggle("z-ok", n >= 5);
  $("#howStatus").textContent = t("how.s" + n);
}

/* ---------- интерактивное демо ---------- */
const dMap = $("#demoMap"), dSvg = $("#demoSvg");
let demoText = () => {};
if (dMap){
  const NS = "http://www.w3.org/2000/svg", labels = document.createElementNS(NS, "g"), layer = document.createElementNS(NS, "g"), cross = document.createElementNS(NS, "g");
  dSvg.append(labels, layer, cross);
  let view, k = 1, timers = [], S = null, aim = null;

  function fit(){
    const w = dMap.clientWidth, h = dMap.clientHeight, wide = w >= 600;
    const vw = wide ? 880 : 430, vh = vw * h / w;
    view = {x: (wide ? 610 : 660) - vw / 2, y: (wide ? 345 : 372) - vh / 2, w: vw, h: vh};
    k = vw / w; // единиц карты в одном пикселе экрана
    dSvg.setAttribute("viewBox", [view.x, view.y, view.w, view.h].join(" "));
    aim = aim || [view.x + vw / 2, view.y + vh / 2];
    drawLabels(); drawCross(); draw();
  }
  function drawLabels(){
    labels.innerHTML = DISTRICTS.filter(d => d.major && d.x > view.x + 45 * k && d.x < view.x + view.w - 45 * k && d.y > view.y + 18 * k && d.y < view.y + view.h - 18 * k)
      .map(d => `<text class="m-label" x="${d.x}" y="${d.y}" font-size="${13 * k}" stroke-width="${3.5 * k}">${d[I.lang]}</text>`).join("");
  }
  function drawCross(){ cross.innerHTML = `<g class="cross" transform="translate(${aim}) scale(${k})"><circle r="16"/><path d="M-26 0H-8M8 0H26M0-26V-8M0 8V26"/></g>`; }
  // рисуем состояние S целиком: так оно переживает поворот экрана
  function draw(){
    if (!S){ layer.innerHTML = ""; return; }
    layer.innerHTML = `<circle class="lay zone c-${S.type}" cx="${S.c[0]}" cy="${S.c[1]}" r="${S.r}" style="stroke-width:${2.5 * k}px;stroke-dasharray:${8 * k} ${6 * k}"/>` +
      S.pts.map((p, i) => ({p, i})).sort((a, b) => a.p[1] - b.p[1]).map(({p, i}) => `<g transform="translate(${p}) scale(${k * (i ? .82 : 1.15)})">${pin(S.type, `data-n="${i}"`)}</g>`).join("");
    void layer.getBoundingClientRect();
    sync();
  }
  function sync(){
    S.pts.forEach((_, i) => $(`[data-n="${i}"]`, layer).classList.toggle("on", i < S.shown));
    $(".zone", layer).classList.toggle("on", S.zone);
  }
  demoText = () => {
    const st = $("#demoStatus"), log = [];
    st.classList.toggle("wait", !!(S && S.done));
    if (!S){ st.textContent = t("demo.s0"); $("#demoText").textContent = t("demo.t0"); $("#demoLog").innerHTML = ""; return; }
    const n = S.shown, place = S.place[I.lang];
    st.textContent = t(S.done ? "demo.s3" : S.zone ? "demo.s2" : n > 1 ? "demo.s1b" : "demo.s1");
    $("#demoText").textContent = S.zone ? t("demo.ai", {type: t("type." + S.type), place, n}) : place;
    log.push(["pin", t("demo.l1")]);
    if (n > 1) log.push(["check", t("demo.l2", {n: n - 1})]);
    if (S.zone) log.push(["layers", t("demo.l3")]);
    if (S.done) log.push(["shield", t("demo.l4")]);
    $("#demoLog").innerHTML = log.map(l => `<li>${icon(l[0])}<span>${esc(l[1])}</span></li>`).join("");
  };
  function stop(){ timers.forEach(clearTimeout); timers = []; }
  function reset(){
    stop(); S = null; draw(); demoText();
    dMap.classList.remove("used"); $("#demoReset").disabled = true;
  }
  function place(x, y){
    stop();
    const m = 26 * k, inside = (v, a, b) => Math.min(b, Math.max(a, v));
    const box = ([a, b]) => [inside(a, view.x + m, view.x + view.w - m), inside(b, view.y + m * 1.7, view.y + view.h - m)];
    const p0 = box([x, y]), pts = [p0], turn = Math.random() * 6.28;
    for (let i = 0; i < 6; i++){
      const a = turn + i * 1.047 + (Math.random() - .5) * .5, r = (48 + Math.random() * 42) * k;
      pts.push(box([p0[0] + Math.cos(a) * r, p0[1] + Math.sin(a) * r * .9]));
    }
    const c = [0, 1].map(j => pts.reduce((s, p) => s + p[j], 0) / pts.length);
    const r = Math.max(...pts.map(p => Math.hypot(p[0] - c[0], p[1] - c[1]))) + 22 * k;
    const near = DISTRICTS.reduce((b, d) => Math.hypot(d.x - p0[0], d.y - p0[1]) < Math.hypot(b.x - p0[0], b.y - p0[1]) ? d : b);
    S = {type: $("input[name=dt]:checked").value, pts, c, r, place: near, shown: 0, zone: false, done: false};
    dMap.classList.add("used"); $("#demoReset").disabled = false;
    draw();
    const slow = calm.matches ? .5 : 1, at = (ms, fn) => timers.push(setTimeout(() => { fn(); sync(); demoText(); }, ms * slow));
    S.shown = 1; sync(); demoText();
    for (let i = 1; i <= 6; i++) at(500 + i * 380, () => S.shown = i + 1);
    at(3500, () => S.zone = true);
    at(4700, () => S.done = true);
  }
  dMap.addEventListener("click", e => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(dSvg.getScreenCTM().inverse());
    aim = [p.x, p.y]; drawCross(); place(p.x, p.y);
  });
  dMap.addEventListener("keydown", e => {
    const d = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
    if (d){
      aim = [Math.min(view.x + view.w - 26 * k, Math.max(view.x + 26 * k, aim[0] + d[0] * 24 * k)), Math.min(view.y + view.h - 26 * k, Math.max(view.y + 26 * k, aim[1] + d[1] * 24 * k))];
      drawCross();
    } else if (e.key === "Enter" || e.key === " ") place(...aim);
    else return;
    e.preventDefault();
  });
  $("#demoReset").onclick = () => { reset(); dMap.focus({preventScroll: true}); };
  // сменили тип после точки: показываем тот же сценарий с новым типом
  $("#demoTypes").addEventListener("change", () => { if (S) place(...S.pts[0]); });
  let lastW = 0;
  new ResizeObserver(() => { if (dMap.clientWidth !== lastW){ lastW = dMap.clientWidth; aim = null; if (S) reset(); fit(); } }).observe(dMap);
  I.onChange(() => { if (view) drawLabels(); });
}

/* ---------- QR-код (байтовый режим, коррекция M, версии 1–10) ---------- */
function qrMatrix(text){
  const data = [...new TextEncoder().encode(text)];
  // [слов данных в блоке…] и слов коррекции на блок, уровень M
  const V = [null, [[16], 10], [[28], 16], [[44], 26], [[32, 32], 18], [[43, 43], 24], [[27, 27, 27, 27], 16], [[31, 31, 31, 31], 18], [[38, 38, 39, 39], 22], [[36, 36, 36, 37, 37], 22], [[43, 43, 43, 43, 44], 26]];
  const AL = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  const total = v => V[v][0].reduce((a, b) => a + b, 0);
  let v = 1;
  while (v < 11 && total(v) * 8 < 4 + (v > 9 ? 16 : 8) + data.length * 8) v++;
  if (v > 10) return null;
  // поток бит
  const bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push(x >> i & 1); };
  put(4, 4); put(data.length, v > 9 ? 16 : 8); data.forEach(d => put(d, 8));
  put(0, Math.min(4, total(v) * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const words = []; for (let i = 0; i < bits.length; i += 8) words.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let p = 0xEC; words.length < total(v); p ^= 0xEC ^ 0x11) words.push(p);
  // Рид — Соломон
  const E = [], G = []; for (let i = 0, x = 1; i < 255; i++){ E[i] = x; G[x] = i; x <<= 1; if (x > 255) x ^= 0x11D; }
  const mul = (a, b) => a && b ? E[(G[a] + G[b]) % 255] : 0, ecN = V[v][1];
  let gen = [1]; for (let i = 0; i < ecN; i++){ const n = Array(gen.length + 1).fill(0); gen.forEach((g, j) => { n[j] ^= g; n[j + 1] ^= mul(g, E[i]); }); gen = n; }
  let off = 0;
  const blocks = V[v][0].map(n => { const d = words.slice(off, off += n), r = d.concat(Array(ecN).fill(0)); for (let i = 0; i < n; i++){ const f = r[i]; if (f) gen.forEach((g, j) => r[i + j] ^= mul(g, f)); } return {d, e: r.slice(n)}; });
  const out = [];
  for (let i = 0; i < Math.max(...V[v][0]); i++) blocks.forEach(b => { if (i < b.d.length) out.push(b.d[i]); });
  for (let i = 0; i < ecN; i++) blocks.forEach(b => out.push(b.e[i]));
  // служебные узоры
  const N = 17 + 4 * v, M = Array.from({length: N}, () => Array(N).fill(0)), F = Array.from({length: N}, () => Array(N).fill(false));
  const set = (y, x, b) => { if (y >= 0 && x >= 0 && y < N && x < N){ M[y][x] = b ? 1 : 0; F[y][x] = true; } };
  for (let i = 0; i < N; i++){ set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  [[3, 3], [3, N - 4], [N - 4, 3]].forEach(([cy, cx]) => { for (let y = -4; y < 5; y++) for (let x = -4; x < 5; x++){ const d = Math.max(Math.abs(x), Math.abs(y)); set(cy + y, cx + x, d !== 2 && d !== 4); } });
  AL[v].forEach((cy, i, a) => a.forEach((cx, j) => { const e = a.length - 1; if ((!i && !j) || (!i && j === e) || (i === e && !j)) return; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) set(cy + y, cx + x, Math.max(Math.abs(x), Math.abs(y)) !== 1); }));
  const format = mask => {
    let r = mask; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; // уровень M = 00
    const f = (mask << 10 | r) ^ 0x5412, g = i => f >> i & 1;
    for (let i = 0; i < 6; i++) set(i, 8, g(i));
    set(7, 8, g(6)); set(8, 8, g(7)); set(8, 7, g(8)); for (let i = 9; i < 15; i++) set(8, 14 - i, g(i));
    for (let i = 0; i < 8; i++) set(8, N - 1 - i, g(i)); for (let i = 8; i < 15; i++) set(N - 15 + i, 8, g(i));
    set(N - 8, 8, 1);
  };
  format(0);
  if (v > 6){ let r = v; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1F25; const f = v << 12 | r; for (let i = 0; i < 18; i++){ const a = N - 11 + i % 3, b = Math.floor(i / 3); set(b, a, f >> i & 1); set(a, b, f >> i & 1); } }
  // данные змейкой
  let n = 0;
  for (let r = N - 1; r > 0; r -= 2){ if (r === 6) r = 5; for (let s = 0; s < N; s++) for (let j = 0; j < 2; j++){ const x = r - j, y = (r + 1 & 2) === 0 ? N - 1 - s : s; if (!F[y][x]){ if (n < out.length * 8) M[y][x] = out[n >> 3] >> 7 - (n & 7) & 1; n++; } } }
  const MASK = [(y, x) => (x + y) % 2, y => y % 2, (y, x) => x % 3, (y, x) => (x + y) % 3, (y, x) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (y, x) => x * y % 2 + x * y % 3, (y, x) => (x * y % 2 + x * y % 3) % 2, (y, x) => ((x + y) % 2 + x * y % 3) % 2];
  const flip = m => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!F[y][x] && MASK[m](y, x) === 0) M[y][x] ^= 1; };
  const score = () => {
    let s = 0, dark = 0;
    for (const L of [M, M[0].map((_, x) => M.map(r => r[x]))]) for (const row of L){
      const str = row.join("");
      (str.match(/0{5,}|1{5,}/g) || []).forEach(q => s += q.length - 2);
      for (let i = 0; i < N - 10; i++) if (/^(10111010000|00001011101)/.test(str.substr(i, 11))) s += 40;
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++){ dark += M[y][x]; if (y && x && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) s += 3; }
    return s + Math.floor(Math.abs(dark * 20 / N / N - 10)) * 10;
  };
  let best = 0, min = Infinity;
  for (let m = 0; m < 8; m++){ flip(m); format(m); const s = score(); if (s < min){ min = s; best = m; } flip(m); }
  flip(best); format(best);
  return M;
}
window.SITE_qr = qrMatrix;
function renderQR(){
  const box = $("#qr"); if (!box) return;
  const local = !/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\]|192\.168\.|10\.)/.test(location.hostname);
  const url = CFG.siteUrl || (local ? "" : location.origin + location.pathname.replace(/index\.html$/, ""));
  const M = url && qrMatrix(url);
  box.classList.toggle("stub", !M);
  if (!M){ box.textContent = t("stub.qr"); return; }
  const n = M.length + 4;
  let d = ""; M.forEach((r, y) => r.forEach((b, x) => { if (b) d += `M${x + 2} ${y + 2}h1v1h-1z`; }));
  box.innerHTML = `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="${esc(t("get.qralt"))}" shape-rendering="crispEdges"><path d="${d}" fill="#203a3b"/></svg>`;
}

/* ---------- язык ---------- */
I.onChange(() => {
  $$("[data-shot]").forEach(i => { const src = `assets/screens/${I.lang}/${i.dataset.shot}.webp`; if (i.getAttribute("src") !== src) i.src = src; });
  if (burger) setMenu(menu.classList.contains("open"));
  if (sig) $(".app-pill text", sig).textContent = t("hero.pill");
  if (howMap) $("#howStatus").textContent = t("how.s" + step);
  renderConfig(); demoText(); renderQR();
});
I.start();
})();

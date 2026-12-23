/* UtilityMap: переводы.
   Русские тексты страницы лежат прямо в index.html и privacy.html, здесь их узбекский перевод (латиница, oʻ gʻ ʼ).
   Блок JS: тексты, которые подставляет скрипт, на двух языках. */
(() => {
"use strict";
const JS = {
  ru: {
    "nav.open": "Открыть меню", "nav.close": "Закрыть меню",
    "unit.mb": "МБ", "get.test": "(тестовая)", "get.qralt": "QR-код со ссылкой на эту страницу",
    "stub.contact": "заполните js/config.js", "stub.size": "размер не указан", "stub.version": "не указана",
    "stub.qr": "QR-код появится после публикации сайта",
    "type.water": "Вода", "type.light": "Свет", "type.gas": "Газ",
    "hero.pill": "Вероятная зона отключения",
    "how.s1": "Новая метка, ждёт подтверждения", "how.s2": "Подтверждена соседями", "how.s3": "Вероятная зона отключения",
    "how.s4": "Жители рядом получили уведомление", "how.s5": "Служба подтвердила аварию",
    "demo.s0": "Пока всё спокойно", "demo.t0": "Поставьте точку, и карта покажет, что будет дальше.",
    "demo.s1": "Новая метка", "demo.s1b": "Соседи подтверждают", "demo.s2": "Вероятная зона отключения", "demo.s3": "Ожидает проверки службой",
    "demo.ai": "{type}, {place}. Сигналов: {n}.",
    "demo.l1": "Вы поставили метку", "demo.l2": "Соседи нажали «У меня тоже»: {n}", "demo.l3": "ИИ объединил сигналы в зону", "demo.l4": "Дальше решает служба"
  },
  uz: {
    "nav.open": "Menyuni ochish", "nav.close": "Menyuni yopish",
    "unit.mb": "MB", "get.test": "(sinov)", "get.qralt": "Ushbu sahifaga havola QR-kodi",
    "stub.contact": "js/config.js faylini toʻldiring", "stub.size": "hajmi koʻrsatilmagan", "stub.version": "koʻrsatilmagan",
    "stub.qr": "QR-kod sayt eʼlon qilingandan keyin chiqadi",
    "type.water": "Suv", "type.light": "Elektr", "type.gas": "Gaz",
    "hero.pill": "Ehtimoliy oʻchirilish hududi",
    "how.s1": "Yangi belgi, tasdiq kutilmoqda", "how.s2": "Qoʻshnilar tasdiqladi", "how.s3": "Ehtimoliy oʻchirilish hududi",
    "how.s4": "Yaqindagi aholi bildirishnoma oldi", "how.s5": "Xizmat avariyani tasdiqladi",
    "demo.s0": "Hozircha hammasi tinch", "demo.t0": "Nuqta qoʻying, xarita keyin nima boʻlishini koʻrsatadi.",
    "demo.s1": "Yangi belgi", "demo.s1b": "Qoʻshnilar tasdiqlamoqda", "demo.s2": "Ehtimoliy oʻchirilish hududi", "demo.s3": "Xizmat tekshiruvi kutilmoqda",
    "demo.ai": "{type}, {place}. Signallar: {n}.",
    "demo.l1": "Siz belgi qoʻydingiz", "demo.l2": "Qoʻshnilar «Menda ham» tugmasini bosdi: {n}", "demo.l3": "Sunʼiy intellekt signallarni hududga birlashtirdi", "demo.l4": "Endi qarorni xizmat qabul qiladi"
  }
};

const UZ = {
  "meta.title": "UtilityMap: Namangandagi suv, elektr va gaz oʻchirilishlari xaritasi",
  "meta.desc": "Oʻchirilishni xaritada belgilang, qoʻshnilar tasdiqlaydi, sunʼiy intellekt hududni topadi, xizmat tekshiradi. Android ilovasi, Namangan aholisi uchun bepul.",
  "meta.ptitle": "Maxfiylik siyosati | UtilityMap",
  "meta.pdesc": "UtilityMap qanday maʼlumotlarni va nima uchun yigʻishi, ularni qanday oʻchirish mumkinligi.",
  "a11y.skip": "Asosiy qismga oʻtish",
  "nav.label": "Menyu", "nav.lang": "Sayt tili", "nav.how": "Qanday ishlaydi", "nav.demo": "Demo", "nav.features": "Imkoniyatlar", "nav.team": "Jamoa", "nav.faq": "Savollar", "nav.home": "Bosh sahifa",
  "cta.short": "Yuklab olish", "cta.app": "Ilovani yuklab olish", "cta.android": "Android uchun yuklab olish", "cta.how": "Qanday ishlaydi",
  "city": "Namangan", "soon": "Tez orada",
  "type.water": "Suv", "type.light": "Elektr", "type.gas": "Gaz",

  "hero.h1": "Oʻz muammolarini koʻradigan shahar",
  "hero.lead": "Namangandagi suv, elektr va gaz oʻchirilishlari xaritasi. Aholi xabar beradi, sunʼiy intellekt hududni topadi, xizmat tekshiradi.",
  "hero.free": "Aholi uchun bepul",
  "hero.ios": "Sizda iPhone, ilova esa hozircha faqat Android uchun. Shu sahifadagi demoni koʻring.",
  "hero.alt": "UtilityMap ilovasi ekrani: Namangan xaritasida aholi signallari suv oʻchirilgan hududga birlashmoqda",
  "hero.toast": "Yaqiningizda suv oʻchgan boʻlishi mumkin. 68 nafar aholi tasdiqlamoqda",
  "hero.cap": "Yangi qorongʻi mavzu, namoyish maʼlumotlari",

  "pr.h2": "Shahar nosozliklar haqida eng oxirida biladi",
  "pr.lead": "Suv yoʻqoldi. Siz uy chatiga yozasiz, qoʻshningiz dispetcherga qoʻngʻiroq qiladi, yana kimdir mahalla guruhida soʻraydi. Umumiy manzara hech kimda yoʻq.",
  "pr.t1": "Hammasi tarqoq", "pr.d1": "Chatlar, qoʻngʻiroqlar, hovlidagi suhbatlar. Har kim faqat oʻz qismini biladi.",
  "pr.t2": "Faqat mendami yoki hammada?", "pr.d2": "Xonadondagi joʻmrakmi yoki koʻchadagi avariyami: bitta xabardan bilib boʻlmaydi.",
  "pr.c1n": "Uy chati", "pr.c1": "Kimdadir suv bormi?",
  "pr.c2n": "Mahalla guruhi", "pr.c2": "Suv yoʻq. Faqat bizdami?",
  "pr.c3n": "Dispetcherga qoʻngʻiroq", "pr.c3": "Liniya band",
  "pr.c4n": "Kirish yoʻlagi chati", "pr.c4": "Qachon berishini kim biladi?",
  "pr.cap": "Xabar namunalari, haqiqiy yozishma emas",

  "how.h2": "Bitta belgidan tekshirilgan maqomgacha",
  "how.t1": "Aholi xabar berdi", "how.d1": "Xaritaga nuqta qoʻydi va tanladi: suv, elektr yoki gaz. Tavsif va rasm qoʻshish ham mumkin.",
  "how.t2": "Qoʻshnilar tasdiqladi", "how.d2": "«Menda ham» tugmasini bosishdi. Har bir kishi bir marta hisoblanadi.",
  "how.t3": "Sunʼiy intellekt hududni topdi", "how.d3": "Yaqin atrofda uchta tasdiqlangan belgi toʻplanganda, sunʼiy intellekt ularni ehtimoliy oʻchirilish hududiga birlashtirdi.",
  "how.t4": "Yaqindagi aholi bilib oldi", "how.d4": "Atrofdagi telefonlarga bildirishnoma keldi. Radius va muammo turlarini har kim oʻzi tanlaydi.",
  "how.t5": "Xizmat tekshirdi", "how.d5": "Va rasmiy maqom berdi: avariya, rejali ishlar yoki bartaraf etildi. Buni faqat xizmat xodimi qiladi.",

  "demo.h2": "Oʻzingiz sinab koʻring", "demo.lead": "Nima oʻchganini tanlang va xaritani bosing.", "demo.what": "Nima boʻldi?",
  "demo.reset": "Tozalash", "demo.hint": "Istalgan joyni bosing",
  "demo.maplabel": "Namangan xarita-sxemasi. Nuqta qoʻyish uchun bosing. Klaviaturada: strelkalar nishonni suradi, Enter nuqta qoʻyadi.",
  "demo.note": "Namoyish, maʼlumotlar haqiqiy emas.", "demo.scheme": "Xarita shartli: mahallalar oʻz joyida, kvartallar chizilgan.",

  "f.h2": "Ilova hozir nimalarni qila oladi", "f.lead": "Ilova ekranlari yangi qorongʻi mavzuda, namoyish maʼlumotlari bilan. Yuklab olinadigan sinov versiyasida ranglar hozircha avvalgidek.",
  "f.t1": "Butun shahar uchun bitta xarita", "f.d1": "Suv, elektr va gaz. Faqat keragini qoldirish mumkin.", "f.a1": "Suv, elektr va gaz belgilari bor shahar xaritasi",
  "f.t2": "Bir necha bosishda belgi", "f.d2": "Nuqta, tur, tavsif, rasm. Rasmdagi joylashuv maʼlumotlari oʻchiriladi.", "f.a2": "Yangi belgi shakli: tur, tavsif va rasm",
  "f.t3": "«Menda ham»", "f.d3": "Qoʻshningiz muammosini tasdiqlang va izohlarda muhokama qiling.", "f.a3": "Belgi kartasi: tasdiqlar soni, sunʼiy intellekt xulosasi, «Menda ham» tugmasi va izohlar",
  "f.t4": "Yaqin atrof bildirishnomalari", "f.d4": "500 m dan 5 km gacha radius, uy va ish manzillari, tinch soatlar.", "f.a4": "Bildirishnoma sozlamalari: muammo turlari, radius, tinch soatlar va manzillar",
  "f.t5": "Xizmat paneli", "f.d5": "Tekshiruv kutayotgan hududlar va uchta tugma: avariya, rejali ishlar, bartaraf etildi.", "f.a5": "Xizmat paneli: hududlar roʻyxati, maqom tugmalari va xarita",
  "f.t6": "Hokimiyat uchun tahlil", "f.d6": "Mahallalar, bartaraf etish vaqti, signallarning issiqlik xaritasi, CSV yuklash. Suratdagi raqamlar namoyish uchun.", "f.a6": "Hokimiyat uchun tahlil: mahallalar boʻyicha oʻchirilishlar va bartaraf etish vaqti, namoyish maʼlumotlari",
  "f.x1": "Mahalla, koʻcha va uy boʻyicha qidiruv", "f.x2": "Qorongʻi va yorugʻ xarita, sunʼiy yoʻldosh", "f.x3": "Oʻzbek va rus tillari",
  "f.x4": "Internetsiz oxirgi maʼlumotlar koʻrinadi", "f.x5": "Yolgʻon belgilarga shikoyat", "f.x6": "Akkaunt va barcha maʼlumotlarni oʻchirish",

  "ai.h2": "Sunʼiy intellekt topadi. Inson hal qiladi.",
  "ai.yes": "Sunʼiy intellekt nima qiladi", "ai.y1": "Bir muammo haqidagi yaqin signallarni toʻplaydi", "ai.y2": "Ehtimoliy oʻchirilish hududini chizadi", "ai.y3": "Uni qisqa tasvirlaydi: mahallalar, aholi soni, radius",
  "ai.no": "Sunʼiy intellekt nima qilmaydi", "ai.n1": "Avariya eʼlon qilmaydi", "ai.n2": "Rasmiy maqom bermaydi", "ai.n3": "Avariya xizmatiga qoʻngʻiroq oʻrnini bosmaydi",
  "ai.rule": "Rasmiy maqomni faqat xizmat beradi",
  "ai.gas": "Gaz hidini sezyapsizmi? Avval 104 ga qoʻngʻiroq qiling, belgini keyin qoʻying.",

  "who.h2": "Kimga foydali",
  "who.t1": "Aholiga", "who.d1": "Muammo faqat sizdami yoki butun mahalladami va xizmat tekshirganmi, darhol koʻrinadi.", "who.g1": "Doim bepul",
  "who.t2": "Xizmatlarga", "who.d2": "Oʻnlab alohida shikoyat oʻrniga xaritada bitta hudud. Maqomni yaqindagi barcha aholi koʻradi.", "who.g2": "Panel tayyor",
  "who.t3": "Hokimiyatga", "who.d3": "Qayerda koʻproq oʻchiriladi va bartaraf etishni qancha kutishadi. Ism va manzillarsiz.", "who.g3": "Tahlil tayyor",
  "who.t4": "Biznesga", "who.d4": "API orqali oʻchirilishlar maʼlumoti va oʻz brendingiz ostidagi versiya.",

  "team.h2": "AltF4 jamoasi", "team.lead": "Loyiha «Sunʼiy intellekt va avtomatlashtirish» xakatonida yaratilgan, Sinergiya Oʻzbekiston, 2026-yil dekabr.",
  "team.i1": "KK", "team.n1": "Konstantin Korobkin", "team.r1": "Sardor",
  "team.i2": "AX", "team.n2": "Anvar Xodjimirzayev", "team.r2": "Dizayner",
  "team.i3": "AA", "team.n3": "Abror Abduraxmanov", "team.r3": "Dasturchi",
  "team.i4": "AM", "team.n4": "Abdulox Mukumdjonov", "team.r4": "Dasturchi",

  "faq.h2": "Savol va javoblar",
  "faq.q1": "Bu bepulmi?", "faq.a1": "Ha. Aholi uchun UtilityMap doim bepul.",
  "faq.q2": "Avariyani kim tasdiqlaydi?", "faq.a2": "Faqat xizmat. Qoʻshnilar muammo ularda ham borligini tasdiqlaydi, sunʼiy intellekt ehtimoliy hududni topadi, rasmiy maqomni esa xizmat xodimi beradi.",
  "faq.q3": "Joylashuv nima uchun kerak?", "faq.a3": "Xaritada qayerda ekaningizni koʻrsatish va yaqin atrofdagi oʻchirilishlar haqida xabar berish uchun. Bu ixtiyoriy: uy yoki ish manzilini saqlab qoʻysangiz ham boʻladi. Bildirishnomalar uchun taxminan 100 metr aniqlikdagi bitta oxirgi nuqta saqlanadi, harakatlar tarixi yoʻq.",
  "faq.q4": "Akkaunt kerakmi?", "faq.a4": "Xaritani akkauntsiz koʻrish mumkin. Belgi qoʻyish, tasdiqlash, izoh yozish va bildirishnoma olish uchun email orqali kiring.",
  "faq.q5": "APK qanday oʻrnatiladi?", "faq.a5": "Faylni yuklab oling, oching va Android soʻrasa, oʻrnatishga ruxsat bering.", "faq.a5l": "Uch qadamli yoʻriqnoma",
  "faq.q6": "iPhone uchun versiya bormi?", "faq.a6": "Hozircha yoʻq. Ilova faqat Android 7.0 va undan yangi versiyalarda ishlaydi.",

  "get.h2": "Mahallangizni xaritaga qoʻshing",
  "get.missing": "Fayl hali yuklanmagan. Birozdan keyin qayta kiring.",
  "get.ver": "Versiya", "get.size": "Hajmi", "get.sys": "Tizim",
  "get.qr": "Sahifani telefonda oching: kamerani qarating",
  "get.s1": "Faylni yuklab oling", "get.p1": "Yuqoridagi tugmani bosing. Brauzer UtilityMap.apk faylini yuklanmalarga saqlaydi.",
  "get.s2": "Oʻrnatishga ruxsat bering", "get.p2": "Faylni oching. Android soʻrasa, brauzerga ilovalarni oʻrnatishga ruxsat bering.",
  "get.s3": "«Oʻrnatish» tugmasini bosing", "get.p3": "Tayyor: UtilityMap belgisi ilovalar orasida paydo boʻladi.",
  "get.note": "Android Google Play’dan boʻlmagan har qanday ilova haqida ogohlantiradi. UtilityMap’ni faqat shu saytdan yuklab oling.",

  "foot.about": "Suv, elektr va gaz oʻchirilishlari xaritasi. Namangan, Oʻzbekiston.",
  "foot.contacts": "Aloqa", "foot.project": "Loyiha", "foot.privacy": "Maxfiylik siyosati", "foot.team": "AltF4 jamoasi",
  "foot.hack": "«Sunʼiy intellekt va avtomatlashtirish» xakatoni, Sinergiya Oʻzbekiston, 2026",
  "foot.osm": "Suratlardagi xarita va sxema asosi: © OpenStreetMap ishtirokchilari"
};

const KEY = "um-site-lang", RU = {}, subs = [];
const nodes = [...document.querySelectorAll("[data-i18n]")];
const attrs = [...document.querySelectorAll("[data-i18n-attr]")].flatMap(el => el.dataset.i18nAttr.split(";").map(p => { const [a, k] = p.split(":"); return {el, a, k}; }));
// русский оригинал запоминаем со страницы
nodes.forEach(el => RU[el.dataset.i18n] = el.textContent);
attrs.forEach(x => RU[x.k] ??= x.el.getAttribute(x.a));

const api = window.SITE_I18N = {
  lang: "ru",
  t: (k, p = {}) => (JS[api.lang][k] ?? JS.ru[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => p[n] ?? ""),
  onChange: fn => subs.push(fn),
  set(lang, save){
    api.lang = lang;
    if (save) try{ localStorage.setItem(KEY, lang); }catch(e){}
    const D = lang === "uz" ? UZ : RU;
    document.documentElement.lang = lang;
    nodes.forEach(el => { const v = D[el.dataset.i18n] ?? RU[el.dataset.i18n]; if (el.textContent !== v) el.textContent = v; });
    attrs.forEach(x => x.el.setAttribute(x.a, D[x.k] ?? RU[x.k]));
    document.querySelectorAll("[data-lang-btn]").forEach(b => b.setAttribute("aria-pressed", b.dataset.langBtn === lang));
    subs.forEach(fn => fn(lang));
  },
  start(){
    let l = null;
    try{ l = localStorage.getItem(KEY); }catch(e){}
    if (l !== "ru" && l !== "uz") l = /^uz/i.test(navigator.language || "") ? "uz" : "ru";
    api.set(l, false);
  },
  missing: () => [...new Set([...Object.keys(RU).filter(k => !(k in UZ)), ...Object.keys(JS.ru).filter(k => !(k in JS.uz))])]
};
})();

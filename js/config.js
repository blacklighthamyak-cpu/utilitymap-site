/* Настройки сайта. Всё, что может поменяться, лежит здесь.
   Пустая строка "" = данных пока нет: на сайте появится заметная заглушка. */
window.SITE_CONFIG = {
  // Адрес сайта после публикации, например "https://altf4.github.io/utilitymap/".
  // Нужен для QR-кода. Если пусто, QR строится по адресу, на котором открыт сайт.
  siteUrl: "https://blacklighthamyak-cpu.github.io/utilitymap-site/",

  apk: {
    url: "download/UtilityMap.apk", // путь к файлу или полная ссылка (например, на GitHub Releases)
    version: "2.0.0-test",
    sizeMb: 4.2,
    minAndroid: "7.0"
  },

  // Контакты. Показываются в подвале и в политике конфиденциальности.
  contacts: {
    email: "UtilityMapUz@gmail.com",
    phone: "+998 33 525 25 20",
    telegram: "https://t.me/VNOOMS"
  },

  // Соцсети. Пустые просто не показываются.
  social: {
    instagram: "",
    youtube: "",
    github: ""
  }
};

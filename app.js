const CACHE_VERSION = "20260526-4";
const DEFAULT_LANG = "ja";
const LOGO_PATH = "RQinn_Log_color.png?v=20260526-4";
const LANGUAGE_STORAGE_KEY = "rqinn-language";

const translations = {
  ja: {
    pageTitle: "RQinn合同会社 | Official Website",
    metaDescription: "RQinn合同会社のオフィシャルページ。会社概要、事業内容、連絡先をご案内します。",
    navAbout: "About",
    navBusiness: "Business",
    navContact: "Contact",
    languageLabel: "Language",
    languageOptionJa: "日本語",
    languageOptionEn: "English",
    heroTitle: "創遊の精神で、<br>楽しさをかたちに。",
    heroLead: "RQinn合同会社は、「創遊」の精神を大切にしながら、海外アナログゲームの翻訳や関連サービスを通じて新しい遊びの体験を届ける会社です。",
    heroButton: "会社概要を見る",
    heroCardTitle: "RQinn合同会社",
    aboutTitle: "会社概要",
    aboutMessageTitle: "RQinnについて",
    aboutMessageBody: "RQinnは「創遊」の精神を掲げ、楽しさをクリエイトするための活動を続けています。言葉や文化の壁を越えて、アナログゲームの魅力をより多くの人へ届けます。",
    fieldCompanyName: "商号",
    valueCompanyName: "ＲＱｉｎｎ合同会社",
    fieldEnglishName: "英語表記",
    fieldFounded: "設立日",
    valueFounded: "令和8年5月20日",
    fieldRepresentative: "代表社員",
    valueRepresentative: "桑島大蔵",
    fieldCapital: "資本金",
    valueCapital: "8万円",
    fieldOffice: "本社",
    valueOffice: "〒981-3117 宮城県仙台市泉区市名坂字野蔵1-6",
    fieldCorporateNumber: "法人番号",
    businessTitle: "主な事業",
    business1Title: "海外アナログゲームの翻訳",
    business1Body: "海外作品の世界観やルールの魅力を損なわず、日本語で自然に楽しめる翻訳を目指します。",
    business2Title: "関連物品・玩具の販売",
    business2Body: "ゲームに付帯する物品や玩具の販売を通じて、遊びの体験価値を広げます。",
    business3Title: "サービスの提供",
    business3Body: "遊びをもっと身近に、もっと豊かにするための周辺サービスも展開していきます。",
    contactTitle: "お問い合わせ",
    contactBody: "ご連絡はメールにて受け付けています。"
  },
  en: {
    pageTitle: "RQinn LLC | Official Website",
    metaDescription: "Official website of RQinn LLC. Learn about the company, business activities, and contact details.",
    navAbout: "About",
    navBusiness: "Business",
    navContact: "Contact",
    languageLabel: "Language",
    languageOptionJa: "Japanese",
    languageOptionEn: "English",
    heroTitle: "Creating joyful play,<br>shaping new experiences.",
    heroLead: "RQinn LLC is a company that values the spirit of creative play, delivering new experiences through translation of international analog games and related services.",
    heroButton: "View Company Profile",
    heroCardTitle: "RQinn LLC",
    aboutTitle: "Company Profile",
    aboutMessageTitle: "About RQinn",
    aboutMessageBody: "RQinn embraces the spirit of creative play and continues building experiences centered on enjoyment. We aim to bring the appeal of analog games to more people across language and cultural boundaries.",
    fieldCompanyName: "Company Name",
    valueCompanyName: "RQinn LLC",
    fieldEnglishName: "English Name",
    fieldFounded: "Founded",
    valueFounded: "May 20, 2026",
    fieldRepresentative: "Representative Member",
    valueRepresentative: "Taizou Kuwajima",
    fieldCapital: "Capital",
    valueCapital: "JPY 80,000",
    fieldOffice: "Head Office",
    valueOffice: "1-6 Nozo, Ichinazaka, Izumi-ku, Sendai, Miyagi 981-3117, Japan",
    fieldCorporateNumber: "Corporate Number",
    businessTitle: "Business",
    business1Title: "Translation of International Analog Games",
    business1Body: "We aim to preserve each title's worldbuilding and rules while making them feel natural and enjoyable in Japanese.",
    business2Title: "Sales of Related Goods and Toys",
    business2Body: "We expand the value of play by offering goods and toys that accompany game experiences.",
    business3Title: "Related Services",
    business3Body: "We continue developing supporting services that make play more accessible, familiar, and rewarding.",
    contactTitle: "Contact",
    contactBody: "Please contact us by email."
  }
};

function detectLanguage() {
  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if (saved && translations[saved]) {
    return saved;
  }

  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || DEFAULT_LANG];

  for (const candidate of candidates) {
    const normalized = String(candidate).toLowerCase();
    if (normalized.startsWith("ja")) {
      return "ja";
    }
    if (normalized.startsWith("en")) {
      return "en";
    }
  }

  return DEFAULT_LANG;
}

function applyTranslations(lang) {
  const copy = translations[lang] || translations[DEFAULT_LANG];

  document.documentElement.lang = lang;
  document.title = copy.pageTitle;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", copy.metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key && copy[key]) {
      node.textContent = copy[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((node) => {
    const key = node.getAttribute("data-i18n-html");
    if (key && copy[key]) {
      node.innerHTML = copy[key];
    }
  });

  const select = document.getElementById("language-select");
  if (select) {
    select.value = lang;
  }
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register(`sw.js?v=${CACHE_VERSION}`);
    registration.update();

    if (registration.waiting) {
      registration.waiting.postMessage({ type: "SKIP_WAITING" });
    }

    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      if (!worker) {
        return;
      }
      worker.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          worker.postMessage({ type: "SKIP_WAITING" });
        }
      });
    });

    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloaded) {
        return;
      }
      reloaded = true;
      window.location.reload();
    });
  } catch (error) {
    console.error("Service worker registration failed.", error);
  }
}

function applyAssets() {
  const logo = document.getElementById("hero-logo");
  if (logo) {
    logo.src = LOGO_PATH;
  }
}

function registerLanguageSwitcher(initialLang) {
  const select = document.getElementById("language-select");
  if (!select) {
    return;
  }

  select.value = initialLang;
  select.addEventListener("change", (event) => {
    const nextLang = event.target.value;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    applyTranslations(nextLang);
  });
}

const initialLang = detectLanguage();
applyTranslations(initialLang);
registerLanguageSwitcher(initialLang);
applyAssets();
registerServiceWorker();

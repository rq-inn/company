const CACHE_VERSION = "20261202-2";
const DEFAULT_LANG = "ja";
const LOGO_PATH = `COCORO_Logo_Collar_PNG.png?v=${CACHE_VERSION}`;
const LANGUAGE_STORAGE_KEY = "rqinn-language";

const translations = {
  ja: {
    pageTitle: "COCORO合同会社 | Official Website",
    metaDescription: "COCORO合同会社の公式サイト。会社概要、主な事業、取引銀行、連絡先を掲載しています。",
    navAbout: "会社概要",
    navBusiness: "事業内容",
    navContact: "連絡先",
    languageLabel: "Language",
    languageOptionJa: "日本語",
    languageOptionEn: "English",
    heroTitle: "「創遊」の精神で、<br>楽しさをクリエイトする。",
    heroLead: "COCOROは「創遊」の精神で、楽しさをクリエイトする会社です。",
    heroButton: "会社概要を見る",
    heroCardTitle: "COCORO合同会社",
    heroCardText: "Creating delight through play.",
    aboutTitle: "会社概要",
    aboutMessageTitle: "COCOROについて",
    aboutMessageBody: "COCOROは「創遊」の精神を大切にしながら、遊びの魅力をかたちにしていく会社です。海外アナログゲームの翻訳を軸に、関連する物品や玩具、サービスの提供を通じて新しい楽しさを届けます。",
    fieldCompanyName: "商号",
    valueCompanyName: "COCORO合同会社",
    fieldEnglishName: "英語表記",
    fieldFounded: "設立日",
    valueFounded: "令和8年5月20日",
    fieldRepresentative: "代表社員",
    valueRepresentative: "桑島大蔵",
    fieldCapital: "資本金",
    valueCapital: "150万円",
    fieldOffice: "本社",
    valueOffice: "〒981-3117 宮城県仙台市泉区市名坂字野蔵1-6",
    fieldCorporateNumber: "法人番号",
    fieldInvoice: "インボイス",
    valueInvoice: "T5370003007612",
    fieldBanks: "取引銀行",
    valueBanks: "三井住友銀行 / GMOあおぞらネット銀行",
    businessTitle: "主な事業",
    business1Title: "海外アナログゲームの翻訳",
    business1Body: "原作の魅力や遊び心を大切にしながら、日本語として自然で伝わりやすい翻訳を行います。",
    business2Title: "ゲームに付帯する物品・玩具の販売",
    business2Body: "ゲーム体験をより豊かにする関連アイテムや玩具を取り扱い、遊びの価値を広げます。",
    business3Title: "サービスの提供",
    business3Body: "遊びをもっと身近に、もっと楽しくするためのサービスを企画・提供していきます。",
    contactTitle: "連絡先",
    contactBody: "お問い合わせはメールにてお願いいたします。"
  },
  en: {
    pageTitle: "COCORO LLC | Official Website",
    metaDescription: "Official website of COCORO LLC, featuring company information, business activities, banking information, and contact details.",
    navAbout: "Company",
    navBusiness: "Business",
    navContact: "Contact",
    languageLabel: "Language",
    languageOptionJa: "Japanese",
    languageOptionEn: "English",
    heroTitle: "Creating delight<br>through the spirit of play.",
    heroLead: "COCORO is a company that creates delight through the spirit of creative play.",
    heroButton: "View Company Profile",
    heroCardTitle: "COCORO LLC",
    heroCardText: "Creating delight through play.",
    aboutTitle: "Company Profile",
    aboutMessageTitle: "About COCORO",
    aboutMessageBody: "COCORO values the spirit of creative play. Centered on translating overseas analog games, we deliver new enjoyment through related goods, toys, and services.",
    fieldCompanyName: "Company Name",
    valueCompanyName: "COCORO LLC",
    fieldEnglishName: "English Name",
    fieldFounded: "Founded",
    valueFounded: "May 20, 2026",
    fieldRepresentative: "Representative Member",
    valueRepresentative: "Taizo Kuwajima",
    fieldCapital: "Capital",
    valueCapital: "JPY 1,500,000",
    fieldOffice: "Head Office",
    valueOffice: "1-6 Nozo, Aza, Ichinazaka, Izumi-ku, Sendai, Miyagi 981-3117, Japan",
    fieldCorporateNumber: "Corporate Number",
    fieldInvoice: "Invoice Registration Number",
    valueInvoice: "T5370003007612",
    fieldBanks: "Banks",
    valueBanks: "Sumitomo Mitsui Banking Corporation / GMO Aozora Net Bank",
    businessTitle: "Main Business",
    business1Title: "Translation of Overseas Analog Games",
    business1Body: "We provide translations that preserve each game's original appeal and playful spirit while reading naturally in Japanese.",
    business2Title: "Sales of Related Goods and Toys",
    business2Body: "We offer related items and toys that enrich the game experience and expand the value of play.",
    business3Title: "Service Offerings",
    business3Body: "We plan and provide services that make play more familiar, enjoyable, and accessible.",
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

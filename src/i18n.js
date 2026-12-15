// Arabic lives in the HTML (the default, and what search engines index). English is swapped in.
const en = {
  skip: "Skip to content",
  brandHome: "Erwina, home",
  brandName: "Erwina",
  navLabel: "Sections",
  navSizes: "Sizes",
  navShops: "For shops",
  navGallon: "Gallon",
  navOrder: "Contact",
  ctaOrderNow: "Order now",
  heroTitle: "From Shabramant<br />to your shop shelf",
  heroLede:
    "Erwina is bottled drinking water in four sizes, from 330 ml to the 18.9 L gallon. Our own vans bring it straight to your shop, and gallons are swapped full for empty.",
  ctaShop: "Order for your shop",
  ctaHome: "A gallon for home",
  posterAlt: "Erwina 600 ml bottle",
  dragHint: "Drag to turn",
  sizesTitle: "Four sizes<br />on one ruler",
  sizesLede: "Each bottle is drawn at its true size next to the others. The three small ones are sold by the case; the gallon comes back.",
  v330: "330",
  v600: "600",
  v1500: "1.5",
  v189: "18.9",
  ml: "ml",
  l: "L",
  byCase: "By the case",
  returnable: "Returnable gallon",
  use330: "For the fridge by the till, school bags and short trips.",
  use600: "The bottle in your hand all day, at work and on the commute.",
  use1500: "For the family table and the office fridge.",
  use189: "For the water dispenser at home or in the office.",
  alt330: "Erwina 330 ml bottle",
  alt600: "Erwina 600 ml bottle",
  alt1500: "Erwina 1.5 L bottle",
  alt189: "Erwina 18.9 L gallon",
  renderNote: "Images are illustrative 3D renders at approximate dimensions.",
  ruleTitle: "The same sizes, by volume",
  factA: "One gallon",
  factNum: "= 57",
  factB: "bottles of 330 ml, and a bit more.",
  shopsTitle: "The van comes to you",
  shopsLede:
    "Erwina doesn't wait for a wholesaler. Company vans leave the distribution centre in Shabramant, and each van runs a fixed route past the shops along it.",
  stop1Title: "Morning in Shabramant",
  stop1Body: "The van is loaded at the warehouse with the cases and gallons its route needs.",
  stop2Title: "On the route",
  stop2Body: "The rep calls on shop after shop, with the same van and the same face.",
  stop3Title: "At your door",
  stop3Body: "You take the cases in hand and swap your customers' empty gallons for full ones.",
  shopsAsk: "Want your shop on the route?",
  ctaJoinRoute: "Message us on WhatsApp",
  gEmpty: "Empty",
  gFull: "Full",
  gallonTitle: "A gallon that comes back.<br />Swap empty for full",
  gallonLede: "The 18.9 L gallon for the dispenser at home or in the office. When it runs out you don't throw it away: the rep takes the empty and leaves you a full one.",
  gk1: "Size",
  gv1: "18.9 L",
  gk2: "Sold",
  gv2: "By the unit",
  gk3: "The empty",
  gv3: "Goes back to the rep",
  ctaGallon: "Order a gallon",
  orderTitle: "Put Erwina<br />on your shelf",
  orderLede: "Tell us your shop's name and area, or your home address if you want a gallon, and we'll arrange the nearest van with you.",
  ctaWhatsapp: "WhatsApp",
  placeholderNote: "Placeholder number until the company number is added. The buttons are not live yet.",
  footWhere: "Shabramant distribution centre, Giza, Egypt",
  footCopy: "© 2026 Erwina",
};

const meta = {
  ar: {
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
  },
  en: {
    title: "Erwina | Bottled drinking water, from Shabramant to your shop",
    description:
      "Erwina bottled drinking water in four sizes: 330 ml, 600 ml, 1.5 L and the 18.9 L gallon. Delivered by company vans from the Shabramant distribution centre to shops and homes.",
  },
};

const ar = {};
const arAttr = new Map();

function snapshotArabic() {
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const k = el.dataset.i18n;
    if (!(k in ar)) ar[k] = el.innerHTML;
  }
  for (const el of document.querySelectorAll("[data-i18n-attr]")) {
    arAttr.set(el, parseAttr(el).map(([a]) => [a, el.getAttribute(a)]));
  }
}

function parseAttr(el) {
  return el.dataset.i18nAttr.split(";").map((pair) => pair.split(":"));
}

export function applyLang(lang) {
  const isEn = lang === "en";
  const dict = isEn ? en : ar;
  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const v = dict[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  }
  for (const el of document.querySelectorAll("[data-i18n-attr]")) {
    if (isEn) for (const [attr, key] of parseAttr(el)) el.setAttribute(attr, en[key]);
    else for (const [attr, val] of arAttr.get(el)) el.setAttribute(attr, val);
  }
  document.title = meta[lang].title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta[lang].description);
  for (const b of document.querySelectorAll("[data-lang-toggle]")) {
    b.lang = isEn ? "ar" : "en";
    b.textContent = isEn ? (b.classList.contains("lang-foot") ? "العربية" : "عربي") : b.classList.contains("lang-foot") ? "English" : "EN";
    b.setAttribute("aria-label", isEn ? "التبديل إلى العربية" : "Switch to English");
  }
  try {
    localStorage.setItem("erwina-lang", lang);
  } catch {}
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function initI18n() {
  snapshotArabic();
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try {
    saved = localStorage.getItem("erwina-lang");
  } catch {}
  const lang = fromUrl === "en" || fromUrl === "ar" ? fromUrl : saved === "en" ? "en" : "ar";
  if (lang === "en") applyLang("en");
  for (const b of document.querySelectorAll("[data-lang-toggle]")) {
    b.addEventListener("click", () => applyLang(document.documentElement.lang === "en" ? "ar" : "en"));
  }
}

export function currentLang() {
  return document.documentElement.lang === "en" ? "en" : "ar";
}

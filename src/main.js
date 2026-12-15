import "@fontsource/reem-kufi/500.css";
import "@fontsource/reem-kufi/700.css";
import "@fontsource-variable/alexandria";
import "./styles.css";
import { CONTACT } from "./contact.js";
import { currentLang, initI18n } from "./i18n.js";

initI18n();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const fmtLabel = (n) => new Intl.NumberFormat(currentLang() === "en" ? "en" : "ar-EG", { maximumFractionDigits: 2 }).format(n);

// ---------- 3D hero bottle (loaded after first paint; the poster is the LCP image) ----------
const host = document.querySelector("[data-bottle-host]");
async function startBottle() {
  const lowPower =
    matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  try {
    const [{ mountBottle }, { drawLabel, loadImage }] = await Promise.all([import("./bottle.js"), import("./label.js")]);
    await Promise.all([document.fonts.load('700 40px "Reem Kufi"'), document.fonts.load('600 40px "Alexandria Variable"')]);
    const logo = await loadImage("./erwina-logo.jpg");
    const label = drawLabel(logo, { volume: "٦٠٠ مل", aspect: (2 * Math.PI * 0.315) / 0.76 });
    const ctl = mountBottle(host, { labelCanvas: label, reducedMotion, lowPower });
    if (!ctl) return;
    requestAnimationFrame(() => host.classList.add("is-live"));
  } catch (err) {
    // No WebGL or a failed chunk: the poster stays, which is the designed fallback.
    console.warn("3D bottle unavailable:", err);
  }
}
if ("requestIdleCallback" in window) requestIdleCallback(startBottle, { timeout: 1200 });
else setTimeout(startBottle, 300);

// ---------- Scroll: the waterline rises; the edge gauge reads the size you've reached ----------
const hero = document.querySelector(".hero");
const gauge = document.querySelector(".gauge");
const gaugeNum = document.querySelector(".gauge-num");
const units = [...document.querySelectorAll(".unit[data-mark]")];
const POS = [0.22, 0.44, 0.66, 1]; // segmented scale: equal steps per size, not linear litres
let anchors = [];
function measureAnchors() {
  const docY = (el) => el.getBoundingClientRect().top + scrollY;
  const stacked = units.length > 1 && Math.abs(docY(units[0]) - docY(units[1])) > 40;
  const mid = innerHeight * 0.55;
  if (stacked) {
    anchors = units.map((u, i) => ({ y: docY(u) + u.offsetHeight * 0.6 - mid, pos: POS[i], mark: u.dataset.mark }));
  } else {
    // Side by side: read the marks across the lineup, one per quarter of its height.
    const lineup = document.querySelector(".lineup");
    const top = docY(lineup);
    const h = lineup.offsetHeight;
    anchors = units.map((u, i) => ({ y: top + h * (0.25 + i * 0.22) - mid, pos: POS[i], mark: u.dataset.mark }));
  }
}
function volumeLabel(mark) {
  const v = parseFloat(mark);
  const en = currentLang() === "en";
  const nf = new Intl.NumberFormat(en ? "en" : "ar-EG", { maximumFractionDigits: 1 });
  return v < 1 ? `${nf.format(v * 1000)} ${en ? "ml" : "مل"}` : `${nf.format(v)} ${en ? "L" : "لتر"}`;
}
let lastMark = null;
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const y = scrollY;
    const rise = Math.min(1, Math.max(0, y / (hero.offsetHeight * 0.85)));
    hero.style.setProperty("--rise", rise.toFixed(4));
    root.classList.toggle("is-scrolled", y > 8);

    let p = 0;
    let reached = null;
    let prev = { y: 0, pos: 0 };
    for (const a of anchors) {
      if (y >= a.y) {
        p = a.pos;
        reached = a.mark;
        prev = a;
        continue;
      }
      p = prev.pos + (a.pos - prev.pos) * Math.max(0, (y - prev.y) / Math.max(1, a.y - prev.y));
      break;
    }
    gauge.style.setProperty("--p", p.toFixed(4));
    if (reached !== lastMark) {
      lastMark = reached;
      const reachedV = reached ? parseFloat(reached) : -1;
      for (const el of document.querySelectorAll("[data-mark]")) {
        el.classList.toggle("is-lit", parseFloat(el.dataset.mark) <= reachedV);
        el.classList.toggle("is-current", el.dataset.mark === reached);
      }
      gaugeNum.textContent = reached ? volumeLabel(reached) : currentLang() === "en" ? "0" : "٠";
    }
  });
}
function remeasure() {
  measureAnchors();
  lastMark = undefined;
  onScroll();
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", remeasure, { passive: true });
addEventListener("load", remeasure);
document.addEventListener("langchange", remeasure);
remeasure();

// ---------- Contact: inert until the real number is configured in src/contact.js ----------
for (const a of document.querySelectorAll("[data-contact]")) {
  const kind = a.dataset.contact;
  const ready = kind === "whatsapp" ? CONTACT.whatsapp : CONTACT.phone;
  if (ready) {
    a.href = kind === "whatsapp" ? `https://wa.me/${CONTACT.whatsapp}` : `tel:${CONTACT.phone}`;
    if (kind === "whatsapp") {
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.removeAttribute("role");
    a.removeAttribute("aria-disabled");
    a.removeAttribute("tabindex");
    a.removeAttribute("aria-describedby");
  } else {
    const nudge = (e) => {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      const note = document.getElementById("placeholder-note");
      note.classList.remove("is-nudged");
      void note.offsetWidth;
      note.classList.add("is-nudged");
    };
    a.addEventListener("click", nudge);
    a.addEventListener("keydown", nudge);
  }
}
if (CONTACT.display) {
  for (const el of document.querySelectorAll("[data-contact-label]")) el.textContent = CONTACT.display;
  document.getElementById("placeholder-note")?.remove();
}

// ---------- Volume rule labels (true proportion, 0–19 L) ----------
function paintRule() {
  for (const m of document.querySelectorAll(".vmark")) {
    const at = parseFloat(m.style.getPropertyValue("--at"));
    const isMl = at < 1;
    const n = isMl ? at * 1000 : at;
    m.dataset.label = `${fmtLabel(n)} ${currentLang() === "en" ? (isMl ? "ml" : "L") : isMl ? "مل" : "لتر"}`;
  }
  const scale = document.querySelector(".vrule-scale");
  scale.innerHTML = "";
  for (let i = 0; i <= 19; i += 1) {
    const s = document.createElement("span");
    s.style.setProperty("--at", i);
    if (i % 5 === 0) s.textContent = fmtLabel(i);
    scale.append(s);
  }
  for (const b of document.querySelectorAll(".gauge-mark b")) {
    const v = parseFloat(b.parentElement.dataset.mark);
    b.textContent = fmtLabel(v < 1 ? v * 1000 : v);
  }
}
paintRule();
document.addEventListener("langchange", paintRule);

// ---------- One authored reveal: the bottles surface, and the rule fills ----------
if (!reducedMotion && "IntersectionObserver" in window) {
  const lineup = document.querySelector(".lineup");
  const rule = document.querySelector(".vrule");
  lineup.classList.add("pre-surface");
  rule.classList.add("pre-fill");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -15% 0px" },
  );
  io.observe(lineup);
  io.observe(rule);
}

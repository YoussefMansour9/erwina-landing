import "@fontsource/reem-kufi/500.css";
import "@fontsource/reem-kufi/700.css";
import "@fontsource-variable/alexandria";
import "./styles.css";
import { currentLang, initI18n } from "./i18n.js";

initI18n();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const fmt = () => new Intl.NumberFormat(currentLang() === "en" ? "en" : "ar-EG", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmtLabel = (n) => new Intl.NumberFormat(currentLang() === "en" ? "en" : "ar-EG", { maximumFractionDigits: 2 }).format(n);

// ---------- 3D hero bottle (loaded after first paint; the poster is the LCP image) ----------
const host = document.querySelector("[data-bottle-host]");
async function startBottle() {
  const lowPower =
    matchMedia("(max-width: 760px)").matches || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  try {
    const [{ mountBottle }, { drawLabel, loadImage }] = await Promise.all([import("./bottle.js"), import("./label.js")]);
    await Promise.all([document.fonts.load('700 40px "Reem Kufi"'), document.fonts.load('600 40px "Alexandria Variable"')]);
    const logo = await loadImage("/erwina-logo.jpg");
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

// ---------- Scroll: the waterline rises, the page gauge reads litres ----------
const hero = document.querySelector(".hero");
const gaugeFill = document.querySelector(".gauge-fill");
const gaugeNum = document.querySelector(".gauge-num");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const y = scrollY;
    const heroH = hero.offsetHeight;
    const rise = Math.min(1, Math.max(0, y / (heroH * 0.85)));
    hero.style.setProperty("--rise", rise.toFixed(4));
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = Math.min(1, Math.max(0, y / max));
    gaugeFill.style.transform = `scaleY(${p.toFixed(4)})`;
    gaugeNum.textContent = fmt().format(p * 18.9);
    root.classList.toggle("is-scrolled", y > 8);
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll, { passive: true });
onScroll();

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
  onScroll();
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

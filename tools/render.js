// Dev tool: renders each Erwina bottle to a transparent PNG at true relative scale and posts it to the dev server.
import "@fontsource/reem-kufi/700.css";
import "@fontsource-variable/alexandria";
import { Color, DirectionalLight, Group, OrthographicCamera } from "three";
import { buildBottle, createRenderer, createStage, SHAPES } from "../src/bottle.js";
import { drawLabel, loadImage } from "../src/label.js";

const PX_PER_UNIT = 300;
const only = new URLSearchParams(location.search).get("only")?.split(","); // shared scale, so renders keep true relative size
const status = document.getElementById("status");

async function render(kind, file, { volume, yaw = -0.35, level, labelAspect, ppu = PX_PER_UNIT, ground = null, empty = false }) {
  const s = SHAPES[kind];
  const shape = level != null ? { ...s, level } : s;
  const restore = SHAPES[kind];
  SHAPES[kind] = shape;
  const logo = await loadImage("/erwina-logo.jpg");
  const circumference = 2 * Math.PI * s.R;
  const labelH = s.label[1] - s.label[0];
  const label = drawLabel(logo, { volume, aspect: labelAspect ?? circumference / labelH });
  const bottle = buildBottle(kind, { labelCanvas: label, capColor: "#1ba39c", seg: 160, glass: !!ground, empty });
  if (only && !only.includes(file)) return;
  SHAPES[kind] = restore;
  const h = bottle.userData.height;
  const w = s.R * 2;
  const pad = 0.06;
  const W = Math.ceil((w + pad * 2) * ppu);
  const H = Math.ceil((h + pad * 2) * ppu);
  const renderer = createRenderer({ preserve: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H);
  if (ground) renderer.setClearColor(new Color(ground), 1);
  const scene = createStage(renderer);
  if (ground) {
    // Rim lights from behind so the PET edges catch light against the dark ground.
    for (const x of [-4, 4]) {
      const rim = new DirectionalLight(0xffffff, 2.2);
      rim.position.set(x, 3, -2.5);
      scene.add(rim);
    }
  }
  const pivot = new Group();
  pivot.add(bottle);
  pivot.rotation.y = yaw;
  scene.add(pivot);
  const cam = new OrthographicCamera(-(w / 2 + pad), w / 2 + pad, h + pad, -pad, -20, 20);
  cam.position.set(0, 0, 10);
  renderer.render(scene, cam);
  renderer.render(scene, cam);
  const blob = await new Promise((r) => renderer.domElement.toBlob(r, "image/png"));
  await fetch(`/__save?name=${encodeURIComponent(file)}`, { method: "POST", body: blob });
  renderer.dispose();
  status.textContent += ` ${file}`;
}

if (!new URLSearchParams(location.search).has("go")) {
  status.textContent = "Add ?go to the URL to render and overwrite public/products/*.png";
  throw new Error("render not requested");
}
await document.fonts.load('700 40px "Reem Kufi"');
await document.fonts.load('600 40px "Alexandria Variable"');
const DEEP = "#0b5f66"; // .sizes ground
const ABYSS = "#062f34"; // .gallon ground
await render("b330", "products/b330.png", { volume: "٣٣٠ مل", ground: DEEP });
await render("b600", "products/b600.png", { volume: "٦٠٠ مل", ground: DEEP });
await render("b1500", "products/b1500.png", { volume: "١٫٥ لتر", ground: DEEP });
await render("g189", "products/g189.png", { volume: "١٨٫٩ لتر", yaw: -0.2, ground: DEEP });
await render("g189", "products/gallon-full.png", { volume: "١٨٫٩ لتر", yaw: -0.2, ground: ABYSS });
await render("g189", "products/gallon-empty.png", { volume: "١٨٫٩ لتر", yaw: 0.5, ground: ABYSS, empty: true });
await render("b600", "bottle-poster.png", { volume: "٦٠٠ مل", yaw: -0.3, ppu: 640 });
status.textContent = "done:" + status.textContent;

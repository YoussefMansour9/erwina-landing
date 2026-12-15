import {
  ACESFilmicToneMapping,
  BackSide,
  DoubleSide,
  FrontSide,
  CanvasTexture,
  CircleGeometry,
  Clock,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Bottle shapes, in scene units where 1 unit ≈ 10.5 cm. Dimensions are typical for each
 * bottle class, so the four renders stand at true relative scale; they are illustrations,
 * not Erwina's measured tooling.
 */
export const SHAPES = {
  b330: { R: 0.29, bodyTop: 0.96, shoulderTop: 1.44, neckR: 0.135, neckTop: 1.53, capH: 0.19, ribs: [0.16, 0.24, 1.0], label: [0.3, 0.92], level: 1.36, tint: "#ffffff" },
  b600: { R: 0.315, bodyTop: 1.32, shoulderTop: 1.9, neckR: 0.135, neckTop: 2.0, capH: 0.19, ribs: [0.18, 0.27, 0.36, 1.36, 1.43], label: [0.48, 1.24], level: 1.8, tint: "#ffffff" },
  b1500: { R: 0.42, bodyTop: 2.0, shoulderTop: 2.72, neckR: 0.135, neckTop: 2.84, capH: 0.19, ribs: [0.22, 0.33, 0.44, 0.55, 2.05, 2.13], label: [0.78, 1.86], level: 2.55, tint: "#ffffff" },
  g189: { R: 1.29, bodyTop: 3.55, shoulderTop: 4.25, neckR: 0.27, neckTop: 4.48, capH: 0.2, ribs: [0.55, 1.75, 2.95], ribDepth: 0.06, ribW: 0.16, label: [2.05, 2.75], level: 4.2, tint: "#a9dcf3", gallon: true },
};

function profile(s, shrink = 0) {
  const p = [];
  const R = s.R - shrink;
  const push = (x, y) => p.push(new Vector2(Math.max(0, x), y));
  const ribD = s.ribDepth ?? 0.016;
  const ribW = s.ribW ?? 0.045;
  push(0, 0.05);
  push(R * 0.45, 0.02);
  push(R * 0.8, 0);
  push(R * 0.95, 0.025);
  push(R, 0.09);
  for (const y of s.ribs) {
    push(R, y);
    push(R - ribD, y + ribW / 2);
    push(R, y + ribW);
  }
  push(R, s.bodyTop);
  for (let i = 1; i <= 16; i++) {
    const t = i / 16;
    const e = 0.5 - 0.5 * Math.cos(Math.PI * t);
    push(MathUtils.lerp(R, s.neckR - shrink, e), MathUtils.lerp(s.bodyTop, s.shoulderTop, t));
  }
  const n = s.neckR - shrink;
  const ringY = s.shoulderTop + (s.neckTop - s.shoulderTop) * 0.35;
  push(n, ringY);
  push(n + 0.05, ringY + 0.005);
  push(n + 0.05, ringY + 0.022);
  push(n, ringY + 0.028);
  push(n, s.neckTop);
  push(0, s.neckTop);
  return p;
}

function capGeometry(r, h, segments) {
  const geo = new CylinderGeometry(r, r * 1.02, h, segments, 1, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    if (Math.hypot(x, z) > r * 0.9) {
      const k = 1 + 0.03 * Math.max(0, Math.cos(Math.atan2(z, x) * 32));
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Renders for an opaque, known ground (the product sections): real transmission so the bottle
 * refracts the deep-teal ground and reads as clear PET and water, not frosted plastic.
 */
function buildGlass(g, s, { labelCanvas, capColor, seg, empty }) {
  const pet = new MeshPhysicalMaterial({
    color: new Color(s.gallon ? "#d9f2fc" : "#ffffff"),
    roughness: 0.02,
    metalness: 0,
    transmission: 1,
    thickness: s.gallon ? 0.08 : 0.04,
    ior: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    specularIntensity: 1,
    envMapIntensity: 2.4,
    side: DoubleSide,
    transparent: true,
    depthWrite: false, // let the water layer inside draw through the PET
  });
  g.add(new Mesh(new LatheGeometry(profile(s), seg), pet));
  if (!empty) {
    // Transmissive objects cannot see each other, so the water is a tinted layer drawn after the PET.
    const water = new MeshPhysicalMaterial({
      color: new Color("#47bfee"),
      roughness: 0.04,
      metalness: 0,
      envMapIntensity: 1.1,
      transparent: true,
      opacity: s.gallon ? 0.4 : 0.36,
      depthWrite: false,
    });
    const wp = profile(s, s.gallon ? 0.03 : 0.012).filter((v) => v.x > 0 && v.y > 0.04 && v.y <= s.level);
    const topR = wp[wp.length - 1].x;
    wp.unshift(new Vector2(0, 0.06));
    wp.push(new Vector2(0, s.level));
    g.add(new Mesh(new LatheGeometry(wp, seg), water));
    const top = new Mesh(new CircleGeometry(topR, seg), water);
    top.rotation.x = -Math.PI / 2;
    top.position.y = s.level;
    g.add(top);
  }
  addLabelAndCap(g, s, { labelCanvas, capColor, seg });
  return g;
}

function addLabelAndCap(g, s, { labelCanvas, capColor, seg, lowPower = false }) {
  if (labelCanvas) {
    const tex = new CanvasTexture(labelCanvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
    const [y0, y1] = s.label;
    const label = new Mesh(
      new CylinderGeometry(s.R + 0.004, s.R + 0.004, y1 - y0, seg, 1, true),
      new MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: new Color("#ffffff"),
        emissiveIntensity: 0.42,
        roughness: 0.45,
        metalness: 0,
        envMapIntensity: 0.5,
        toneMapped: false,
      }),
    );
    label.position.y = (y0 + y1) / 2;
    // Canvas centre (the logo panel) faces +z.
    label.rotation.y = Math.PI;
    g.add(label);
    g.userData.labelTexture = tex;
  }
  const capMat = new MeshPhysicalMaterial({ color: new Color(capColor), roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const capR = s.neckR + 0.045;
  const cap = new Mesh(capGeometry(capR, s.capH, lowPower ? 96 : 192), capMat);
  cap.position.y = s.neckTop - 0.06 + s.capH / 2;
  g.add(cap);
  const capTop = new Mesh(new CircleGeometry(capR, 48), capMat);
  capTop.rotation.x = -Math.PI / 2;
  capTop.position.y = s.neckTop - 0.06 + s.capH + 0.0005;
  g.add(capTop);
  const tamper = new Mesh(new TorusGeometry(capR - 0.005, 0.011, 8, 64), capMat);
  tamper.rotation.x = Math.PI / 2;
  tamper.position.y = s.neckTop - 0.07;
  g.add(tamper);
  g.userData.height = s.neckTop - 0.06 + s.capH;
}

/** Build one bottle as a Group with its base at y = 0. */
export function buildBottle(kind, { labelCanvas, capColor = "#1ba39c", lowPower = false, seg = 112, glass = false, empty = false } = {}) {
  const s = SHAPES[kind];
  const g = new Group();
  if (glass && !empty) return buildGlass(g, s, { labelCanvas, capColor, seg, empty });
  // Alpha-blended PET rather than transmission: the canvas is transparent, so the page itself
  // (air above, sea below) must show through the bottle.
  const shellGeo = new LatheGeometry(profile(s), seg);
  const petOpts = {
    color: new Color(s.gallon ? "#7ccbee" : "#e8f7fc"),
    roughness: 0.06,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.8,
    transparent: true,
    depthWrite: false,
  };
  const petBack = new Mesh(shellGeo, new MeshPhysicalMaterial({ ...petOpts, side: BackSide, opacity: s.gallon ? 0.12 : 0.1 }));
  const petFront = new Mesh(shellGeo, new MeshPhysicalMaterial({ ...petOpts, side: FrontSide, opacity: s.gallon ? 0.2 : 0.16 }));
  petBack.renderOrder = 0;
  petFront.renderOrder = 3;
  g.add(petBack, petFront);

  if (empty) {
    addLabelAndCap(g, s, { labelCanvas, capColor, seg, lowPower });
    return g;
  }
  const water = new MeshPhysicalMaterial({
    color: new Color(s.gallon ? "#4fb6e3" : "#7fd2f0"),
    roughness: 0.03,
    metalness: 0,
    envMapIntensity: 1.2,
    transparent: true,
    opacity: s.gallon ? 0.3 : 0.26,
    depthWrite: false,
  });
  const wp = profile(s, s.gallon ? 0.03 : 0.012).filter((v) => v.x > 0 && v.y > 0.04 && v.y <= s.level);
  const topR = wp[wp.length - 1].x;
  wp.unshift(new Vector2(0, 0.06));
  wp.push(new Vector2(0, s.level));
  const waterBody = new Mesh(new LatheGeometry(wp, seg), water);
  waterBody.renderOrder = 1;
  g.add(waterBody);
  const top = new Mesh(new CircleGeometry(topR, seg), water);
  top.rotation.x = -Math.PI / 2;
  top.position.y = s.level;
  top.renderOrder = 2;
  g.add(top);

  addLabelAndCap(g, s, { labelCanvas, capColor, seg, lowPower });
  return g;
}

export function createStage(renderer) {
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 4);
  scene.add(key);
  const rim = new DirectionalLight(new Color("#bfe9ff"), 1.3);
  rim.position.set(3, 2, -3);
  scene.add(rim);
  return scene;
}

export function createRenderer({ lowPower = false, preserve = false } = {}) {
  const renderer = new WebGLRenderer({ antialias: !lowPower, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: preserve });
  if (!renderer.getContext()) throw new Error("no webgl");
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  return renderer;
}

/**
 * Mount the interactive hero bottle into `host`. Returns a controller, or null when WebGL is unavailable.
 */
export function mountBottle(host, { labelCanvas, capColor, reducedMotion = false, lowPower = false } = {}) {
  let renderer;
  try {
    renderer = createRenderer({ lowPower });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  const stage = document.createElement("div");
  stage.className = "bottle-stage";
  stage.appendChild(renderer.domElement);
  host.appendChild(stage);

  const scene = createStage(renderer);
  const camera = new PerspectiveCamera(26, 1, 0.1, 50);
  const bottle = buildBottle("b600", { labelCanvas, capColor, lowPower, seg: lowPower ? 72 : 128 });
  const pivot = new Group();
  bottle.position.y = -bottle.userData.height / 2;
  pivot.add(bottle);
  pivot.rotation.z = -0.07;
  scene.add(pivot);

  const state = { yaw: -0.3, pitch: 0.05, targetYaw: -0.3, targetPitch: 0.05, spin: 0, vel: 0, dragging: false, lastX: 0 };
  const onPointerMove = (e) => {
    if (state.dragging) {
      const dx = e.clientX - state.lastX;
      state.spin += dx * 0.012;
      state.vel = dx * 0.6;
      state.lastX = e.clientX;
      return;
    }
    if (e.pointerType === "touch") return;
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    state.targetYaw = nx * 1.1;
    state.targetPitch = ny * 0.3 + 0.04;
  };
  const onPointerDown = (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    host.setPointerCapture?.(e.pointerId);
    host.classList.add("is-grabbing");
    kick();
  };
  const onPointerUp = () => {
    state.dragging = false;
    host.classList.remove("is-grabbing");
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  host.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);

  function resize() {
    const w = stage.clientWidth || 1;
    const h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const fitH = bottle.userData.height * 1.12;
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0.08, Math.max(fitH / 2 / tan, (0.9 / camera.aspect) / tan));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  const clock = new Clock();
  let raf = 0;
  let visible = true;
  const spinSpeed = reducedMotion ? 0 : 0.2;
  function frame() {
    raf = 0;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (!state.dragging) {
      state.spin += dt * (spinSpeed + state.vel);
      state.vel = MathUtils.damp(state.vel, 0, 2.5, dt);
    }
    state.yaw = MathUtils.damp(state.yaw, state.targetYaw, 3.5, dt);
    state.pitch = MathUtils.damp(state.pitch, state.targetPitch, 3.5, dt);
    pivot.rotation.y = state.yaw + state.spin;
    pivot.rotation.x = state.pitch;
    pivot.position.y = reducedMotion ? 0 : Math.sin(t * 1.05) * 0.03;
    renderer.render(scene, camera);
    const settling = Math.abs(state.vel) > 0.001 || Math.abs(state.yaw - state.targetYaw) > 0.001 || state.dragging;
    if (visible && !document.hidden && (!reducedMotion || settling)) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf) {
      clock.getDelta();
      raf = requestAnimationFrame(frame);
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick();
  });
  io.observe(host);
  const onVis = () => !document.hidden && kick();
  document.addEventListener("visibilitychange", onVis);
  // Reduced motion: no autonomous spin or bob, but the bottle still answers the pointer and drags.
  const onMoveKick = () => kick();
  window.addEventListener("pointermove", onMoveKick, { passive: true });
  kick();

  return {
    canvas: renderer.domElement,
    refreshLabel() {
      bottle.userData.labelTexture.needsUpdate = true;
      kick();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", onMoveKick);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
    },
  };
}

/**
 * Draws the wrap-around bottle label. The logo panel sits in the canvas centre (faces the
 * viewer); the back carries the Kufic wordmark and the volume, framed by gauge ticks.
 */
export const INK = {
  teal: "#1ba39c",
  deep: "#0b5f66",
  magenta: "#a0308f",
  blue: "#3fb4de",
  air: "#eef4f3",
  night: "#0a2428",
};

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function drawLabel(logo, { volume = "٦٠٠ مل", width = 2048, aspect = 2.6 } = {}) {
  const W = width;
  const H = Math.round(W / aspect);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");

  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, W, H);

  // Teal bands top and bottom with engraved gauge ticks.
  const band = H * 0.085;
  g.fillStyle = INK.teal;
  g.fillRect(0, 0, W, band);
  g.fillRect(0, H - band, W, band);
  g.strokeStyle = "#ffffff";
  for (let i = 0, n = 96; i <= n; i++) {
    const x = (i / n) * W;
    const major = i % 8 === 0;
    g.lineWidth = major ? 3 : 1.5;
    const len = major ? band * 0.7 : band * 0.38;
    g.beginPath();
    g.moveTo(x, band);
    g.lineTo(x, band - len);
    g.moveTo(x, H - band);
    g.lineTo(x, H - band + len);
    g.stroke();
  }
  // Magenta hairline under the top band.
  g.fillStyle = INK.magenta;
  g.fillRect(0, band, W, H * 0.012);

  // Front: the logo.
  const ls = H * 0.78;
  g.drawImage(logo, W / 2 - ls / 2, H / 2 - ls / 2, ls, ls);

  // Back: Kufic wordmark and volume, centred on the canvas seam (x = 0 / W).
  const word = (x) => {
    g.save();
    g.direction = "rtl";
    g.textAlign = "center";
    g.fillStyle = INK.deep;
    g.font = `700 ${Math.round(H * 0.3)}px "Reem Kufi"`;
    g.fillText("اروينا", x, H * 0.5);
    g.fillStyle = INK.magenta;
    g.font = `600 ${Math.round(H * 0.13)}px "Alexandria Variable", "Alexandria"`;
    g.fillText(volume, x, H * 0.72);
    g.fillStyle = INK.deep;
    g.font = `500 ${Math.round(H * 0.065)}px "Alexandria Variable", "Alexandria"`;
    g.fillText("مياه شرب معبأة", x, H * 0.82);
    g.restore();
  };
  word(0);
  word(W);

  // Side rules: a vertical level scale on each flank of the logo panel.
  const scale = (x, dir) => {
    g.strokeStyle = INK.deep;
    const top = band + H * 0.08;
    const bot = H - band - H * 0.08;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x, bot);
    g.stroke();
    for (let i = 0; i <= 10; i++) {
      const y = top + ((bot - top) * i) / 10;
      const len = i % 5 === 0 ? 34 : 18;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + len * dir, y);
      g.stroke();
    }
  };
  scale(W / 2 - ls / 2 - 60, -1);
  scale(W / 2 + ls / 2 + 60, 1);
  return c;
}

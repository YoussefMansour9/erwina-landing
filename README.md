# Erwina landing page

The marketing landing page for **Erwina (اروينا)**, bottled drinking water from the Shabramant distribution centre. It is Arabic-first (RTL), with an English toggle.

This project is separate from the Erwina van-sales system and does not depend on it.

## Run it

```bash
pnpm install
pnpm dev        # http://127.0.0.1:5174
pnpm build      # static output in dist/
```

Switch languages with the EN/عربي button, or add `?lang=en` to the URL.

## What's inside

- `index.html`: the page. The Arabic copy lives here; the English strings are in `src/i18n.js`.
- `src/bottle.js`: the three.js bottle models (330 ml, 600 ml, 1.5 L, 18.9 L) and the interactive hero bottle. It loads after first paint. Phones and low-power devices get a lighter version. With reduced motion there is no idle spin or bob. Without WebGL, the static poster image stays.
- `src/label.js`: draws the wrap-around label from `public/erwina-logo.jpg`.
- `tools/render.html`: a dev-only tool that re-renders `public/products/*.webp` and `public/bottle-poster.webp` from the 3D models. Open `/tools/render.html` while `pnpm dev` runs, then convert the PNGs with `cwebp`.
- `docs/research.md`: the competitor scan and what was found (and not found) about Erwina online.

## Placeholders to replace

- The WhatsApp and phone number are `+20 100 000 0000` in `index.html` (`data-placeholder-contact`). After you replace them, also remove the "placeholder number" note.
- The product images are illustrative 3D renders. Swap in real photos once you have them.
- Facts that are deliberately not published until confirmed: units per case, prices, water source, mineral analysis, certifications.

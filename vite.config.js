import { defineConfig } from "vite";
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve, normalize } from "node:path";

/**
 * Dev-only: tools/render.html posts PNG renders of the bottles here, and they are written into
 * public/. Never part of the production build.
 */
function renderSink() {
  const root = resolve("public");
  return {
    name: "erwina-render-sink",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__save", async (req, res) => {
        const name = new URL(req.url, "http://x").searchParams.get("name") || "";
        const out = normalize(resolve(root, name));
        if (!out.startsWith(root + "/") || !/\.png$/.test(out)) {
          res.statusCode = 400;
          return res.end("bad name");
        }
        const chunks = [];
        for await (const c of req) chunks.push(c);
        await mkdir(dirname(out), { recursive: true });
        await writeFile(out, Buffer.concat(chunks));
        res.end("ok");
      });
    },
  };
}

export default defineConfig({
  plugins: [renderSink()],
  base: "./",
  build: { target: "es2022", assetsInlineLimit: 0 },
});

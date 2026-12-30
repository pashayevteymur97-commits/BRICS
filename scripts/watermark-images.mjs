// Puts a small, see-through BRICS logo in the bottom-right corner of every
// project picture (public/images/projects/**.jpg), burned into the file itself.
// data/watermarked.json remembers each marked file by its hash, so a file is
// never marked twice: run it as often as you like, and only new or replaced
// pictures get the mark. Runs before `npm run dev` and `npm run build`.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "public", "images", "projects");
const manifestFile = path.join(root, "data", "watermarked.json");
const logoFile = path.join(root, "public", "brand", "logo-on-dark.svg");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[watermark] sharp is not available; pictures left as they are");
  process.exit(0);
}

const walk = (d) =>
  fs.existsSync(d)
    ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
        const full = path.join(d, e.name);
        return e.isDirectory() ? walk(full) : /\.jpe?g$/i.test(e.name) ? [full] : [];
      })
    : [];
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : {};
// The logo, all in white; its proportions come from the SVG's viewBox.
const logo = fs.readFileSync(logoFile, "utf8").replace(/#[0-9a-f]{6}/gi, "#FFFFFF");
const [, , vbW, vbH] = logo.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);

let marked = 0;
for (const file of walk(dir).sort()) {
  const key = path.relative(path.join(root, "public"), file).split(path.sep).join("/");
  const input = fs.readFileSync(file);
  if (manifest[key] === sha(input)) continue;

  const meta = await sharp(input).metadata();
  const W = meta.autoOrient?.width ?? meta.width;
  const H = meta.autoOrient?.height ?? meta.height;
  const w = Math.round(Math.max(150, Math.min(W, H) * 0.16));
  const h = Math.round((w * vbH) / vbW);
  const margin = Math.round(Math.min(W, H) * 0.035);
  const sized = logo.replace(/<svg /, `<svg width="${w}" height="${h}" `);
  const mark = await sharp(Buffer.from(sized)).ensureAlpha().png().toBuffer();
  // A soft shadow under the white logo keeps it readable on light walls too.
  const pad = 12;
  const layer = await sharp({ create: { width: w + pad * 2, height: h + pad * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: await sharp(mark).tint("#000000").blur(4).toBuffer(), left: pad, top: pad, blend: "over" },
      { input: mark, left: pad, top: pad },
    ])
    .png()
    .toBuffer();
  // Overall see-through strength of the mark.
  const faded = await sharp(layer)
    .composite([{ input: Buffer.from([0, 0, 0, 115]), raw: { width: 1, height: 1, channels: 4 }, tile: true, blend: "dest-in" }])
    .png()
    .toBuffer();

  const output = await sharp(input)
    .autoOrient()
    .composite([{ input: faded, left: W - w - margin - pad, top: H - h - margin - pad }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(file, output);
  manifest[key] = sha(output);
  marked++;
}

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
fs.writeFileSync(manifestFile, JSON.stringify(sorted, null, 2) + "\n");
console.log(`[watermark] ${marked} picture(s) marked, ${Object.keys(sorted).length} in total`);

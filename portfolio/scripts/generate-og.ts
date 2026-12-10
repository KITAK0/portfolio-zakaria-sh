import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(
  root,
  "design-sources/creatives/morholidays-bresil-rio-sao-paulo-12-jours.jpg",
);
const output = path.join(root, "public/og-image.png");

const width = 1200;
const height = 630;

const background = await sharp(source)
  .resize({ width, height, fit: "cover" })
  .blur(28)
  .modulate({ brightness: 0.42 })
  .toBuffer();

const foreground = await sharp(source).resize({ width: 430, height: 430 }).toBuffer();

const overlay = Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#15140f" opacity="0.2"/>
  <rect x="72" y="92" width="6" height="446" fill="#ff8a6b"/>
  <text x="116" y="150" fill="#f4efe6" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="4">ZAKARIA SOUHAR</text>
  <text x="112" y="270" fill="#f4efe6" font-family="Georgia, serif" font-size="74">Strategy with</text>
  <text x="112" y="352" fill="#f4efe6" font-family="Georgia, serif" font-size="74">a pulse.</text>
  <text x="116" y="420" fill="#f4efe6" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="1">Strategic &amp; digital marketer</text>
  <text x="116" y="470" fill="#ff8a6b" font-family="Helvetica, Arial, sans-serif" font-size="19" font-weight="600" letter-spacing="2">STRATEGY · CONTENT · CAMPAIGNS</text>
  <rect x="700" y="100" width="430" height="430" fill="none" stroke="#f4efe6" stroke-opacity="0.35" stroke-width="1"/>
</svg>`);

await mkdir(path.dirname(output), { recursive: true });

await sharp(background)
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: foreground, top: 100, left: 700 },
  ])
  .png({ compressionLevel: 9, quality: 88 })
  .toFile(output);

console.log("Generated public/og-image.png (1200×630).");

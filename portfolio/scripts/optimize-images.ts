import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "design-sources/creatives");
const outputDir = path.join(root, "public/work/creatives");
const manifestDir = path.join(root, "src/content/generated");
const manifestPath = path.join(manifestDir, "creatives.json");

const widths = [480, 800, 1080] as const;
const sourceExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

type Rendition = {
  width: number;
  avif: string;
  webp: string;
};

type CreativeAsset = {
  slug: string;
  width: number;
  height: number;
  aspectRatio: number;
  blurDataURL: string;
  blurFile: string;
  renditions: Rendition[];
};

function isSourceFile(name: string) {
  return sourceExtensions.has(path.extname(name).toLowerCase());
}

function slugFromFile(name: string) {
  return path
    .basename(name, path.extname(name))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function isFresh(source: string, outputs: string[]) {
  const sourceStat = await stat(source);
  const outputStats = await Promise.all(
    outputs.map(async (output) => {
      try {
        return await stat(output);
      } catch {
        return null;
      }
    }),
  );

  return outputStats.every((output) => output && output.mtimeMs >= sourceStat.mtimeMs);
}

async function optimizeCreative(file: string): Promise<CreativeAsset> {
  const slug = slugFromFile(file);
  const source = path.join(sourceDir, file);
  const metadata = await sharp(source).metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error(`Cannot read dimensions for ${file}`);
  }

  const nativeWidth = Math.min(metadata.width, widths[widths.length - 1] ?? metadata.width);
  const activeWidths = widths.filter((width) => width <= nativeWidth);
  const renditions: Rendition[] = [];
  const expectedOutputs: string[] = [];

  for (const width of activeWidths) {
    const avifName = `${slug}-${width}.avif`;
    const webpName = `${slug}-${width}.webp`;
    const avifPath = path.join(outputDir, avifName);
    const webpPath = path.join(outputDir, webpName);

    expectedOutputs.push(avifPath, webpPath);

    if (!(await isFresh(source, [avifPath]))) {
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: 52, effort: 5 })
        .toFile(avifPath);
    }

    if (!(await isFresh(source, [webpPath]))) {
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(webpPath);
    }

    renditions.push({
      width,
      avif: `/work/creatives/${avifName}`,
      webp: `/work/creatives/${webpName}`,
    });
  }

  const blurName = `${slug}-blur.webp`;
  const blurPath = path.join(outputDir, blurName);

  if (!(await isFresh(source, [blurPath]))) {
    await sharp(source).resize({ width: 24 }).webp({ quality: 40 }).toFile(blurPath);
  }

  const blurBuffer = await sharp(source).resize({ width: 24 }).webp({ quality: 40 }).toBuffer();

  return {
    slug,
    width: metadata.width,
    height: metadata.height,
    aspectRatio: Number((metadata.width / metadata.height).toFixed(4)),
    blurDataURL: `data:image/webp;base64,${blurBuffer.toString("base64")}`,
    blurFile: `/work/creatives/${blurName}`,
    renditions,
  };
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  await mkdir(manifestDir, { recursive: true });

  const files = (await readdir(sourceDir)).filter(isSourceFile).sort();
  const assets = await Promise.all(files.map(optimizeCreative));
  const manifest = Object.fromEntries(assets.map((asset) => [asset.slug, asset]));

  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  const totalWidths = assets.reduce((sum, asset) => sum + asset.renditions.length, 0);
  console.log(
    `Optimized ${assets.length} creatives (${totalWidths} widths, AVIF + WebP + blur) into public/work/creatives.`,
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

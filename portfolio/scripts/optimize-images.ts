import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Vercel build machines are memory-constrained. Encoding several large images at
// once can spike libvips memory and fail the deployment, so default to one image
// at a time and allow an override for fast local runs.
sharp.concurrency(Number(process.env.SHARP_CONCURRENCY ?? 1));

const sourceExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

type Rendition = {
  width: number;
  avif: string;
  webp: string;
};

export type GeneratedAsset = {
  slug: string;
  width: number;
  height: number;
  aspectRatio: number;
  blurDataURL: string;
  blurFile: string;
  renditions: Rendition[];
};

type ImageSet = {
  label: string;
  sourceDir: string;
  outputDir: string;
  publicPath: string;
  manifestPath: string;
  widths: readonly number[];
  avifQuality?: number;
  webpQuality?: number;
};

const imageSets: ImageSet[] = [
  {
    label: "creatives",
    sourceDir: path.join(root, "design-sources/creatives"),
    outputDir: path.join(root, "public/work/creatives"),
    publicPath: "/work/creatives",
    manifestPath: path.join(root, "src/content/generated/creatives.json"),
    widths: [480, 800, 1080],
  },
  {
    label: "campaigns",
    sourceDir: path.join(root, "public/assets"),
    outputDir: path.join(root, "public/work/campaigns"),
    publicPath: "/work/campaigns",
    manifestPath: path.join(root, "src/content/generated/campaigns.json"),
    widths: [400, 800, 1200],
  },
  {
    label: "sites",
    sourceDir: path.join(root, "design-sources/screens"),
    outputDir: path.join(root, "public/work/sites"),
    publicPath: "/work/sites",
    manifestPath: path.join(root, "src/content/generated/sites.json"),
    widths: [640, 1280],
    avifQuality: 45,
    webpQuality: 74,
  },
];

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

async function optimizeImage(set: ImageSet, file: string): Promise<GeneratedAsset> {
  const slug = slugFromFile(file);
  const source = path.join(set.sourceDir, file);
  const metadata = await sharp(source).metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error(`Cannot read dimensions for ${file}`);
  }

  const nativeWidth = Math.min(metadata.width, set.widths[set.widths.length - 1] ?? metadata.width);
  const activeWidths = set.widths.filter((width) => width <= nativeWidth);
  const renditions: Rendition[] = [];

  for (const width of activeWidths) {
    const avifName = `${slug}-${width}.avif`;
    const webpName = `${slug}-${width}.webp`;
    const avifPath = path.join(set.outputDir, avifName);
    const webpPath = path.join(set.outputDir, webpName);

    if (!(await isFresh(source, [avifPath]))) {
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: set.avifQuality ?? 52, effort: 5 })
        .toFile(avifPath);
    }

    if (!(await isFresh(source, [webpPath]))) {
      await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: set.webpQuality ?? 78, effort: 5 })
        .toFile(webpPath);
    }

    renditions.push({
      width,
      avif: `${set.publicPath}/${avifName}`,
      webp: `${set.publicPath}/${webpName}`,
    });
  }

  const blurName = `${slug}-blur.webp`;
  const blurPath = path.join(set.outputDir, blurName);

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
    blurFile: `${set.publicPath}/${blurName}`,
    renditions,
  };
}

async function optimizeSet(set: ImageSet) {
  await mkdir(set.outputDir, { recursive: true });

  const files = (await readdir(set.sourceDir)).filter(isSourceFile).sort();
  const assets: GeneratedAsset[] = [];
  for (const file of files) {
    assets.push(await optimizeImage(set, file));
  }
  const manifest = Object.fromEntries(assets.map((asset) => [asset.slug, asset]));

  await writeFile(set.manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  const totalWidths = assets.reduce((sum, asset) => sum + asset.renditions.length, 0);
  console.log(
    `[${set.label}] ${assets.length} images, ${totalWidths} widths, AVIF + WebP + blur → ${set.publicPath}`,
  );
}

async function main() {
  await mkdir(path.join(root, "src/content/generated"), { recursive: true });
  for (const set of imageSets) {
    await optimizeSet(set);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

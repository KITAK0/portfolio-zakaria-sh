import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientAssets = path.join(root, "build/client/assets");
const budgets = {
  js: 300 * 1024,
  css: 30 * 1024,
};

async function bytesFor(extension: string) {
  const entries = await readdir(clientAssets);
  const matches = entries.filter((entry) => entry.endsWith(extension));
  const sizes = await Promise.all(
    matches.map(async (entry) => {
      const file = path.join(clientAssets, entry);
      return gzipSync(await readFile(file)).byteLength;
    }),
  );
  return sizes.reduce((sum, size) => sum + size, 0);
}

async function main() {
  const js = await bytesFor(".js");
  const css = await bytesFor(".css");
  const failures: string[] = [];

  if (js > budgets.js) failures.push(`JavaScript ${(js / 1024).toFixed(1)} kB gzip exceeds 300 kB`);
  if (css > budgets.css) failures.push(`CSS ${(css / 1024).toFixed(1)} kB gzip exceeds 30 kB`);

  console.log(
    `Bundle total: JS ${(js / 1024).toFixed(1)} kB gzip, CSS ${(css / 1024).toFixed(1)} kB gzip`,
  );

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

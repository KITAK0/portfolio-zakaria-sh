import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const serverDir = path.join(root, "build/server");

if (!existsSync(serverDir)) {
  console.error("No build/server directory found. Run `pnpm build` first.");
  process.exit(1);
}

const bundle = readdirSync(serverDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(serverDir, entry.name, "index.js"))
  .find((entry) => existsSync(entry));

const entry = bundle ?? path.join(serverDir, "index.js");

if (!existsSync(entry)) {
  console.error("No server entry found in build/server.");
  process.exit(1);
}

const packageJson = path.join(root, "node_modules/@react-router/serve/package.json");
const { bin } = JSON.parse(
  await import("node:fs/promises").then((fs) => fs.readFile(packageJson, "utf8")),
) as { bin: Record<string, string> };
const binPath = path.join(
  root,
  "node_modules/@react-router/serve",
  bin["react-router-serve"] ?? "bin.cjs",
);

const child = spawn(process.execPath, [binPath, entry], {
  stdio: "inherit",
  env: process.env,
});

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 0);
});

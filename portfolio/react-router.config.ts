import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

import { publishedCaseStudies } from "./src/content/site";

const caseStudyPaths = publishedCaseStudies().flatMap((study) => [
  `/work/${study.slug}`,
  `/fr/work/${study.slug}`,
]);

export default {
  appDirectory: "src",
  ssr: true,
  prerender: ["/", "/fr", ...caseStudyPaths],
  presets: [vercelPreset()],
} satisfies Config;

// DealBeacon entry program.
//
// Copies the site (app/) and its screenshots (screenshots/) from this
// repository into the output directory, then writes the dossier that
// buildDossier produces from those copied files.
//
// Standard library only. Deterministic: every file is copied byte for
// byte, and the dossier is computed from those bytes alone, so two runs
// over the same repository write identical output.
//
// In the grader the output directory is /output. Anywhere else the
// MAKEFUN_OUTPUT_DIR environment variable stands in for it.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, dossierCaps),
);

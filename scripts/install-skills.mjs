#!/usr/bin/env node
/**
 * Copy this repository's .agents/skills into another project's .agents/skills.
 * Usage: node scripts/install-skills.mjs <target-project-path> [--force]
 */
import { cp, mkdir, access, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const force = args.includes("--force");
const targetArg = args.find((arg) => arg !== "--force");

if (!targetArg) {
  console.error("Usage: node scripts/install-skills.mjs <target-project-path> [--force]");
  process.exit(2);
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const source = path.join(repoRoot, ".agents", "skills");
const targetRoot = path.resolve(targetArg);
const destination = path.join(targetRoot, ".agents", "skills");

if (targetRoot === repoRoot || targetRoot.startsWith(repoRoot + path.sep)) {
  console.error("Choose a target project outside this repository to avoid copying skills into themselves.");
  process.exit(2);
}

try {
  await access(source);
  await mkdir(targetRoot, { recursive: true });
  await mkdir(destination, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });
  const skillDirs = entries.filter((entry) => entry.isDirectory());

  if (skillDirs.length === 0) {
    console.error("No skill directories were found in the source catalog.");
    process.exit(1);
  }

  let copied = 0;
  let skipped = 0;

  for (const entry of skillDirs) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    try {
      await access(to);
      if (!force) {
        console.log("SKIP (already exists): " + entry.name);
        skipped++;
        continue;
      }
      if (path.dirname(to) !== destination) {
        throw new Error("Refusing to remove unexpected path: " + to);
      }
      await rm(to, { recursive: true, force: true });
    } catch (err) {
      if (err && err.code !== "ENOENT") throw err;
      // Destination does not exist; copy it.
    }

    await cp(from, to, { recursive: true, force, errorOnExist: !force });
    console.log("INSTALLED: " + entry.name);
    copied++;
  }

  console.log(`Done. Installed: ${copied}; skipped: ${skipped}; destination: ${destination}`);
  if (force) console.log("Note: --force replaced same-named skill directories (stale files removed). Review your Git diff.");
} catch (error) {
  console.error("Skill installation failed:", error instanceof Error ? error.message : String(error));
  process.exit(1);
}

#!/usr/bin/env node

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const templatesDir = join(rootDir, "templates");

function usage() {
  console.log(`BuilderFlow

Usage:
  builder-flow install [--target <path>] [--force]

Options:
  --target <path>  Target repository. Defaults to current working directory.
  --force          Overwrite BuilderFlow-managed files.
  --help           Show this help.
`);
}

function parseArgs(argv) {
  const args = {
    command: argv[2],
    target: process.cwd(),
    force: false,
    help: false
  };

  for (let index = 3; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      args.help = true;
    } else if (arg === "--force") {
      args.force = true;
    } else if (arg === "--target") {
      const value = argv[index + 1];
      if (!value) {
        throw new Error("--target requires a path");
      }
      args.target = value;
      index += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return args;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function readTemplate(relativePath) {
  return readFileSync(join(templatesDir, relativePath), "utf8").replaceAll("{{DATE}}", today());
}

function ensureDir(path) {
  mkdirSync(path, { recursive: true });
}

function writeIfMissingOrForced(filePath, content, force, changed) {
  ensureDir(dirname(filePath));

  if (existsSync(filePath) && !force) {
    changed.skipped.push(filePath);
    return;
  }

  writeFileSync(filePath, content);
  changed.written.push(filePath);
}

function appendSectionIfMissing(filePath, section, changed) {
  if (!existsSync(filePath)) {
    writeFileSync(filePath, readTemplate("AGENTS.md"));
    changed.written.push(filePath);
    return;
  }

  const current = readFileSync(filePath, "utf8");
  if (current.includes("## BuilderFlow")) {
    changed.skipped.push(filePath);
    return;
  }

  const separator = current.endsWith("\n") ? "\n---\n\n" : "\n\n---\n\n";
  writeFileSync(filePath, `${current}${separator}${section}`);
  changed.updated.push(filePath);
}

function install(target, force) {
  const targetDir = resolve(target);
  const changed = {
    written: [],
    updated: [],
    skipped: []
  };

  ensureDir(targetDir);

  appendSectionIfMissing(
    join(targetDir, "AGENTS.md"),
    readTemplate("AGENTS.section.md"),
    changed
  );

  writeIfMissingOrForced(
    join(targetDir, ".agents", "skills", "builderflow", "SKILL.md"),
    readTemplate(join("agents", "skills", "builderflow", "SKILL.md")),
    force,
    changed
  );

  writeIfMissingOrForced(
    join(targetDir, "docs", "CONTEXT.md"),
    readTemplate(join("docs", "CONTEXT.md")),
    force,
    changed
  );

  for (const file of ["decisoes.md", "painel-decisoes.html"]) {
    const relativePath = join("docs", "builderflow", file);
    writeIfMissingOrForced(join(targetDir, relativePath), readTemplate(relativePath), force, changed);
  }

  writeIfMissingOrForced(
    join(targetDir, "docs", "ADR.md"),
    readTemplate(join("docs", "ADR.md")),
    force,
    changed
  );

  writeIfMissingOrForced(
    join(targetDir, "specs", ".gitkeep"),
    readTemplate(join("specs", ".gitkeep")),
    force,
    changed
  );

  writeIfMissingOrForced(
    join(targetDir, "specs", "artifacts", ".gitkeep"),
    readTemplate(join("specs", "artifacts", ".gitkeep")),
    force,
    changed
  );

  console.log(`BuilderFlow installed in ${targetDir}`);

  if (changed.written.length > 0) {
    console.log("\nCreated:");
    for (const file of changed.written) {
      console.log(`- ${file}`);
    }
  }

  if (changed.updated.length > 0) {
    console.log("\nUpdated:");
    for (const file of changed.updated) {
      console.log(`- ${file}`);
    }
  }

  if (changed.skipped.length > 0) {
    console.log("\nSkipped existing files:");
    for (const file of changed.skipped) {
      console.log(`- ${file}`);
    }
  }
}

try {
  const args = parseArgs(process.argv);

  if (args.help || !args.command) {
    usage();
    process.exit(0);
  }

  if (args.command !== "install") {
    throw new Error(`Unknown command: ${args.command}`);
  }

  install(args.target, args.force);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

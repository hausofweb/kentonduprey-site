#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const MIGRATIONS_DIR = path.join(import.meta.dirname, "..", "migrations");

const NON_ALPHANUMERIC = /[^a-z0-9]+/gu;
const LEADING_TRAILING_DASHES = /^-+|-+$/gu;
const NON_DIGIT = /\D/gu;

const toKebabCase = (name) =>
  name
    .toLowerCase()
    .replaceAll(NON_ALPHANUMERIC, "-")
    .replaceAll(LEADING_TRAILING_DASHES, "");

// Timestamp prefix (not an incrementing counter) so two branches creating a
// migration off the same base don't collide on the same ID — matches the
// convention used by packages/db/prisma/migrations.
const timestampPrefix = () =>
  new Date().toISOString().replaceAll(NON_DIGIT, "").slice(0, 14);

const titleCase = (name) =>
  name
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");

const rawName = process.argv.slice(2).find((arg) => arg !== "--");
if (!rawName) {
  console.error("Usage: create-migration <name>");
  process.exit(1);
}

const kebabName = toKebabCase(rawName);
const id = `${timestampPrefix()}-${kebabName}`;
const filePath = path.join(MIGRATIONS_DIR, `${id}.ts`);

mkdirSync(MIGRATIONS_DIR, { recursive: true });

const template = `import { at, defineMigration, set } from "sanity/migrate";

/**
 * TODO: describe what this migration does and why.
 *
 * Run with: pnpm --filter @kduprey/cms migration[:live[:prod]]
 * (runs every migration in this directory, in timestamp order — see apps/cms/migrations/README.md)
 */
export default defineMigration({
  documentTypes: ["TODO"],
  migrate: {
    document(doc: Record<string, unknown>) {
      // TODO: return an at(path, set(value) | unset()) patch, or nothing to skip this document.
    },
  },
  title: "${titleCase(kebabName)}",
});
`;

writeFileSync(filePath, template);
console.log(`Created ${path.relative(process.cwd(), filePath)}`);

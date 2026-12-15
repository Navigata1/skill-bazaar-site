// Regenerate only from local copies of the two reviewed releases. Never run pack code.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [bob, memory, mode] = process.argv.slice(2);
assert(
  bob && memory && ["--write", "--check"].includes(mode),
  "node scripts/gallery.mjs <uncle-bob-skills> <neuralforge-memory-mastery> --check|--write",
);
const read = (root, path) => readFileSync(join(root, path), "utf8");
const rows = [];
function add(root, folder, number, group, kind) {
  assert.match(folder, /^(?:skills\/)?[a-z][a-z0-9-]+$/);
  const slug = folder.split("/").at(-1);
  const lines = read(root, folder + "/agents/openai.yaml").split(/\r?\n/);
  function field(key) {
    const hits = lines.filter((line) => line.startsWith("  " + key + ": "));
    assert.equal(hits.length, 1, slug + " " + key);
    const value = JSON.parse(hits[0].slice(key.length + 4));
    assert(typeof value === "string" && value.trim(), slug + " " + key);
    return value;
  }
  const prompt = field("default_prompt");
  assert(prompt.startsWith("Use $" + slug + ". "), slug);
  assert(read(root, folder + "/SKILL.md").length > 0);
  rows.push({
    number,
    slug,
    group,
    kind,
    title: field("display_name"),
    job: field("short_description"),
    prompt,
  });
}
const catalog = read(bob, "docs/catalog.md").split(/\r?\n/);
let section;
for (const [i, line] of catalog.entries()) {
  if (line.startsWith("## ")) section = line.slice(3);
  const heading = line.match(
    /^### (\d+) · .*?\(\.\.\/skills\/([\w-]+)\/SKILL\.md\)$/,
  );
  if (!heading) continue;
  const type = catalog[i + 2].match(/^\*\*(Playbook|Tool-backed)\*\*/);
  assert(section && type, line);
  add(bob, "skills/" + heading[2], heading[1], section, type[1]);
}
rows.sort((a, b) => a.number.localeCompare(b.number));
assert.deepEqual(
  rows.map((x) => x.number),
  Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(2, "0")),
);
for (const [i, name] of ["genesis", "recall", "hivemind"].entries()) {
  add(memory, "forge-" + name, "M" + (i + 1), "Memory Mastery", "Standalone");
}
for (const key of ["prompt", "title", "slug"])
  assert.equal(new Set(rows.map((x) => x[key])).size, 53, key);
const path = new URL("../lib/skills.json", import.meta.url);
const bytes = JSON.stringify(rows, null, 2) + "\n";
if (mode === "--write") writeFileSync(path, bytes);
else
  assert.equal(
    readFileSync(path, "utf8"),
    bytes,
    "Gallery differs from sources",
  );
console.log("53 gallery entries • 50 Uncle Bob + 3 Memory Mastery");

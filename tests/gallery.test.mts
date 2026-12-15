import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  findSkills,
  packFor,
  planningPrompt,
  readFragment,
  skillSource,
  type Skill,
} from "../lib/gallery.ts";
const rows: Skill[] = JSON.parse(
  readFileSync(new URL("../lib/skills.json", import.meta.url), "utf8"),
);
test("all 53 prompts, skill identities, release paths and deep links are distinct and complete", () => {
  assert.deepEqual(
    rows.map((row) => row.number),
    [
      ...Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(2, "0")),
      "M1",
      "M2",
      "M3",
    ],
  );
  assert.equal(new Set(rows.map(skillSource)).size, 53);
  for (const row of rows) {
    assert.equal(readFragment(rows, "#skill=" + row.slug)?.slug, row.slug);
    assert(row.prompt.startsWith("Use $" + row.slug + ". "));
    assert(planningPrompt(row).includes("Plan only."));
    assert(
      planningPrompt(row).includes(row.prompt.split(". ").slice(1).join(". ")),
    );
    assert(skillSource(row).includes("/blob/v2.3.0/"));
    assert(skillSource(row).endsWith("/" + row.slug + "/SKILL.md"));
    assert(findSkills(rows, row.number, packFor(row), row.group).includes(row));
  }
});
test("pack and outcome filters combine with normalized literal search", () => {
  assert.equal(
    findSkills(rows, "＃１５", "all", "Quality gates")[0]?.slug,
    "known-dirty-fixture",
  );
  assert.equal(
    findSkills(rows, "recall", "memory-mastery", "")[0]?.slug,
    "forge-recall",
  );
  assert.equal(findSkills(rows, "", "memory-mastery", "").length, 3);
  assert.equal(findSkills(rows, "", "uncle-bob", "").length, 50);
  assert.equal(findSkills(rows, ".*", "all", "").length, 0);
  assert.equal(findSkills(rows, "15", "memory-mastery", "").length, 0);
  assert.equal(
    readFragment(rows, "#pack=memory-mastery")?.pack,
    "memory-mastery",
  );
});
test("unknown fragments and unsafe paths cannot select a source", () => {
  assert.equal(readFragment(rows, "#skill=other"), null);
  assert.equal(readFragment(rows, "#pack=__proto__"), null);
  assert.throws(() => skillSource({ ...rows[0], slug: "../other" }));
});

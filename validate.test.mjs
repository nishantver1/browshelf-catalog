import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateCatalog } from "./validate.mjs";

const raw = readFileSync(new URL("./catalog.json", import.meta.url));
const original = JSON.parse(raw);
function changed(edit) {
  const manifest = structuredClone(original);
  edit(manifest, manifest.games[0]);
  return Buffer.from(JSON.stringify(manifest));
}

test("accepts the release and lists every destination once in the evidence table", () => {
  const { games } = validateCatalog(raw);
  const evidence = readFileSync(
    new URL("./VERIFICATION.md", import.meta.url),
    "utf8",
  );
  const links = [
    ...evidence.matchAll(/^\| \[.*?\]\((https:\/\/[^)]+)\) \|/gm),
  ].map((row) => row[1]);
  assert.deepEqual(links.sort(), games.map((game) => game.url).sort());
});
test("rejects malformed or oversized downloads", () => {
  for (const bytes of [
    Buffer.from("{"),
    Buffer.from([255]),
    Buffer.alloc(524289),
  ])
    assert.throws(() => validateCatalog(bytes));
});
test("rejects duplicate IDs, titles and normalized addresses", () => {
  for (const field of ["id", "title", "url"]) {
    const bytes = changed((m, g) => {
      m.games[1][field] =
        field === "url"
          ? g.url.replace("play2048.co/", "PLAY2048.CO:443")
          : g[field];
    });
    assert.throws(() => validateCatalog(bytes), /Duplicate/);
  }
});
test("rejects unsafe URLs, noncanonical links and artwork fields", () => {
  for (const url of [
    "javascript:void(0)",
    "http://example.org/",
    "https://user:pass@example.org/",
    "https://example.org/?key=1",
    "https://127.0.0.1/",
    "https://host.local/",
    "https://host.internal/",
    "https://[::1]/",
  ]) {
    assert.throws(() =>
      validateCatalog(
        changed((_, g) => {
          g.url = url;
        }),
      ),
    );
  }
  assert.throws(() =>
    validateCatalog(
      changed((_, g) => {
        g.coverUrl = "https://example.org/cover.png";
      }),
    ),
  );
});
test("enforces schema, scheduling, valid dates and plain text", () => {
  for (const edit of [
    (m) => (m.schemaVersion = 2),
    (m) => (m.updatedAt = "2026-02-30T00:00:00Z"),
    (m) => (m.id = "other"),
    (_, g) => (g.daily = !g.daily),
    (_, g) => (g.tags = []),
    (_, g) => (g.category = "Unknown"),
    (_, g) => (g.title = "bad\u202evalue"),
    (_, g) => (g.description = "a".repeat(1001)),
    (_, g) => (g.script = "invalid"),
  ]) {
    assert.throws(() => validateCatalog(changed(edit)));
  }
});

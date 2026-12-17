import { readFileSync } from "node:fs";
import { isIP } from "node:net";
import assert from "node:assert/strict";
import Ajv from "ajv";

const schema = JSON.parse(
  readFileSync(new URL("./catalog.schema.json", import.meta.url), "utf8"),
);
const ajv = new Ajv({ allErrors: true, format: "full" });
const valid = ajv.compile(schema);
export function validateCatalog(raw) {
  const limit = 512 * 1024;
  assert(raw.length <= limit, "File exceeds 512 KiB");
  const manifest = JSON.parse(
    new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(raw),
  );
  assert(valid(manifest), ajv.errorsText(valid.errors));
  assert.equal(
    new Date(manifest.updatedAt).toISOString(),
    manifest.updatedAt.replace("Z", ".000Z"),
  );
  assert(
    Buffer.byteLength(JSON.stringify(manifest)) <= limit,
    "Snapshot exceeds 512 KiB",
  );

  function text(value, max) {
    assert(
      value.trim() === value &&
        value.length <= max &&
        value.isWellFormed() &&
        !/[\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(value),
      "Invalid plain text",
    );
  }
  text(manifest.description, 1000);
  const ids = new Set(),
    urls = new Set(),
    titles = new Set();
  for (const game of manifest.games) {
    text(game.title, 100);
    text(game.description, 1000);
    for (const tag of game.tags) text(tag, 40);
    assert.equal(
      game.daily,
      game.tags.includes("daily"),
      game.id + " daily flag disagrees with tags",
    );
    assert(
      game.daily || game.tags.includes("free play"),
      game.id + " must specify a mode",
    );
    text(game.url, 2048);
    const url = new URL(game.url);
    assert(
      !url.username &&
        !url.password &&
        !url.hash &&
        !url.search &&
        !url.port &&
        url.hostname.includes(".") &&
        !isIP(url.hostname) &&
        !url.hostname.startsWith("[") &&
        url.hostname
          .split(".")
          .every((label) =>
            /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label),
          ) &&
        /^[a-z]{2,63}$/.test(url.hostname.split(".").at(-1)) &&
        !/[.](localhost|local|internal|lan|home|arpa|onion|corp)$/.test(
          url.hostname,
        ),
      "Unexpected URL for " + game.id,
    );
    for (const [set, value] of [
      [ids, game.id],
      [urls, url.href],
      [titles, game.title.toLowerCase()],
    ]) {
      assert(
        !set.has(value),
        "Duplicate identifier, normalized URL or title for " + game.id,
      );
      set.add(value);
    }
    assert.equal(game.url, url.href, game.id + " should use its canonical URL");
  }
  return manifest;
}

if (import.meta.main) {
  const raw = readFileSync(process.argv[2] ?? "catalog.json");
  const manifest = validateCatalog(raw);
  console.log(
    "Validated " +
      manifest.games.length +
      " unique games, " +
      raw.length +
      " bytes, release " +
      manifest.version,
  );
}

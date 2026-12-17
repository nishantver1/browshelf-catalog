# Maintaining the official catalog

## Versioning and compatibility

Keep the source ID browshelf.official, schemaVersion 1 and existing game IDs stable. Do not recycle removed IDs. Treat a domain change as a fresh security review. Do not rewrite user libraries. Saving a game creates an independent copy in BrowShelf.

Use a three-part release version. Increment the patch number for corrections and removals, the minor number for additions, and the major number for a coordinated incompatible change. Schema changes require separate app compatibility work before release. Keep schemaVersion independent of the release version. Set updatedAt to the actual UTC release time using `date -u +%Y-%m-%dT%H:%M:%SZ`. Documentation and template-only changes do not require a catalog version bump.

## Release review

1. Work on a branch from current main. Review changes under [CONTRIBUTING.md](CONTRIBUTING.md). Group catalog changes into a release PR. Confirm the 512 KiB and 500-game limits. Update version, timestamp, evidence and counts together for catalog releases.
2. With the app and catalog checked out alongside one another, run the independent schema and regression checks followed by the actual BrowShelf parser, preview and temporary SQLite tests.

```bash
(
  set -eu
  cd ~/Projects/browshelf-catalog
  npm ci --ignore-scripts --no-audit --no-fund
  npm test
  cd ../browshelf
  BROWSHELF_CATALOG_FILE=../browshelf-catalog/catalog.json npm test -- official.test
)
```

3. Review removals against the app's expected built-ins and any size assumptions. For a reviewed catalog change, update the app's test fixture and review its public reporting lookup separately. Never add a private address to that lookup. The fixture does not install a source.
4. Require the validation workflow to pass and obtain maintainer approval before merging into main. Merging catalog.json publishes the new raw file. No deployment job, API key or server is required. Never force-push a correction.
5. After publication, check out the reviewed main commit and verify the live response. This check accepts only a direct 200 response, compares the downloaded bytes and runs both validators. If propagation is delayed, wait and recheck. Never relax TLS or follow redirects.

```bash
(
  set -eu
  cd ~/Projects/browshelf-catalog
  file=$(mktemp)
  trap 'rm -f "$file"' EXIT
  url=https://raw.githubusercontent.com/nishantver1/browshelf-catalog/main/catalog.json
  code=$(curl -q --proto '=https' --silent --show-error --max-time 15 --max-filesize 524288 --output "$file" --write-out '%{http_code}' "$url")
  test "$code" = 200
  cmp catalog.json "$file"
  node validate.mjs "$file"
  cd ../browshelf
  BROWSHELF_CATALOG_FILE="$file" npm test -- official.test
)
```

6. Test an explicit preview or refresh in BrowShelf. Check metadata and counts, duplicate prevention, cached discovery and saved-game independence. Record the release in related issues. If a bad release escapes, prepare a reviewed corrective PR restoring the last good entries with a new version and timestamp, then repeat validation.

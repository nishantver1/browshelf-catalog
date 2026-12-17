# Reviewing catalog changes

1. Verify the publisher's direct HTTPS game URL, follow ordinary navigation and record the final destination in VERIFICATION.md. Note redirects, JavaScript requirements, account restrictions, daily access and Android WebView results separately. If uncertain, document the candidate without adding it. Never work around a challenge or paywall.
2. Give a new game a stable lowercase ID. Keep existing IDs and the catalog ID unchanged. Check for matching titles, alternate domains and equivalent URLs. Review every destination change as a new trust decision.
3. Write an original one-line description of the actual game. Choose an existing category, meaningful lowercase tags and a Boolean daily flag. Use the daily tag exactly when a daily challenge is offered. Use free play for replayable modes, including mixed games. This describes scheduling, without promising price or unrestricted access. Do not include art, HTML, JavaScript, tracking links or private data.
4. Update the release version and UTC timestamp, run the local checks in README.md and review the resulting diff. Keep the file below 512 KiB and at most 500 games. The validator performs no live availability checks.
5. With the app checked out alongside this repository, run its actual TypeScript parser and temporary SQLite integration tests before release.

```bash
cd ~/Projects/browshelf-catalog
npm test
cmp catalog.json ../browshelf/fixtures/catalogs/official.json
cd ../browshelf
BROWSHELF_CATALOG_FILE=../browshelf-catalog/catalog.json npm test -- official.test
```

For a new reviewed release, update the app's test fixture from the reviewed file before comparing. The fixture is test-only. It is not an automatic subscription. Record which tests used a physical device. Keep publication separate from review.

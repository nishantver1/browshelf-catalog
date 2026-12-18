# BrowShelf Official

A user-installed catalog of third-party browser games for BrowShelf. Version 1.1.0 has 71 distinct destinations in 12 categories. See [destination checks and exclusions](VERIFICATION.md) before treating any game as device-tested.

The published repository is [nishantver1/browshelf-catalog](https://github.com/nishantver1/browshelf-catalog). Its official raw address is below.

```text
https://raw.githubusercontent.com/nishantver1/browshelf-catalog/main/catalog.json
```

The release file is [catalog.json](catalog.json). In BrowShelf, choose **Browse → Sources → Preview official catalog** or paste the raw URL and choose **Preview catalog**. Review the address and metadata before confirming. Adding a source downloads metadata only. Pick games separately in **Catalogs** to save them. Refreshes are manual. A failed refresh keeps the last valid snapshot.

## Community

[Suggest a game or report an issue](https://github.com/nishantver1/browshelf-catalog/issues/new/choose). BrowShelf also prepares editable GitHub drafts under Settings → Community and in game details. Review before sharing. Never include private data. See [contribution guidelines](CONTRIBUTING.md), [game verification](GAME_VERIFICATION.md) and [maintenance and releases](MAINTENANCE.md).

## Local checks

Use Node 24.3 or later with npm. The only direct development dependency is Ajv for draft-07 JSON Schema validation. No game site is contacted by these checks.

```bash
npm ci --ignore-scripts
npm test
```

[The schema](catalog.schema.json) defines a stricter editorial subset of BrowShelf schema 1. The script also checks UTF-8 size, plain text, timestamps, modes, unique IDs and titles, normalized addresses and HTTPS. The GitHub workflow runs on pushes and pull requests with read-only repository access. It never publishes anything. For release acceptance run [the app's parser and database tests](CONTRIBUTING.md) too.

## Content and rights

The [MIT license](LICENSE) covers original metadata and tools in this repository. Third-party names identify destinations. The authors of those sites retain their games, marks and artwork. This catalog includes no game code, artwork, access credentials or executable extensions. Access conditions, accounts, paywalls and site availability can change.

# BrowShelf Official

A user-installed catalog of third-party browser games for BrowShelf. Version 1.0.0 has 56 distinct destinations in 11 categories. See [destination checks and exclusions](VERIFICATION.md) before treating any game as device-tested.

The planned repository is `nishantver1/browshelf-catalog`. The raw address is reserved pending publication and independent verification.

```text
https://raw.githubusercontent.com/nishantver1/browshelf-catalog/main/catalog.json
```

The release file is [catalog.json](catalog.json). Once hosted, paste its direct raw HTTPS address into **Browse → Sources → Preview catalog**. Review the address and metadata before confirming. Adding a source downloads metadata only. Pick games separately in **Catalogs** to save them. Refreshes are manual. A failed refresh keeps the last valid snapshot.

## Local checks

Use Node 24.3 or later with npm. The only direct development dependency is Ajv for draft-07 JSON Schema validation. No game site is contacted by these checks.

```bash
npm ci --ignore-scripts
npm test
```

[The schema](catalog.schema.json) defines a stricter editorial subset of BrowShelf schema 1. The script also checks UTF-8 size, plain text, timestamps, modes, unique IDs and titles, normalized addresses and HTTPS. The GitHub workflow runs on pushes and pull requests with read-only repository access. It never publishes anything. For release acceptance run [the app's parser and database tests](CONTRIBUTING.md) too.

## Content and rights

The [MIT license](LICENSE) covers original metadata and tools in this repository. Third-party names identify destinations. The authors of those sites retain their games, marks and artwork. This catalog includes no game code, artwork, access credentials or executable extensions. Access conditions, accounts, paywalls and site availability can change.

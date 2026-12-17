# Contributing to BrowShelf Official

A GitHub issue is enough to suggest a game. You do not need to edit JSON. Search [the catalog](catalog.json) and [existing issues](https://github.com/nishantver1/browshelf-catalog/issues) first.

## Choose a report

- [Suggest a game](https://github.com/nishantver1/browshelf-catalog/issues/new?template=suggest-game.md) with an original description and a public publisher URL.
- [Report a broken game](https://github.com/nishantver1/browshelf-catalog/issues/new?template=broken-game.md) for unavailable websites, incorrect destinations, metadata, duplicates and other catalog problems.
- [Report WebView compatibility](https://github.com/nishantver1/browshelf-catalog/issues/new?template=webview-compatibility.md) for loading or filtering failures. Describe the result in the external browser separately.

Issues and pull requests are public. Use a public game name or stable catalog ID. Never include a private URL, URL parameters, login details, tokens, cookies, browsing history, Library records, reminders, blocking statistics or raw logs. If you accidentally disclose a credential, revoke it promptly and contact the repository maintainer about removing sensitive content. Do not quote the secret again.

## Propose an edit

Create a branch or fork. Change only the affected entries in catalog.json and record evidence in [VERIFICATION.md](VERIFICATION.md). Use plain original wording and the existing categories. Keep the release version and timestamp for the maintainer. Do not add artwork, scripts, extensions, adverts, affiliate links or executable instructions. Respect publisher rights, terms, access restrictions and the [repository license](LICENSE).

Use Node 24.3 or later and npm.

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

Open a pull request using the checklist. Explain what was verified and what remains uncertain. Passing automated validation does not establish live website availability.

## Maintainer review

1. Triage the report as a new destination, metadata correction, availability problem, duplicate or player issue. Search existing IDs, normalized URLs, publisher names, alternate domains and open reports. Request only public, reproducible evidence.
2. Follow the [game verification guide](GAME_VERIFICATION.md). Record the review date, public evidence and limitations. Defer candidates without adequate evidence. A reported 503 alone does not establish permanent unavailability or an embedded-browser restriction.
3. Inspect the actual diff, especially host changes. Preserve stable identifiers, original descriptions and release history. Review repository tooling changes separately from catalog edits. Never execute submitted game code or unreviewed workflow changes to verify a destination.
4. Run validation, review the read-only GitHub Actions check and follow [the release procedure](MAINTENANCE.md). Resolve the issue with the outcome, evidence and release number when available.

# Experts’ First Exam

The [website](https://expertsfirstexam.github.io/) describes the EFE benchmark, its 88 domains in 22 fields and its scoring method. The public catalogue includes 58 core and 30 joint domains.

## Browse the benchmark

- [Domains](https://expertsfirstexam.github.io/#/domains) supports search across domain names, fields and illustrative tasks. Use the field selector or the Core and Joint filters to narrow results.
- [Taxonomies](https://expertsfirstexam.github.io/#/taxonomy) — search by topic, browse by field, expand groups and print a domain’s taxonomy.
- [How it works](https://expertsfirstexam.github.io/#/how) explains pass rates and rubric scores.
- [Leaderboard](https://expertsfirstexam.github.io/#/leaderboard) describes the planned January 2027 release for 15–20 models and agents.
- [Contribute](https://expertsfirstexam.github.io/#/contribute) links to the task proposal form and offers an email alternative.

The homepage graphic has one dot for each domain. Hover or focus a dot to preview an example. Select it to open the domain. Drag the graphic or use the arrow buttons to change fields. The field name opens its directory.

## Edit and build

Open `index.html` directly or serve the repository root. The page embeds its fonts, data, style and code. Navigation uses hash routes and works offline. External links require a connection.

- `src/data.json` holds fields, domains, examples, public taxonomies, release targets and scoring rules.
- `src/template.html` provides metadata, settings and field illustrations.
- `src/app.js` renders the pages, search controls and interactive graphic.
- `src/style.css` includes light, dark, mobile and print styles.
- `src/formurl.txt` supplies the proposal form address.

Run `python src/build.py` at the repository root to regenerate the page using the fonts already embedded in the existing index. To replace the fonts, pass a directory containing the Fontsource 5.1.0 Inter and JetBrains Mono packages, the form URL and output file as the three positional arguments. Both font families use the SIL Open Font License.

## Update a taxonomy

Keep the domain code and slug stable. Use `scope` for the domain description and `taxonomy` for its public topic groups. The site uses the same data for browsing, searching and printing.

The build verifies a digest of the approved topics. If you update topics, review the data for publication before replacing the digest in `src/build.py` with the value reported by the build.

The category views summarize public subject labels in English. Only include material cleared for public use. Keep source documents, participant lists, private tasks, answer keys, review notes and workspace credentials outside the repository.

## Links

Domain pages use `#/d/<slug>`, their classifications use `#/taxonomy/<slug>`, and filtered field pages use `#/domains/<field-id>`. Existing links under `#/b/`, `#/benchmarks`, `#/results`, `#/d/cry` and `#/d/mat` remain supported.

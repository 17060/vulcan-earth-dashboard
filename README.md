# Vulcan Earth Assessment

A **standalone public website** that reads Earth’s geopolitics through a Vulcan lens — real public data, fictional framing.

**Open the site:** [`index.html`](./index.html)

No install. No build step. Works in any modern browser.

## Visit locally

```bash
# macOS
open index.html

# or any static server
python3 -m http.server 8080
# then open http://localhost:8080
```

## What’s on the site

- Welcoming landing hero for general visitors
- Plain-language “what is this?” section
- Interactive assessment: Overview, Economy, Military, Nuclear, Diplomacy, Technology, Demographics, Climate, First Contact
- Logical verdicts + public data sources

## Publish (GitHub Pages)

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Build and deployment**
3. Source: **Deploy from a branch**
4. Branch: `main` / folder: `/ (root)`
5. Save — the site will be at `https://<user>.github.io/vulcan-earth-dashboard/`

Root `index.html` is the entry point. `.nojekyll` is included so Pages serves files as-is.

```bash
./scripts/publish-to-github.sh
```

## Other files

| File | Description |
|------|-------------|
| `index.html` | **Public website** (start here) |
| `vulcan-earth-assessment.html` | Redirects to `index.html` (legacy bookmark) |
| `canvases/vulcan-earth-assessment.canvas.tsx` | Cursor Canvas panel |
| `scripts/audit-dashboard.js` | Consistency checks for the classic dashboard data shape |

## Data sources

Public data embedded in the site (as of mid-2026):

- IMF World Economic Outlook (April 2026)
- SIPRI military expenditure & nuclear forces (2025–2026)
- UNCTAD / WTO trade reports (2025–2026)
- IEA Global Energy Review (2026)

Vulcan commentary is fictional framing atop real figures.

## License

MIT — fan project, not affiliated with CBS / Paramount.

# Vulcan Earth Dashboard

Geopolitical assessment of **Sol III** (Earth), framed through Vulcan Science Directorate logic — Surakian analysis, IDIC principles, and First Contact readiness. Built as [Cursor Canvas](https://cursor.com) files and a standalone HTML dashboard.

## Files

| File | Description |
|------|-------------|
| `vulcan-earth-assessment.html` | **Standalone dashboard** — open in any browser, works offline |
| `canvases/vulcan-earth-assessment.canvas.tsx` | **Cursor Canvas panel** — interactive charts, domain tabs, logical verdicts |

## How to use

### Standalone HTML (no Cursor)

Open **`vulcan-earth-assessment.html`** in any browser — double-click the file, or:

```bash
open ~/Projects/vulcan-earth-dashboard/vulcan-earth-assessment.html
```

Pure HTML/CSS/JS — no install or build step.

### Cursor Canvas (IDE panel)

1. Clone this repo (or copy `canvases/` into your Cursor project's `canvases/` directory).
2. Open `canvases/vulcan-earth-assessment.canvas.tsx` in Cursor.
3. Open the canvas beside the chat to interact with charts and domain tabs.

Canvases import only from `cursor/canvas` (provided by Cursor). No `npm install` required inside Cursor.

## Data sources

Public data embedded in the dashboards (as of mid-2026):

- IMF World Economic Outlook (April 2026)
- SIPRI military expenditure & nuclear forces (2025–2026)
- UNCTAD / WTO trade reports (2025–2026)
- IEA Global Energy Review (2026)

Vulcan commentary is fictional framing atop real figures.

## Publish to GitHub

```bash
cd ~/Projects/vulcan-earth-dashboard
./scripts/publish-to-github.sh
```

## License

MIT — fan project, not affiliated with CBS / Paramount.

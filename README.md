# HTTP Link Validator Framework (Playwright)

[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)](#requirements)
[![Playwright](https://img.shields.io/badge/playwright-1.52.0-blue)](#requirements)
> **CI badge tip:** once this repo is on GitHub, replace the CI badge with your workflow badge URL for accurate status.
[![CI Status](https://img.shields.io/badge/CI-GitHub_Actions-informational)](#ci)

A Playwright-based validation framework that crawls a list of routes, extracts links, validates them in parallel, classifies issues (**broken / soft-404 / env-mismatch**), and generates **JSON artifacts** plus a **single HTML Page Analytics report attached once** to the Playwright HTML report.

> **One-time setup, repeatable execution, stakeholder-friendly reporting.**

---

## Table of contents
- [Key features](#key-features)
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [Usage](#usage)
- [Reports and artifacts](#reports-and-artifacts)
- [Architecture](#architecture)
- [CI](#ci)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

---

## Key features

- ✅ **Link validation**: detects working vs broken links (status codes, redirects, timeouts)
- ⚠️ **Soft-404 detection**: detects pages that return `200` but behave like “not found”
- 🔒 **Environment mismatch detection**: flags links pointing to the wrong host/environment
- 📈 **Page analytics**: title, H1, canonical, link counts, timings, timestamps
- 🧩 **Chunk execution**: split large route sets across multiple runs / CI jobs
- 🧾 **Single HTML analytics attachment**: one clean attachment per run in Playwright report

---

## Requirements

- Node.js >=20
- npm (comes with Node)
- Playwright browsers (installed via `npm run install:browsers`)

---

## Quick start

### 1) Install
```bash
npm install
npm run install:browsers
```

### 2) Run link validation
```bash
npm run test:links
```

### 3) Open the Playwright HTML report
```bash
npm run report:open
```

---

## Configuration

Create an optional `.env` file in the repo root:

```ini
BASE_URL=https://stg.hdsupplysolutions.com
ENV_NAME=stg

ROUTES_FILE=src/test/data/routes.json

CHUNK_INDEX=1
CHUNK_TOTAL=6

REQUEST_TIMEOUT_MS=15000
MAX_CONCURRENCY=8

SOFT404_TITLE_REGEX=(page not found|404)
SOFT404_BODY_REGEX=(page not found|we can't find|does not exist)

MISMATCH_ALLOWLIST_HOSTS=
```

### Updating routes
Edit:
- `src/test/data/routes.json`

Routes should be path-only (ex: `/ns/hvac-regulations`). The framework builds full URLs using `BASE_URL`.

---

## Usage

### Run a specific chunk
```bash
CHUNK_INDEX=2 CHUNK_TOTAL=6 npm run test:links
```

Chunking uses deterministic distribution so there’s no overlap across chunks.

---

## Reports and artifacts

### 1) Stakeholder view (Playwright HTML report)
Open the report and find the test:
- **📊 Page Analytics HTML Attachment**

It contains the attachment:
- **page-analytics-report.html**

This is a readable, table-based report for non-technical users.

### 2) Engineering view (JSON artifacts)
All artifacts are written to:
- `artifacts/`

Key files:
- `artifacts/broken-links.json` ✅ start here
- `artifacts/working-links.json`
- `artifacts/soft404-links.json`
- `artifacts/env-mismatch-links.json`
- `artifacts/page-analytics.json`
- `artifacts/page-analytics-report.html`
- `artifacts/link-results.json` (full combined output)

---

## Architecture

![Architecture diagram](docs/architecture.svg)

### Folder structure
```
src/test/
  data/          routes.json
  specs/         main validation + finalizer
  support/       global analytics store
  utils/         link checks + soft404 + mismatch logic
artifacts/       generated outputs
playwright-report/  Playwright HTML report
```

### Execution flow (high level)
1. Load routes from `routes.json`
2. Slice by `CHUNK_INDEX/CHUNK_TOTAL`
3. Navigate each page and collect analytics
4. Extract links (HTML + SVG) and normalize/de-dupe
5. Validate links in parallel (`MAX_CONCURRENCY`)
6. Detect soft-404 and env mismatches
7. Write JSON outputs to `artifacts/`
8. Generate a single `page-analytics-report.html`
9. Attach that HTML **once** to the Playwright report

---

## Demo screenshots

Add screenshots to `docs/screenshots/` and they will render here.

Suggested images:
- `docs/screenshots/report-home.png`
- `docs/screenshots/report-analytics-attachment.png`
- `docs/screenshots/broken-links-json.png`

Example markdown (once you add files):
```md
![Report home](docs/screenshots/report-home.png)
![Analytics attachment](docs/screenshots/report-analytics-attachment.png)
![Broken links JSON](docs/screenshots/broken-links-json.png)
```

---

## CI

GitHub Actions workflow is included:
- `.github/workflows/ci.yml`

It runs link validation in a **matrix of chunks** (default 6).
Artifacts uploaded per chunk:
- `playwright-report/`
- `test-results/`
- `artifacts/`

### Recommended repo variables (GitHub → Settings → Variables)
- `BASE_URL`
- `ENV_NAME`

If not set, workflow falls back to `https://stg.hdsupplysolutions.com` and `stg`.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Security

See [SECURITY.md](SECURITY.md).

---

## License

MIT — see [LICENSE](LICENSE).

# CertiScholar Public Portal (`certischolar-web`)

[![Live Site](https://img.shields.io/badge/Live_Site-certischolar.company-111827?style=for-the-badge)](https://certischolar.company)
[![React 19](https://img.shields.io/badge/React-19-087ea4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

`certischolar-web` is the public-facing website and institutional scholarship directory for **CertiScholar** at Lovely Professional University. It allows prospective applicants, parents, and CSR partners to explore active scholarship programs, run a client-side eligibility pre-check, read program guides, switch UI languages and font scales, and route into role-scoped authentication without exposing any protected portal bundle.

Note: Clicking the preview images below opens the deployed public portal at `certischolar.company` in the current tab (use `Ctrl + Click` or middle-click to open in a new tab).

[![CertiScholar Public Landing Page](docs/screenshots/public-landing.png)](https://certischolar.company)

[![CertiScholar Public Scholarships Directory](docs/screenshots/public-scholarships.png)](https://certischolar.company/scholarships)

---

## Table of Contents

- [Why This Portal Exists](#why-this-portal-exists)
- [Features and Routes](#features-and-routes)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [End-User Guide](#end-user-guide)
- [Project Structure](#project-structure)
- [Verification](#verification)
- [Contributing](#contributing)
- [License](#license)

---

## Why This Portal Exists

Students searching for financial aid need a fast, trustworthy way to see real institutional deadlines, required documents, and baseline eligibility criteria before creating an account or uploading private files. Keeping public marketing and discovery isolated inside `certischolar-web` minimizes initial load size and avoids bundling internal reviewer, committee, or admin interfaces into anonymous traffic.

---

## Features and Routes

- **Public Landing (`/`)**: Institutional hero, 4-pillar verification workflow, live scholarship preview fetched from `certischolar-core`, FAQ accordion, and partner CTA.
- **Scholarship Directory (`/scholarships`, `/scholarships/:id`)**: Live filtering by category, education level, keyword search, eligibility calculator (marks percentage and household income), and deadline calendar view.
- **Institutional Guides (`/about`, `/features`, `/how-it-works`, `/institutions`, `/agencies`, `/resources`, `/faq`, `/contact`, legal pages)**: Detailed role workflows, CSR partner onboarding overview, and accessibility support.
- **Global Accessibility & Localization**: `i18next` multi-language switcher and persistent font scaling (`A-`, `A`, `A+`) shared through React Context (`PreferencesContext`).
- **Role Sign-In Dispatcher (`PortalLoginModal`)**: Clean modal selector routing users into Student, Reviewer, Committee, Admin, or Agency authentication at `auth.certischolar.company`.

---

## Architecture

```mermaid
flowchart LR
    Visitor["Prospective Student / Partner"] -->|HTTPS| Web["certischolar-web (:3000)"]
    Web -->|GET /api/v1/schemes/| Core["certischolar-core (:8000)"]
    Web -->|Sign In / Get Started| Auth["certischolar-auth (:8080)"]
    Auth -->|Role Assertion| Portals["student / reviewer / committee / admin / agency"]
```

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| Framework | React 19 (`Suspense` + `React.lazy` code-split public routes) |
| Build & Lint | Vite, Oxlint (`oxlint`), Bun |
| Styling & Motion | Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Lucide React |
| Internationalization | `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `i18next-http-backend` |

---

## Quick Start

### Prerequisites
- [Bun](https://bun.sh/) (`>= 1.1`)
- Running `certischolar-core` API on `http://127.0.0.1:8000` for live scholarship catalog data

### Run Locally
```bash
cp .env.example .env
bun install
bun run dev
```
Open `http://localhost:3000`. Vite proxies `/api/v1/` requests to `http://127.0.0.1:8000` by default.

---

## Environment Variables

| Variable | Description |
| :--- | :--- |
| `VITE_AUTH_PORTAL_URL` | Origin of the Go authentication gateway (for example `https://auth.certischolar.company`) |
| `VITE_CORE_API_URL` | Origin of the Django REST API (`https://...`) or empty when proxied under same origin |
| `VITE_STUDENT_PORTAL_URL` | Deployed Student Portal origin for `Get Started` and CTA routing |
| `VITE_AGENCY_PORTAL_URL` | Deployed Agency Partner Portal origin |
| `VITE_ADMIN_PORTAL_URL` | Deployed Institutional Admin Portal origin |

---

## End-User Guide

1. Visit `/` or `/scholarships` to browse open scholarships without signing in.
2. Enter your latest academic percentage and household annual income in the `/scholarships` quick fit calculator to filter matching schemes.
3. Click any scholarship card to view benefits, required documents, selection stages, and submission deadline.
4. Click **Login** or **Get Started** to choose your role workspace and authenticate through `auth.certischolar.company`.

---

## Project Structure

```text
certischolar-web/
├── public/                 # Static imagery, favicon, and i18n locale assets
├── src/
│   ├── components/         # Header, Footer, PortalLoginModal, shared UI
│   ├── contexts/           # PreferencesContext (language and font scale state)
│   ├── pages/public/       # Lazy-loaded Landing, About, Scholarships, FAQ, Legal views
│   └── utils/              # Route resolution and portal navigation helpers
├── tests/                  # Public frontend tests (bun test)
├── .env.example            # Frontend runtime configuration template
├── package.json            # Scripts: dev, build, lint, test, preview
└── vite.config.js          # Vite + Tailwind v4 + /api/v1 proxy config
```

---

## Verification

```bash
bun run lint
bun test
bun run build
```

---

## Contributing

1. Read [AGENTS.md](https://github.com/SekhSujonHaque2005/workspace-CertiScholar-/blob/main/AGENTS.md) in the master workspace for institutional truthfulness, accessibility (`>= 4.5:1` contrast, `inert` modals, zero native `<select>`, zero emoji), and layout standards.
2. Keep `certischolar-web` free of authenticated portal code; role-specific workflows belong in their dedicated portal repositories.
3. Run `bun run lint`, `bun test`, and `bun run build` before committing changes.

---

## License

Released under the [MIT License](LICENSE). See the root [CertiScholar Workspace README](https://github.com/SekhSujonHaque2005/workspace-CertiScholar-) for sibling services.

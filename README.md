# ExplainOps

**ExplainOps** is a DevOps observability dashboard concept aimed at teams running containerized workloads. The idea is to move from raw alerts and scattered logs to **plain-language root cause explanations**—so you spend less time guessing and more time fixing.

The UI is built as a single-page React app with a marketing landing flow and an in-app console. Today it uses **mock issues, metrics, and graphs** to demonstrate the experience; wiring it to real Docker, log streams, and an AI backend is the natural next step.

## The idea

Modern stacks produce floods of metrics and log lines. Traditional dashboards show *that* something failed, but not always *why* or *what to do next*. ExplainOps frames the product around:

- **AI-assisted root cause** — Summaries that connect symptoms (latency, errors, degraded health) to likely causes and remediation hints.
- **System context in one place** — Overview of active issues, an AI “system brief,” performance trends, and drill-down into individual incidents.
- **Topology and flow** — System graph, dataflow views, and log exploration so you can correlate services without tab-hopping.

Tagline from the app: *Stop guessing. Start knowing.*

## What’s in the app

| Area | Description |
|------|-------------|
| **Landing** | Product story, feature tour, and entry into the dashboard. |
| **Overview** | Issue list, AI system brief, performance snapshot; open an issue for detail. |
| **System Graph** | Visual map of services and dependencies (demo data). |
| **Dataflow** | Request / data path exploration (demo). |
| **Performance** | Latency and resource-oriented views (demo). |
| **Logs** | Terminal-style log viewer with filtering (demo). |
| **Analyze** | Charts (Recharts), error trends, and cause breakdowns (demo). |
| **Alerts** | Active incidents (linked to issues), rules, and notifications (demo). |
| **Settings / Help** | Configuration and help placeholders. |

The shell includes **environment switching**, **on-call read-only banner**, **last sync / collector / ingest** hints, and a **“Connected to local daemon”** line to mirror a future agent-backed deployment.

## MVP demo scenario (mock)

The demo data is centered on **`ISSUE-001`**: `auth-service` failing against an unstable **`postgres-db`** (connection refused, restart loop), with consistent numbers across Overview, Analyze, Performance, and Dataflow.

Suggested walkthrough:

1. From **Landing**, click **Launch App**.
2. **Overview** — Note the metrics strip, **AI System Brief**, and **Primary investigation** (`ISSUE-001`). Open the issue from the card or the issues list.
3. **Issue detail** — Walk through ranked hypotheses, correlation timeline, evidence, log excerpts, playbook checklists, and **Open in logs / System graph / Dataflow**.
4. **Logs** — Confirm filters and search (e.g. `connection refused`) and the evidence window subtitle.
5. **System Graph** — See `auth-service` focused when opened from the issue (side panel).
6. **Dataflow** — Default trace **`TRC-9041`** (`GET /api/v1/users/me`, auth → DB pool failure); deep link from the issue selects the same trace.
7. **Performance** — Default slow request **`PTRC-8822`** matches the auth/postgres story; incident window label matches `mvpContext`.
8. **Alerts** — Under **Active incidents**, open **`INC-1042`** to jump back to **`ISSUE-001`** detail.

Shared constants live in `src/data/mockData.ts` (`mvpContext`, `mockIssues`, `mockIncidents`, extended `Issue` fields).

## Tech stack

- **React 19** + **TypeScript**
- **Vite 6** for dev and build
- **Tailwind CSS 4** (via `@tailwindcss/vite`)
- **Motion** for landing animations
- **Lucide React** for icons
- **Recharts** for analytics charts
- **react-zoom-pan-pinch** for zoomable graph views

Optional: **`@google/genai`** is listed as a dependency, and `vite.config.ts` can inject `GEMINI_API_KEY` from the environment for future AI calls—there is no live model integration in the current mock UI.

## Getting started

```bash
cd explainops
npm install
npm run dev
```

The dev server is configured for port **3000** (see `package.json`). Open the URL shown in the terminal (e.g. `http://localhost:3000`).

Other scripts:

- `npm run build` — production build to `dist/`
- `npm run preview` — serve the built app
- `npm run lint` — TypeScript check (`tsc --noEmit`)

## Optional environment

For future Gemini integration, you can add a `.env` file with:

```env
GEMINI_API_KEY=your_key_here
```

Vite loads this in `vite.config.ts` as `process.env.GEMINI_API_KEY` at build time.

## Project layout

- `src/App.tsx` — Shell: sidebar, tabs, environment picker, routing between views.
- `src/components/` — Feature screens (Home, IssueDetail, SystemGraph, etc.).
- `src/data/mockData.ts` — `mvpContext`, demo issues, incidents, logs, and shared MVP fields.

---

ExplainOps is a **prototype / demo** of the product vision: an ops console that explains failures in context, not just displays them.

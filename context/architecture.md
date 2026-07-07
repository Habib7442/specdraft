# Architecture

## Stack

| Layer                          | Tool                     | Purpose                                          |
| ------------------------------ | ------------------------ | ------------------------------------------------ |
| Framework                      | Next.js 16 (App Router)  | Full stack framework                             |
| Auth + DB + Storage + Realtime | InsForge                 | Entire backend                                   |
| Cloud browser                  | Browserbase              | Product scraping — headless URL page fetching    |
| AI model                       | Gemini 2.5 Flash         | Spec extraction, normalization, structured JSON |
| Analytics                      | PostHog                  | Event tracking and dashboard charts              |
| PDF generation                 | @react-pdf/renderer      | Proposal & FF&E spec PDF rendering               |
| Styling                        | Tailwind CSS + shadcn/ui | UI components and styling                        |
| Language                       | TypeScript strict        | Throughout                                       |

---

## Folder Structure

```
/
├── AGENTS.md
├── context/
│   ├── project-overview.md
│   ├── architecture.md
│   ├── ui-tokens.md
│   ├── ui-rules.md
│   ├── ui-registry.md
│   ├── code-standards.md
│   ├── library-docs.md
│   ├── build-plan.md
│   └── progress-tracker.md
├── app/
│   ├── layout.tsx                          → Root layout, PostHog provider
│   ├── page.tsx                            → Homepage (marketing + entry)
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx                   → Login page
│   │   └── callback/
│   │       └── page.tsx                   → OAuth callback handler
│   ├── dashboard/
│   │   └── page.tsx                       → Main projects list and metrics dashboard
│   ├── profile/
│   │   └── page.tsx                       → Firm configuration & branding settings
│   ├── projects/
│   │   ├── page.tsx                       → Project index/creator (redundant with dashboard)
│   │   └── [id]/
│   │       ├── page.tsx                   → Project details / interactive FF&E schedule
│   │       └── proposal/
│   │           └── page.tsx               → Client proposal builder and PDF export customization
│   └── api/
│       ├── scrape/
│       │   └── route.ts                   → Trigger Browserbase + Gemini parser for a product URL
│       ├── parse-file/
│       │   └── route.ts                   → Trigger Gemini multimodal PDF/image parsing
│       └── export/
│           ├── pdf/route.ts               → Generate PDF specs or client proposal
│           └── csv/route.ts               → Generate CSV/Excel exports
├── actions/
│   ├── profile.ts                         → Firm settings mutations
│   ├── projects.ts                        → Projects/Rooms CRUD Server Actions
│   └── items.ts                           → Item CRUD and inline table edits
├── agent/
│   ├── scraper.ts                         → Headless scraping with Browserbase
│   ├── extractor.ts                       → Gemini 2.5 Flash parsing (Zod-structured JSON outputs)
│   └── types.ts                           → Sourcing and extraction types
├── components/
│   ├── ui/                                → shadcn/ui primitive primitives
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── homepage/
│   │   ├── Hero.tsx
│   │   └── Features.tsx
│   ├── dashboard/
│   │   ├── StatsBar.tsx
│   │   └── ProjectList.tsx
│   ├── project/
│   │   ├── RoomsNavigation.tsx
│   │   ├── ScheduleTable.tsx              → The interactive spreadsheet component
│   │   ├── ItemDialog.tsx                 → Manual entry/editing modal
│   │   ├── ScraperInput.tsx               → Paste URL / upload PDF input box
│   │   └── BudgetProgress.tsx             → Budget tracking indicators
│   └── proposal/
│       ├── ProposalPreview.tsx            → Client proposal PDF mockup
│       └── CustomizeCover.tsx             → Edit proposal title, description
├── lib/
│   ├── insforge-client.ts                 → InsForge browser client instance
│   ├── insforge-server.ts                 → InsForge server client
│   ├── browserbase.ts                     → Browserbase session initialization
│   ├── gemini.ts                          → Gemini API configuration (`@google/generative-ai`)
│   ├── posthog-client.ts                  → PostHog browser client
│   ├── posthog-server.ts                  → PostHog server client
│   └── utils.ts                           → Currency, markup multipliers, unit converter helpers
└── types/
    └── index.ts                           → Shared SpecDraft typescript definitions
```

---

## Data Flow

### Sourcing Schedulers (URL Parse)

```
User inputs URL in room
        ↓
API route: app/api/scrape/route.ts
        ↓
Agent loads page with Browserbase
        ↓
Gemini 2.5 Flash parses DOM text + structures fields
        ↓
Recalculates Client Price using default markup %
        ↓
Writes structured Item into InsForge DB (linked to Room & Project)
        ↓
Client refetches items list
```

### PDF Generation Flow

```
User clicks Export Proposal PDF
        ↓
API route: app/api/export/pdf/route.ts
        ↓
Server loads Project, Rooms, and Items from DB
        ↓
Applies cost toggle filters (omits trade costs if toggled)
        ↓
@react-pdf/renderer renders layout matching firm branding colors
        ↓
Returns PDF file stream directly to browser
```

---

## InsForge Database Schema

### `profiles`
Tracks the designer's personal and firm settings, branding, and billing/markup defaults.

| Column           | Type        | Notes                                          |
| ---------------- | ----------- | ---------------------------------------------- |
| id               | uuid        | References auth.users                          |
| full_name        | text        |                                                |
| email            | text        | Pre-filled from auth                           |
| firm_name        | text        |                                                |
| firm_details     | text        | Billing address, phone, text for exports       |
| logo_url         | text        | Storage URL for firm logo                      |
| default_markup   | numeric     | Default percentage (e.g. 35 for 35%)           |
| brand_color      | text        | Hex color code (e.g. #7C5CFC)                  |
| is_complete      | boolean     | True when all essential profile details filled |
| created_at       | timestamptz |                                                |
| updated_at       | timestamptz |                                                |

### `projects`
Tracks designer's client engagements.

| Column           | Type        | Notes                                          |
| ---------------- | ----------- | ---------------------------------------------- |
| id               | uuid        | Primary key                                    |
| user_id          | uuid        | References profiles                            |
| name             | text        | E.g. "Beachside Villa"                         |
| client_name      | text        | E.g. "John & Jane Doe"                         |
| budget           | numeric     | Optional total project budget                  |
| notes            | text        |                                                |
| created_at       | timestamptz |                                                |
| updated_at       | timestamptz |                                                |

### `rooms`
Rooms partition the project's products.

| Column           | Type        | Notes                                          |
| ---------------- | ----------- | ---------------------------------------------- |
| id               | uuid        | Primary key                                    |
| project_id       | uuid        | References projects                            |
| user_id          | uuid        | References profiles                            |
| name             | text        | E.g. "Primary Bedroom", "Kitchen"              |
| created_at       | timestamptz |                                                |

### `items`
Individual items / spec lines in the schedule.

| Column           | Type        | Notes                                          |
| ---------------- | ----------- | ---------------------------------------------- |
| id               | uuid        | Primary key                                    |
| room_id          | uuid        | References rooms                               |
| project_id       | uuid        | References projects                            |
| user_id          | uuid        | References profiles                            |
| name             | text        | Product title                                  |
| brand            | text        | Manufacturer/Brand name                        |
| category         | text        | E.g. "Lighting", "Seating"                     |
| sku              | text        | SKU/Model number                               |
| dimensions       | text        | Width × Depth × Height                         |
| materials        | text        |                                                |
| finish           | text        | Color, upholstery details, or plating          |
| trade_price      | numeric     | Designer wholesale cost                        |
| retail_price     | numeric     | Standard MSRP (RRP)                            |
| markup           | numeric     | Percentage applied to trade cost (e.g. 35)      |
| client_price     | numeric     | Price charged to client                        |
| currency         | text        | E.g. "USD", "EUR"                              |
| lead_time        | text        | Delivery terms/availability                    |
| image_url        | text        | Product thumbnail URL                          |
| source_url       | text        | Original product URL                           |
| supplier         | text        | Supplier details                               |
| notes            | text        | Designer notes                                 |
| quantity         | integer     | Default is 1                                   |
| confidence_flags | jsonb       | Flag fields requiring verification             |
| created_at       | timestamptz |                                                |
| updated_at       | timestamptz |                                                |

---

## InsForge Storage

| Bucket  | Path                           | Contents                           |
| ------- | ------------------------------ | ---------------------------------- |
| logos   | logos/{user_id}/firm_logo.png  | Branded designer logo              |
| uploads | uploads/{user_id}/{uuid}.pdf   | PDF/Image uploads for extraction   |

Access: authenticated users only, own files only.

---

## Authentication

- Provider: InsForge Auth
- Methods: Google OAuth, GitHub OAuth
- Protected routes: `/dashboard`, `/profile`, `/projects`, `/projects/[id]`, `/projects/[id]/proposal`
- Public routes: `/`, `/login`
- Middleware in `middleware.ts` checks sessions on all protected routes
- On login → redirect to `/dashboard` (or `/profile` if branding is incomplete)

---

## Invariants

Rules the AI agent must never violate:
- API routes contain no UI logic. Components contain no DB logic.
- Agent code in `/agent` never imports from `/components` or `/actions`.
- Server Actions never call agent functions. Agent functions are only called from API routes.
- All InsForge server-side writes use `createInsforgeServer()` — never the browser client.
- No hardcoded hex values in components — use CSS variables defined in `ui-tokens.md`.
- Scraper errors are caught gracefully: if a URL fails to scrape, return an empty template with a flag instead of crashing.
- Browserbase sessions are always ended cleanly using `browserbase.sessions.update` or `close`.
- Always scope InsForge queries to the current `user_id`.
- `client_price` is always recalculated using `trade_price * (1 + markup/100)` when either column is edited.

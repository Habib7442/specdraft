# Build Plan

## Core Principle

All visual layouts are implemented first with mock structures and static components — verified visually before business logic is connected. Every feature must be visible and interactive (using local mock states) before hooking up databases, AI calls, or scrapers.

---

## Phase 1 — Foundation

### 01 Homepage
Build the SpecDraft homepage introducing the value proposition of automation for interior designers.

**UI:**
* Navbar — SpecDraft logo, Dashboard, Projects, Profile links, "Start Sourcing" CTA button.
* Premium Hero Section — Headline, subheadline, visual mockup of the interactive FF&E schedule.
* Features grid — Sourcing Scraper, Intelligent Markup Engine, Branded Client Proposals.
* Footer.

**Logic:**
* Auth redirect check — CTA buttons link to `/login` if unauthenticated, `/dashboard` if authenticated.

---

### 02 Auth
Set up InsForge authentication.

**UI:**
* Login Page — Clean login card with Google and GitHub OAuth options.

**Logic:**
* OAuth callback logic.
* Session management.
* Middleware protecting `/dashboard`, `/profile`, `/projects`, `/projects/[id]`, `/projects/[id]/proposal`.

---

### 03 PostHog Initialization
Set up event capturing before building functional features.

**Logic:**
* Initialize PostHog client (wrapped in root layout) and server clients.
* `posthog.identify()` on login, `posthog.reset()` on logout.

---

### 04 Database Schema
Configure tables and storage buckets in InsForge.

**Logic:**
* Create `profiles`, `projects`, `rooms`, `items` tables.
* Configure Row-Level Security (RLS) policies scoped to `user_id`.
* Create `logos` and `uploads` storage buckets.

---

## Phase 2 — Profile & Branding

### 05 Profile Page — Full UI
Build the designer's settings panel.

**UI:**
* Firm Profile Form — Full Name, Firm Name, Contact Info, Default Markup % (input), Hex Brand Color (picker).
* Logo Section — Drag-and-drop file upload for the firm logo.
* Completion tracker ring/banner.

---

### 06 Profile Save & Branding Logic
Connect the settings page to backend actions.

**Logic:**
* Save profile settings to `profiles`.
* Upload logo file to `logos/{user_id}/firm_logo.png`, save URL.
* Set `is_complete` to true once name, firm name, logo, and markup are populated.
* Toggle incomplete banner on dashboard based on profile completion status.

---

## Phase 3 — Projects & Rooms

### 07 Projects Dashboard
Create the dashboard interface listing active projects.

**UI:**
* Stats Bar — Active Projects, Total Items Sourced, Markup Revenue, Budget Status.
* Project cards grid showing name, client, item count, total spend, and progress bar.
* "New Project" modal form.

**Logic:**
* Server Actions for creating, viewing, and deleting projects.

---

### 08 Room Organizer
Allow designers to divide their projects into rooms.

**UI:**
* Project Detail page layout — sidebar room lists (Living Room, Kitchen, etc.) and a "Create Room" form.
* Empty states for rooms with no products.

**Logic:**
* Server Actions for Room creation and linking to Project IDs.

---

## Phase 4 — Product Sourcing Scraper & AI

### 09 URL Scraper Page Input
Provide input components to paste URLs.

**UI:**
* Scraper input bar positioned above the schedule table.
* Paste URL input field, Room selection dropdown, and a "Source Product" button.
* Loading skeletons and progress indicators during fetching.

---

### 10 Browserbase + Gemini Scraper Pipeline
Connect the scraper endpoint.

**Logic:**
* API route `/api/scrape` receives a product URL and target Room ID.
* Browserbase headless browser loads page DOM text.
* Gemini 2.5 Flash receives DOM content + page details.
* Structured extraction (Zod schema) returns name, brand, SKU, dimensions, finish, lead time, image URL, and price.
* Prices are normalized to numbers. Confidence scores are assessed.
* Save generated item into `items` table, preset default markup.

---

### 11 PDF/Image Tear Sheet Extraction
Allow file uploads.

**UI:**
* File upload slot inside the sourcing input container.
* Supports drag-and-drop files (.pdf, .png, .jpg).

**Logic:**
* API route `/api/parse-file` uploads buffer to `uploads/` bucket.
* Feeds file bytes to Gemini 2.5 Flash/Pro multimodal parser.
* Returns extracted specs, overlays them onto the form for review, and writes to database.

---

## Phase 5 — FF&E Schedule Spreadsheet

### 12 Interactive Schedule Grid
Implement the core grid interface for managing products.

**UI:**
* Spreadsheet-like schedule grid grouped by room headers.
* Column rows displaying: Image Thumbnail, Name, Brand, SKU, Dimensions, Cost (Trade), Markup %, Client Price, Qty, Total, Confidence Flags.
* Row hover states and delete/move room buttons.

---

### 13 Inline Editing & Pricing Engine
Convert static cells to inputs.

**Logic:**
* Enable inline clicks on Cost, Markup %, Qty, and text cells.
* Recalculate Client Price instantly on edit: `trade_price * (1 + markup / 100)`.
* Compute Room subtotals and overall Project budget meter status.
* Display warnings/highlight badges next to fields with low-confidence flags.

---

## Phase 6 — Proposal & PDF Exports

### 14 Client Proposal Preview
The mock presentation view.

**UI:**
* `/projects/[id]/proposal` page.
* Customize Title, Cover image choice, and Intro text.
* Clean visual cards showing product photos, name, details, and client prices (no markup visible).
* Toggle Switch: "Hide trade costs & markups" (active by default).

---

### 15 PDF Render Engine
Generate branded deliverables.

**Logic:**
* Setup `@react-pdf/renderer` templates for:
  1. Branded FF&E Specification Sheets (table view).
  2. Client Proposals (portrait/card layouts).
* Export PDF actions read brand colors and logo from `profiles`.
* Endpoint `/api/export/csv` generates CSV streams of active specs.

---

## Phase 7 — Analytics

### 16 PostHog Dashboard Metrics
Add visual charts.

**UI:**
* Analytics section in `/dashboard` using `recharts`:
  * Cumulative Sourced Items Over Time.
  * Project Budgets vs. Current Spend comparison.
  * Markup Revenue generated by active specifications.

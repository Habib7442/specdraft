# PRD — SpecDraft (working title)

**One-liner:** AI tool that turns any product link into a complete FF&E spec — and turns the schedule into a client-ready proposal — in minutes instead of hours.
**For:** solo & small-studio interior designers, worldwide.
**Version:** 1.0  ·  **Last updated:** 2026-06-29  ·  **Status:** MVP definition

---

## 1. Problem

Interior designers lose the most time on the least glamorous part of the job: **sourcing products and building spec sheets / FF&E schedules.**

- A single residential project can have **90+ items across 25+ suppliers** — each requiring manual copy-paste of name, SKU, dimensions, finish, price, lead time, and image into a spreadsheet. That's ~90 manual data-entry operations per project.
- The current "system" for most solo designers is **screenshots, browser bookmarks, and a spreadsheet.**
- Then they rebuild that same data *again* by hand into a **client proposal** (Word/Excel) — hours more.
- Existing tools are either **manual** (Programa, Fohlio — you still type everything), **bloated and disliked** (Houzz Pro, $399/mo), **accounting-heavy/enterprise** (Studio Designer), or **early/shallow on AI** (Planify).

**No tool does the one thing designers want: paste a link, get a clean spec, and generate the proposal automatically.** That's the wedge.

---

## 2. Objective & Vision

**MVP objective:** let a designer build a complete, accurate FF&E schedule from product links/PDFs and export a branded client proposal — cutting hours of admin to minutes.

**Vision:** own the **sourcing → spec → proposal → (later) revision & procurement** loop with an AI-native, fast, affordable tool that designers love because it gives them their evenings back.

---

## 3. Target User

- **Primary:** solo interior designers and small studios (1–5 people), residential-focused (≈70% of the market). Often non-technical, design-led, spreadsheet-fatigued.
- **Secondary:** e-designers, stagers, decorators, FF&E-heavy commercial designers.
- **Geography:** start English-first (US/UK/AU/Canada — ~126k US designers / 17,500 US firms alone). Expand to high-growth underserved markets later (India 8.16% CAGR, UAE 9.83%).

**Persona — "Maya, solo residential designer":** juggles 3–5 projects, sources from dozens of vendors, dreads spec/proposal nights, already pays for 4–6 disconnected tools, would happily pay to delete the copy-paste.

---

## 4. Goals & Success Metrics

| Goal | Metric | Target |
|---|---|---|
| Kill the time sink | Time to build a 20-item spec sheet | < 10 min (vs hours) |
| Extraction quality | Fields correct on first pass (common suppliers) | ≥ 90% |
| Activation | % of signups who create a project AND export | ≥ 40% |
| Value proof | Self-reported hours saved per project | ≥ 3 hrs |
| Monetization | Free → paid conversion | ≥ 6% |
| Retention | Month-2 retention of paid users | ≥ 80% |

---

## 5. Core Insight & Differentiation

**Insight:** the painful, unsolved part isn't the pretty render (that's a red ocean) — it's the **data plumbing** between finding a product and presenting it to a client. AI extraction collapses it.

**How we beat each incumbent:**

| Competitor | Their weakness | Our edge |
|---|---|---|
| Programa / Fohlio | Manual data entry into spec sheets | **AI auto-extraction** from a link/PDF |
| Planify (£21/mo) | Early AI "fetch", shallow; manual everything else | Higher extraction accuracy + **auto proposal generation** |
| Houzz Pro ($399/mo) | Bloated, lead-gen focus, disliked fees | **Focused, fast, affordable** |
| Studio Designer / Mydoma | Accounting-heavy, steep learning curve | **Simple, designer-first** |
| AI render tools | Commoditized images, no workflow | We own the **workflow after the render** |

**Positioning:** *"The fastest way to spec a project and send a proposal. Paste the link — we do the typing."*

---

## 6. MVP Scope (P0)

> Ship the smallest thing that delivers the "whoa, it just filled in everything" moment + a sendable proposal.

### 6.1 Projects & rooms
- Create a **Project** (client name, project name, optional budget).
- Add **Rooms/Areas** (Living Room, Primary Bath, etc.).

### 6.2 Capture a product — multiple methods
- **Paste a URL** → AI fetches & extracts the spec. *(Primary method.)*
- **Upload a PDF / image / screenshot** (catalog page, tear sheet) → vision AI extracts.
- **Manual add** → blank item the designer fills in.
- *(P1)* **Browser extension** → "Add to SpecDraft" button while browsing a supplier (captures the product **and the designer's logged-in trade price** — see §8.3).

### 6.3 AI extraction → structured spec
Extract and structure these fields (all editable):
`Product name · Brand/Manufacturer · Category · SKU/Model # · Dimensions (W×D×H) · Materials · Finish/Color · Trade/Cost price · Retail/RRP · Currency · Lead time/Availability · Product image · Source URL · Supplier · Notes`
- **Confidence flags:** any low-confidence field (esp. **price**) is visibly flagged for review. Never silently guess a price — wrong pricing costs the designer margin and trust.
- **Normalization:** units (cm/in), currency, lead-time text.

### 6.4 FF&E schedule (the core view)
- Table grouped by room: thumbnail, name, brand, SKU, dimensions, qty, unit price, **markup %**, line total.
- **Markup/pricing engine:** set markup globally, per room, or per item (trade → client price). Show cost, markup, and client price. (This is central to how designers make money — must be first-class.)
- Per-room subtotals + project total. Quantities editable.

### 6.5 Exports
- **FF&E schedule / spec sheet:** branded **PDF** + **Excel/CSV**.
- **Client proposal:** branded **PDF** (and shareable link in P1): cover page, designer/firm + client info, optional concept intro text, **room-by-room product cards** (image, name, brand, qty, client price), budget summary, terms/next steps.
- **Branding:** logo, brand color, firm details applied to all exports. Toggle to **show/hide cost & markup** on client-facing docs.

### 6.6 Account
- Sign up / login, single user, firm profile + branding, project list.

---

## 7. Post-MVP Roadmap

**P1**
- **Client share link + approval** (no-login "magic link"; client can approve/comment per item).
- **AI proposal narrative** (auto-draft concept copy per room/project, editable).
- **Product library** (save products to reuse across projects) + **project templates / duplication**.
- **Browser extension** (logged-in trade-price capture).
- Revision tracking (versions of a schedule).

**P2 / Future**
- **AI client-revision assistant** — "swap the sofa, stay under budget" → spec-valid alternatives + repricing.
- **Procurement & PO tracking** (status, deliveries) — heavy; needs supplier integrations.
- Team/multi-seat, roles.
- Integrations: QuickBooks/Xero, Google Calendar, e-commerce trade accounts.
- Localized supplier support for India/UAE markets.
- Mood-board → product matching.

---

## 8. Technical Architecture

### 8.1 Extraction pipeline (URL) — the heart of the product
1. **Fetch** the page server-side. If JS-rendered/thin, fall back to a **headless browser** render.
2. **Prefer structured data:** parse `JSON-LD` / schema.org `Product`, OpenGraph, and microdata — supplier/e-com pages often expose name, price, image, SKU reliably here.
3. **LLM structured extraction:** feed cleaned text + structured data + product image to an LLM using a **strict JSON schema** (function calling / structured outputs) to fill all spec fields.
4. **Vision fallback:** when HTML is thin, run a **multimodal model** on the product image / a page screenshot.
5. **Normalize** units/currency/lead-time; **score confidence**; flag fields needing review.

### 8.2 Extraction (PDF / image)
- Multimodal LLM reads catalog pages, tear sheets, screenshots → same JSON schema → review.

### 8.3 Browser extension (P1, high-leverage)
- Many **trade prices sit behind a designer's logged-in account.** An extension lets the designer click "Add to SpecDraft" *on the supplier page they're already logged into*, capturing the product **with their real trade price** + image + specs. Solves both JS-rendering and trade-pricing-behind-login elegantly.

### 8.4 Data model
- `User/Firm` (branding, markup defaults) → `Project` (client, budget) → `Room` → `Item` (all spec fields, source, qty, cost, markup, client price, confidence) → `Export` (spec/proposal artifacts).

### 8.5 Suggested stack
- **Frontend/app:** Next.js (Vercel).
- **DB:** Postgres / Supabase.
- **AI:** an LLM with structured-output/function-calling + a multimodal model for vision.
- **Scraping:** lightweight fetch + a headless-browser service for JS pages.
- **Docs:** server-side PDF generation (React-PDF / Puppeteer) for spec sheets & proposals.
- **Storage:** object storage for images/exports.
- Keep it lean — this is a focused tool, not a platform.

---

## 9. Non-Functional Requirements

- **Extraction speed:** a single URL → filled item in < ~10s.
- **Accuracy:** ≥ 90% field accuracy on common suppliers; graceful manual fallback otherwise; **never fabricate prices** — flag instead.
- **Trust:** every AI-filled field is editable; low-confidence fields visibly marked.
- **Performance:** snappy schedule table even at 100+ items.
- **Security/privacy:** designers' client data and pricing are sensitive — encrypt at rest, don't expose trade pricing on client-facing exports unless toggled on.
- **Mobile:** responsive review/editing; primary use is desktop (spec work), but proposals viewable on mobile.

---

## 10. Pricing & Business Model

- **Free trial:** 14 days or 1 full project (let them feel the time saved before paywall).
- **Solo:** ~**$39/mo** (unlimited projects, exports, branding).
- **Studio:** ~**$79–99/mo** (more seats/projects, client approval links).
- Annual discount (~2 months free). Position **far below Houzz Pro's $399/mo**; lead with hours saved, not features.

---

## 11. Go-To-Market — first 10–20 designers

1. **Recruit a beta cohort:** 10–20 designers, free for 3 months in exchange for feedback + a testimonial + using their **real supplier sites** to harden extraction.
2. **Where to find them:** interior-design Facebook groups, Reddit r/InteriorDesign, Instagram designers, design-business coaches/communities, local IIDA/ASID chapters, Houzz directory outreach.
3. **The hook:** *"Build your next spec sheet in 5 minutes — free. Paste your product links and watch."* The demo *is* the pitch.
4. **Content:** short "X hours → 5 minutes" screen-recordings of a spec sheet auto-filling; free spec/proposal templates as lead magnets.
5. **Proof loop:** capture hours-saved + accuracy from beta → use in landing page → convert to paid.

---

## 12. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **Extraction accuracy across thousands of supplier sites** (the #1 risk) | Lean on structured data + vision; human-in-the-loop review; improve top suppliers first; manual fallback always available |
| **Trade prices behind logins** | Browser extension (P1) captures logged-in price; manual entry meanwhile |
| **Wrong data erodes trust** | Confidence flags, never auto-fill prices blindly, one-click edit |
| **Designers attached to spreadsheets** | One-click Excel export so it complements, not threatens, their habit |
| **Incumbents add AI extraction** | Win the focused workflow + proposal output + speed before they do |

---

## 13. Build Phases

- **Phase 1 (MVP, P0):** projects/rooms, URL + PDF/image + manual capture, AI extraction with review, FF&E schedule with markup, branded PDF spec + proposal export. → *Ship to beta cohort.*
- **Phase 2 (P1):** client share/approval links, AI proposal narrative, product library/templates, browser extension.
- **Phase 3 (P2):** revision-swap assistant, procurement tracking, integrations, localization, teams.

---

## 14. Acceptance Criteria (MVP Definition of Done)

- [ ] A designer can create a project, add rooms, and add items by **URL**, **PDF/image**, and **manually**.
- [ ] Pasting a supplier URL auto-fills the spec fields with ≥90% accuracy on common suppliers; low-confidence fields (esp. price) are flagged.
- [ ] Every AI-filled field is editable.
- [ ] The FF&E schedule supports quantities and **markup → client price**, with per-room and project totals.
- [ ] The designer can export a **branded PDF spec sheet** and **Excel/CSV**.
- [ ] The designer can generate and export a **branded client proposal PDF** with a cost/markup show-hide toggle.
- [ ] Building a 20-item spec sheet takes a test user **< 10 minutes**.
- [ ] No price is ever fabricated — missing/uncertain prices are clearly marked for review.

---

## 15. Open Decisions (confirm before/early in build)

- Final product name & domain.
- Launch geography (US/English first?) and first supplier set to optimize extraction for.
- Show pricing publicly vs "start free" only.
- Browser extension in P1 vs pulled into MVP (it materially improves trade-price capture).

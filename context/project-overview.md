# Project Overview

## About the Project

SpecDraft is a full-stack, AI-powered sourcing and proposal assistant for interior designers. It allows solo designers and small studios to build a complete, accurate FF&E (Furniture, Fixtures & Equipment) schedule in minutes instead of hours. 

By pasting a product URL or uploading an image/PDF, designers can automatically extract product names, brands, SKUs, dimensions, finishes, and prices using a scraper powered by Browserbase and Gemini 2.5 Flash. SpecDraft organizes these items into projects and rooms, calculates client pricing via a customizable markup engine, and exports branded, client-ready proposals or Excel spec sheets with a single click.

---

## The Problem It Solves

Interior designers spend hours copy-pasting name, SKU, dimensions, finish, price, lead time, and images from supplier sites into Excel or Programa. 

Then they have to manually calculate markups, and re-enter that data into Word/Excel to create a proposal for clients. 

SpecDraft automates this plumbing:
1. **Pasting a link** (or uploading a file) automatically extracts and structures all spec fields.
2. **Pricing markup** is managed dynamically at the item, room, or project level.
3. **Exports** generate PDF proposals and Excel schedules directly, saving hours of data entry.

---

## Pages

```
/                       → Homepage
/login                  → Auth page (Google + GitHub OAuth via InsForge)
/dashboard              → Multi-project overview, recent activity, analytics
/profile                → Firm settings, branding defaults (logo, default markup %)
/projects               → List of all projects
/projects/[id]          → Project detail view — interactive FF&E schedule (grouped by rooms)
/projects/[id]/proposal → Branded client proposal preview & customization page
```

---

## Navigation

Top navbar. Minimalist, premium, and clean:

```
Dashboard    Projects    Profile
```

---

## Core User Flows

### Onboarding & Authentication
* User logs in via InsForge auth (Google or GitHub OAuth).
* On first login, redirected to `/profile` to complete their firm details.
* A persistent banner on the dashboard highlights missing branding (logo, firm details) until completed.

### Firm Profile & Default Settings
* Designers upload their firm logo, enter contact details, and set a **Default Markup %** (e.g., 35%).
* They can set brand accent colors used to customize client-facing PDFs.

### Project & Room Management
* Designers create a **Project** (Client Name, Project Name, Budget).
* Within a project, they add **Rooms/Areas** (e.g., Living Room, Master Bedroom, Entryway).

### Sourcing & Product Capture
Designers add products to a project's room in three ways:
1. **Paste URL:** Fetches the page using a Browserbase headless session, extracts specs using Gemini 2.5 Flash, and returns structured data. Low-confidence fields (especially pricing) are flagged for review.
2. **PDF/Image Upload:** Multimodal Gemini parses catalog screenshots, tear sheets, or invoice details.
3. **Manual Add:** Form-based empty state for manually inserting custom specs.

### FF&E Schedule (Interactive Table)
* Displays items grouped by Room.
* Columns: Thumbnail, Name, Brand, SKU, Dimensions, Qty, Unit Cost (Trade), Markup %, Client Price, Line Total, Actions.
* **Pricing Engine:** Modifying Qty or Cost recalculates Client Price and totals instantly. Supports inline editing.
* Subtotals calculated per room, plus a project-wide budget meter.

### Client Proposal Generation
* Navigating to `/projects/[id]/proposal` opens a branded mockup of the proposal.
* Contains a cover page, designer info, and product cards grouped by room.
* **Cost Toggle:** A client-facing toggle hides Trade Cost and Markup columns, displaying only Client Prices.
* Export to PDF prints a client-ready document with custom logo and header formatting.

---

## Features In Scope (MVP)

* Premium homepage with hero, value propositions, and interactive dashboard preview.
* Google + GitHub login via InsForge Auth.
* Firm profile setup with logo upload and default markup percentage.
* Projects and Rooms CRUD.
* Browserbase URL parsing pipeline with Gemini 2.5 Flash structured extraction.
* Multimodal Gemini PDF/image specs extraction.
* Editable FF&E table with inline edit capabilities, quantity multipliers, and markup calculations.
* Export to Excel/CSV (including all fields) and Branded PDF (spec sheets and proposals).
* Cost/Markup toggle for client-facing exports.
* Analytics dashboard (PostHog powered charts: active projects, markup revenue, sourced items over time).

---

## Features Out of Scope

* Auto-purchase / purchase order automation (no vendor API integrations).
* Mood-board creator.
* Browser extension (deferred to P1).
* Client shareable "magic links" for direct approval (deferred to P1).
* Multi-user/team collaboration features (single-user MVP).
* Integration with QuickBooks/Xero.

---

## PostHog Events

```typescript
project_created;       // { userId, budget }
item_sourced;          // { userId, source: 'url' | 'pdf' | 'manual', confidence: number }
proposal_generated;    // { userId, projectId, totalItems }
```

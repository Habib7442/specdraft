# UI Rules

Conventions for rendering the SpecDraft interface. These guidelines ensure that the interface feels premium, fast, and intuitive to non-technical designers.

---

## Typography & Fonts

We import **Inter** and **Cormorant Garamond** in the root layout:

```typescript
import { Inter, Cormorant_Garamond } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-serif" });
```

### Usage
* Use `font-serif` for titles, headers, cover pages, and room labels to evoke a high-end design catalog feel.
* Use `font-sans` for tables, data cells, input fields, and metric calculations for maximum legibility.

---

## Layout

* Main Layout Width: Max-width 1440px, centered.
* Padding: 32px padding on main pages, responsive down to 16px on mobile.
* Header Height: 64px, static top navigation.
* Color Rule: Cards and tables remain clean white (`bg-surface`). Accents and gradients are reserved for logos, call-to-action details, active state borders, and budget meters.

---

## Navigation & Header

Three main paths: Dashboard, Projects, Profile.
* Active Tab: Highlighted with an bottom border in `var(--color-accent)` or direct text coloring `text-accent`, font-weight 500.
* Inactive Tab: `text-text-secondary` hoverable with transitions.
* Navbar always sits on a white backdrop with a thin bottom border `border-border`.

---

## FF&E Schedule Table (The Workspace)

The interactive grid component is the most critical element:
* Columns: Image, Name, Brand, SKU, Dimensions, Cost (Trade), Markup %, Client Price, Qty, Total, Actions.
* Headers: Small uppercase labels `text-xs font-semibold tracking-wider text-text-secondary`.
* Hover States: Rows transition to `bg-surface-secondary` on hover.
* Inline Edits: Hovering over editable fields (Trade Price, Qty, Markup %) shows a faint edit indicator (dotted underline or a small edit icon). Clicking transforms the cell into a form input.
* Flagged Fields: Fields filled by the scraper with low confidence (especially estimated pricing) are highlighted with a soft gold outline or warning icon:
  ```
  bg-warning-light text-warning-foreground border border-warning/30
  ```

---

## Client Proposal Mode

The proposal customizer at `/projects/[id]/proposal` simulates the printed/PDF document:
* Cover page options: Customize Title, Intro, and select a main layout template.
* Cost Details Toggle: A prominent toggle at the top reads **"Hide Cost & Markup columns (Client Mode)"**.
  * When active: The Trade Price and Markup % columns are hidden from the UI preview and the generated PDF. Only the Client Price is displayed.
  * When inactive: The full columns list is exposed (useful for designer validation before printing).
* PDF layouts are formatted as card containers showing the product photo alongside the name, brand, SKU, client price, and quantity.

---

## Empty States & Skeletons

* Empty rooms display a clean sand-colored dashed container instructing the user to paste a URL or upload a file.
* Scraping states show a dynamic skeleton loader inside the schedule table, reserving a row space and indicating the URL extraction progress.

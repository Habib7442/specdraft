# UI Tokens

Design tokens for SpecDraft. Implements a premium, high-end editorial aesthetic tailored to interior designers, utilizing warm stone, soft terracotta, forest green, and brass accents instead of default corporate blues.

---

## globals.css — Complete Token Definition

```css
@import "tailwindcss";

@theme {
  /* Fonts */
  --font-sans: "Inter", sans-serif;
  --font-serif: "Cormorant Garamond", serif;

  /* Page and surface backgrounds */
  --color-background: #fcfbfa;         /* Warm porcelain / alabaster */
  --color-surface: #ffffff;
  --color-surface-secondary: #f7f6f2;   /* Soft warm stone / sand */
  --color-surface-tertiary: #eeece5;    /* Medium stone */
  --color-surface-muted: #f4f3ed;

  /* Borders */
  --color-border: #eae8e2;              /* Soft warm border */
  --color-border-light: #f1efe9;
  --color-border-muted: #d8d4ca;

  /* Text */
  --color-text-primary: #1c1917;        /* Deep charcoal stone */
  --color-text-secondary: #57534e;      /* Warm charcoal gray */
  --color-text-muted: #a8a29e;          /* Muted sand */
  --color-text-darkest: #0c0a09;

  /* Primary Accent — Warm Clay/Terracotta */
  --color-accent: #c27d58;              /* Soft terracotta copper */
  --color-accent-dark: #a45c37;
  --color-accent-light: #f9efea;
  --color-accent-muted: #fdfaf8;
  --color-accent-foreground: #ffffff;

  /* Success — Sage/Forest Green */
  --color-success: #3f5e4d;             /* Sage green */
  --color-success-dark: #293f33;
  --color-success-light: #edf2ef;
  --color-success-foreground: #293f33;

  /* Warning / Review Flag — Brass/Amber */
  --color-warning: #bda06b;             /* Brass / gold accent */
  --color-warning-light: #faf7f2;
  --color-warning-foreground: #6b5528;

  /* Error — Terracotta Red */
  --color-error: #a84c3c;
  --color-error-foreground: #ffffff;

  /* Border radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
}
```

Tailwind v4 generates utility classes automatically from these tokens.

---

## Color Usage Guide

### Page Layout
* Page Background: `bg-background`
* Card Panels: `bg-surface`
* Subtle sections/backgrounds: `bg-surface-secondary`
* Standard division lines: `border-border`

### Typography
* Large titles / room headers: `font-serif text-text-primary`
* Standard table rows and copy: `font-sans text-text-primary`
* Subtitles / Labels: `text-text-secondary`
* Footers / Placeholders: `text-text-muted`

### Interactive Accents (Terracotta / Clay)
* Primary buttons / Active states: `bg-accent text-accent-foreground`
* Hover state: `bg-accent-dark`
* Active Room tabs: `border-accent text-accent`

### Flags & Status Badges
* **Confidence High:** `bg-success-light text-success`
* **Confidence Warning (Needs Review):** `bg-warning-light text-warning-foreground border border-warning/30`
* **Errors / Deletions:** `bg-error/10 text-error`

---

## Typography

| Element              | Font family | Size | Weight | Line height | Color token           |
| -------------------- | ----------- | ---- | ------ | ----------- | --------------------- |
| Logo / Brand Heading | serif       | 20px | 600    | 28px        | `text-text-darkest`   |
| Room Header          | serif       | 22px | 500    | 32px        | `text-text-primary`   |
| Project Metrics      | sans        | 28px | 500    | 36px        | `text-text-primary`   |
| Body text / tables   | sans        | 14px | 400    | 20px        | `text-text-primary`   |
| Table headers        | sans        | 11px | 600    | 16px        | `text-text-secondary` |
| Small alerts / dates | sans        | 12px | 400    | 16px        | `text-text-muted`     |

---

## Spacing

| Token       | Value      | Usage                 |
| ----------- | ---------- | --------------------- |
| `gap-1`     | 4px        | Small cell margins    |
| `gap-2`     | 8px        | Sourcing inputs gaps  |
| `gap-4`     | 16px       | Component grids       |
| `gap-8`     | 32px       | Large page sections   |
| `p-6`       | 24px       | Interactive card padding |
| `px-4 py-2` | 16px / 8px | Button padding        |

---

## Invariants

* Never use default blue, purple, or indigo colors in any form fields, progress bars, or active state borders.
* Never use raw hex values in HTML elements — always map to a CSS variable via `@theme`.
* All client-facing tables must default to a clean, borderless list style separated by a thin `border-border` separator line.
* Font family combinations must always contrast serif headers with sans-serif table rows.

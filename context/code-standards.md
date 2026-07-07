# Code Standards

## Engineering Mindset
The AI agent operates as a senior engineer:
* **Think before implementing** — verify data paths, schemas, and requirements first.
* **Scope is sacred** — build only the specific MVP features requested, no premature extensions.
* **Testability** — every visual component should render with mock states before connecting logic.
* **Error resilience** — catch parsing and network errors gracefully; never throw unhandled exceptions from API routes.

---

## TypeScript
* Strict mode enabled in `tsconfig.json`.
* Never use `any` — use `unknown` and narrow types.
* explicit argument and return typing on functions.
* Proper error handling inside async actions.

---

## Next.js 16 Conventions
* App Router only — layout, page routing structure.
* React 19 APIs — use Server Components by default.
* Use `"use client"` only when hook usage or client events require it.
* Data fetching and writing to InsForge is done in Server Components/Actions.

---

## File and Folder Naming
* Folders: kebab-case (e.g. `project-schedule`, `sourcing-inputs`).
* Component files: PascalCase (e.g. `ScheduleGrid.tsx`, `BudgetMeter.tsx`).
* Utility/API files: camelCase (e.g. `insforgeClient.ts`, `gemini.ts`).
* Route handlers: `route.ts`.
* Server Actions: camelCase (e.g. `projects.ts`, `items.ts`).

---

## API Route Handlers
```typescript
// app/api/scrape/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createInsforgeServer } from "@/lib/insforge-server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Validate request inputs
    // Call scraping agent pipeline
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error("[api/scrape]", error);
    return NextResponse.json(
      { success: false, error: "Scraping failed" },
      { status: 500 }
    );
  }
}
```

* Always return `{ success: boolean, data?: T, error?: string }`.
* Log errors with route prefix.

---

## Server Actions
```typescript
// actions/projects.ts
"use server";
import { revalidatePath } from "next/cache";
import { createInsforgeServer } from "@/lib/insforge-server";

export async function createProject(data: ProjectInput) {
  try {
    const insforge = await createInsforgeServer();
    // Validate and write to DB
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("[actions/projects]", error);
    return { success: false, error: "Failed to create project" };
  }
}
```

* Wrap all queries in try/catch.
* Return `{ success: boolean, error?: string }` — never throw raw errors to the client.

---

## InsForge Client Usage
```typescript
// Browser client - Client Components
import { insforge } from "@/lib/insforge-client";

// Server client - Server Components, Actions, API Routes, Sourcing Agents
import { createInsforgeServer } from "@/lib/insforge-server";
const insforge = await createInsforgeServer();
```

* Scope all data selections and insertions to `user_id = user.id`.

---

## PostHog Events

All tracking events must strictly use these event names:

| Event                | Trigger                                      | Properties                                      |
| -------------------- | -------------------------------------------- | ----------------------------------------------- |
| `project_created`    | Designer adds a new project                  | userId, budget, clientName                      |
| `item_sourced`       | Item added via URL scraper, PDF, or manually | userId, source ('url'\|'pdf'\|'manual'), cost   |
| `proposal_exported`  | Proposal PDF generated/printed               | userId, projectId, itemCount, includeMarkupToggle |

---

## Environment Variables

Defined inside `.env.local` for local execution. Never expose API keys or passwords.

| Variable                        | Used In                |
| ------------------------------- | ---------------------- |
| `NEXT_PUBLIC_INSFORGE_URL`      | lib/insforge-client.ts |
| `NEXT_PUBLIC_INSFORGE_ANON_KEY` | lib/insforge-client.ts |
| `BROWSERBASE_API_KEY`           | lib/browserbase.ts     |
| `BROWSERBASE_PROJECT_ID`        | lib/browserbase.ts     |
| `GEMINI_API_KEY`                | lib/gemini.ts          |
| `NEXT_PUBLIC_POSTHOG_KEY`       | lib/posthog-client.ts  |
| `NEXT_PUBLIC_POSTHOG_HOST`      | lib/posthog-client.ts  |

---

## Approved Dependencies

* `@insforge/ssr` — database & auth
* `@browserbasehq/sdk` — cloud browser scraper integration
* `@google/generative-ai` — Gemini 2.5 Flash / Pro SDK
* `posthog-js` & `posthog-node` — event metrics
* `@react-pdf/renderer` — branded proposal PDF exports
* `zod` — structured schemas and validations
* `lucide-react` — icons
* `tailwindcss` & `shadcn/ui` — presentation styling

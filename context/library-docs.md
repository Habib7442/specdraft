# Library Docs

Project-specific usage patterns for third party libraries inside SpecDraft.

---

## InsForge

### Client Setup (Browser)
```typescript
// lib/insforge-client.ts
import { createBrowserClient } from "@insforge/ssr";

export const insforge = createBrowserClient(
  process.env.NEXT_PUBLIC_INSFORGE_URL!,
  process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
);
```

### Server Setup (Actions, Routes, Server Components)
```typescript
// lib/insforge-server.ts
import { createServerClient } from "@insforge/ssr";
import { cookies } from "next/headers";

export const createInsforgeServer = async () => {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_INSFORGE_URL!,
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        },
      },
    },
  );
};
```

### Example Queries
```typescript
const insforge = await createInsforgeServer();

// Retrieve items grouped by room
const { data: items, error } = await insforge
  .from("items")
  .select("*")
  .eq("project_id", projectId)
  .eq("user_id", user.id);

// Recalculating Client Price before writing
const markupMultiplier = 1 + markupPercent / 100;
const clientPrice = tradeCost * markupMultiplier;

// Insert a sourced product
const { data, error } = await insforge
  .from("items")
  .insert({
    user_id: user.id,
    project_id: projectId,
    room_id: roomId,
    name,
    brand,
    sku,
    trade_price: tradeCost,
    markup: markupPercent,
    client_price: clientPrice,
    confidence_flags: { trade_price: isPriceUncertain },
  });
```

---

## Browserbase

Use Browserbase to load page contents server-side when a designer inputs a product URL.

```typescript
// lib/browserbase.ts
import Browserbase from "@browserbasehq/sdk";

const bb = new Browserbase({ apiKey: process.env.BROWSERBASE_API_KEY! });

export async function getPageHtml(url: string): Promise<string> {
  const session = await bb.sessions.create({
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
    timeout: 30, // short 30-second fetch window
  });

  // Navigate using a simple fetch/load request or page crawler
  // Close the session when done
  return pageContent;
}
```

---

## Gemini API

We use `@google/generative-ai` with Zod schema definitions or explicit JSON schemas to guarantee structured outputs.

```typescript
// lib/gemini.ts
import { GoogleGenAI } from "@google/generative-ai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

// Structuring the output schema for product details
export const productSpecSchema = {
  type: "OBJECT",
  properties: {
    name: { type: "STRING" },
    brand: { type: "STRING" },
    category: { type: "STRING" },
    sku: { type: "STRING" },
    dimensions: { type: "STRING", description: "Format: Width x Depth x Height" },
    materials: { type: "STRING" },
    finish: { type: "STRING" },
    trade_price: { type: "NUMBER", description: "Trade / wholesale cost if found" },
    retail_price: { type: "NUMBER", description: "Retail / MSRP / RRP if found" },
    lead_time: { type: "STRING" },
    image_url: { type: "STRING" },
    supplier: { type: "STRING" },
  },
  required: ["name", "trade_price"],
};

export async function extractSpecs(htmlContent: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Extract the product specifications from the HTML page content:\n\n${htmlContent}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: productSpecSchema,
      temperature: 0.1,
    },
  });

  return JSON.parse(response.text);
}
```

---

## PostHog

### Browser (Client)
```typescript
// lib/posthog-client.ts
import posthog from "posthog-js";

export function initPostHog() {
  if (typeof window !== "undefined") {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST!,
      capture_pageview: false,
    });
  }
}
```

### Server (API & Actions)
```typescript
// lib/posthog-server.ts
import { PostHog } from "posthog-node";

export const createPostHogServer = () =>
  new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST!,
    flushAt: 1,
    flushInterval: 0,
  });

// Usage inside Server Actions
const ph = createPostHogServer();
ph.capture({
  distinctId: userId,
  event: "item_sourced",
  properties: { userId, source: "url", cost: tradeCost },
});
await ph.shutdown();
```

---

## @react-pdf/renderer

Used to render client proposals and spec sheets.

```typescript
import { Document, Page, Text, View, StyleSheet, Image } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", backgroundColor: "#FFFFFF" },
  header: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: "#E7EAF3", paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: "bold", color: "#101828" },
  itemCard: { marginBottom: 15, padding: 10, borderWidth: 1, borderColor: "#E7EAF3", borderRadius: 8 },
  itemName: { fontSize: 14, fontWeight: "bold" },
  itemPrice: { fontSize: 12, color: "#7C5CFC", marginTop: 5 },
});

export const ProposalPDF = ({ project, items, showPricingToggle, brandColor }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: brandColor }]}>{project.name}</Text>
        <Text>Client: {project.client_name}</Text>
      </View>
      {items.map((item) => (
        <View key={item.id} style={styles.itemCard}>
          <Text style={styles.itemName}>{item.name} ({item.brand})</Text>
          <Text>Dimensions: {item.dimensions}</Text>
          {showPricingToggle && (
            <Text style={styles.itemPrice}>Price: {item.client_price} {item.currency}</Text>
          )}
        </View>
      ))}
    </Page>
  </Document>
);
```

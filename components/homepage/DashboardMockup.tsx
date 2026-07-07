import { cn } from "@/lib/utils";

type ProductRow = {
  id: string;
  image: string;
  name: string;
  brand: string;
  category: string;
  cost: number | string;
  markup: number;
  clientPrice: number | string;
  qty: number;
  total: number | string;
  confidence: "high" | "warning";
  confidenceText: string;
};

const mockProducts: ProductRow[] = [
  {
    id: "1",
    image: "💡",
    name: "Sonder Brass Chandelier",
    brand: "Visual Comfort",
    category: "Lighting",
    cost: 1200,
    markup: 35,
    clientPrice: 1620,
    qty: 2,
    total: 3240,
    confidence: "high",
    confidenceText: "98% (High)",
  },
  {
    id: "2",
    image: "🛋️",
    name: "Bespoke Bouclé Sofa",
    brand: "Croft House",
    category: "Seating",
    cost: 4500,
    markup: 30,
    clientPrice: 5850,
    qty: 1,
    total: 5850,
    confidence: "high",
    confidenceText: "95% (High)",
  },
  {
    id: "3",
    image: "🪞",
    name: "Aged Oak Wall Mirror",
    brand: "RH",
    category: "Decor",
    cost: "---",
    markup: 35,
    clientPrice: "---",
    qty: 3,
    total: "---",
    confidence: "warning",
    confidenceText: "Review Price",
  },
];

export function DashboardMockup() {
  return (
    <div className="w-full rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden text-left">
      {/* Top Header Row of Mockup Dashboard */}
      <div className="flex h-12 items-center justify-between border-b border-border bg-surface-secondary/40 px-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
          <span className="ml-2 font-serif text-xs text-text-secondary">Project Workspace — Malibu Residence</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success-light px-2.5 py-0.5 text-xs font-medium text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Live Sync Connected
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[460px]">
        {/* Sidebar */}
        <aside className="w-full lg:w-56 border-r border-border bg-surface-secondary/50 p-4 flex flex-col gap-6">
          {/* Brand/Firm Profile Indicator */}
          <div className="flex items-center gap-3 px-1">
            <div className="h-8 w-8 rounded bg-brand-clay flex items-center justify-center text-white font-serif font-bold text-sm">
              A
            </div>
            <div>
              <p className="text-xs font-semibold text-text-primary leading-none">Studio Atelier</p>
              <p className="text-[10px] text-text-muted mt-1">Malibu Villa Spec</p>
            </div>
          </div>

          {/* Rooms Navigation */}
          <div className="flex flex-col gap-1.5">
            <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-text-muted mb-1">Rooms & Spaces</p>
            <button className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs font-medium text-brand-clay border border-brand-clay-light shadow-sm">
              <span className="flex items-center gap-2">
                <span>🛋️</span> Living Room
              </span>
              <span className="rounded bg-brand-clay-light px-1.5 py-0.2 text-[10px] text-brand-clay font-semibold">3 items</span>
            </button>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-secondary transition-colors text-left">
              <span>🛏️</span> Master Suite
            </button>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-secondary transition-colors text-left">
              <span>🍳</span> Kitchen
            </button>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-surface-secondary transition-colors text-left">
              <span>🌿</span> Outdoor Terrace
            </button>
          </div>

          {/* Budget Widget */}
          <div className="mt-auto pt-4 border-t border-border/80">
            <div className="flex items-center justify-between text-[11px] font-medium text-text-secondary mb-1">
              <span>Budget Spent</span>
              <span className="text-text-primary">$9,090 / $25,000</span>
            </div>
            <div className="h-2 w-full rounded-full bg-surface-tertiary overflow-hidden">
              <div className="h-full rounded-full bg-brand-clay transition-all duration-500" style={{ width: "36%" }} />
            </div>
            <p className="text-[10px] text-text-muted mt-1.5">36% of Malaga Villa budget</p>
          </div>
        </aside>

        {/* Main Work Content Area */}
        <main className="flex-1 p-6 flex flex-col gap-6 bg-surface">
          {/* Top Row: Sourcing Scraper Bar */}
          <div className="flex flex-col md:flex-row gap-3 p-3 rounded-xl bg-surface-secondary/40 border border-border/80">
            <div className="flex-1 relative flex items-center">
              <span className="absolute left-3 text-text-muted text-xs">🔗</span>
              <input
                type="text"
                readOnly
                value="https://www.visualcomfort.com/sonder-chandelier-in-brass"
                className="w-full pl-8 pr-3 py-1.5 bg-surface border border-border rounded-lg text-xs text-text-primary focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <div className="h-8 rounded-lg bg-surface border border-border px-3 flex items-center text-xs text-text-secondary">
                🛋️ Living Room
              </div>
              <button className="h-8 rounded-lg bg-brand-clay text-white px-4 text-xs font-medium hover:bg-brand-clay-dark transition-colors whitespace-nowrap shadow-sm">
                ⚡ Source AI Spec
              </button>
            </div>
          </div>

          {/* Room Header and Meta */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-lg font-semibold text-text-primary">Living Room Spec</h2>
              <p className="text-xs text-text-muted mt-0.5">MAL-LR-003 · Grouped by space</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-8 rounded-md border border-border bg-surface px-3 text-xs font-medium text-text-secondary hover:bg-surface-secondary transition-colors">
                Hide Markup (Client Mode)
              </button>
              <button className="h-8 rounded-md bg-stone-900 text-white px-4 text-xs font-medium hover:bg-stone-800 transition-colors shadow-sm">
                Export Proposal PDF
              </button>
            </div>
          </div>

          {/* Interactive Schedule Table */}
          <div className="border border-border rounded-xl overflow-hidden shadow-sm">
            <table className="w-full border-collapse text-left text-xs text-text-primary">
              <thead>
                <tr className="border-b border-border bg-surface-secondary/50 font-medium text-text-secondary select-none">
                  <th className="py-2.5 px-3">ITEM</th>
                  <th className="py-2.5 px-3">BRAND</th>
                  <th className="py-2.5 px-3 text-right">COST (TRADE)</th>
                  <th className="py-2.5 px-3 text-center">MARKUP %</th>
                  <th className="py-2.5 px-3 text-right">CLIENT PRICE</th>
                  <th className="py-2.5 px-3 text-center">QTY</th>
                  <th className="py-2.5 px-3 text-right">TOTAL</th>
                  <th className="py-2.5 px-3 text-center">CONFIDENCE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-surface-secondary/30 transition-colors">
                    <td className="py-3 px-3 font-sans font-medium flex items-center gap-2">
                      <span className="text-lg leading-none">{p.image}</span>
                      <span className="truncate max-w-[150px]">{p.name}</span>
                    </td>
                    <td className="py-3 px-3 text-text-secondary">{p.brand}</td>
                    <td className="py-3 px-3 text-right text-text-secondary font-mono">
                      {typeof p.cost === "number" ? `$${p.cost.toLocaleString()}` : p.cost}
                    </td>
                    <td className="py-3 px-3 text-center font-mono">{p.markup}%</td>
                    <td className="py-3 px-3 text-right font-semibold font-mono text-brand-clay">
                      {typeof p.clientPrice === "number" ? `$${p.clientPrice.toLocaleString()}` : p.clientPrice}
                    </td>
                    <td className="py-3 px-3 text-center font-semibold font-mono">{p.qty}</td>
                    <td className="py-3 px-3 text-right font-bold font-mono">
                      {typeof p.total === "number" ? `$${p.total.toLocaleString()}` : p.total}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium border",
                          p.confidence === "high"
                            ? "bg-success-light/50 border-success/20 text-success"
                            : "bg-warning-light border-warning/30 text-warning-foreground"
                        )}
                      >
                        {p.confidence === "warning" && <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />}
                        {p.confidenceText}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Schedule Footer */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-text-muted">Showing 3 items in Living Room</span>
            <div className="text-right">
              <span className="text-xs text-text-secondary font-medium mr-2">Client Total:</span>
              <span className="font-serif text-base font-bold text-text-primary">$9,090.00</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

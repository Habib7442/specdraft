import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { DashboardMockup } from "@/components/homepage/DashboardMockup";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background font-sans text-text-primary overflow-x-hidden">
      {/* Background Radial Glow (inspired by design reference) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-[radial-gradient(ellipse_at_top,rgba(194,125,88,0.08),transparent_60%)] pointer-events-none -z-10" />

      {/* Floating subtle orange accents in bottom left / bottom right */}
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(194,125,88,0.04),transparent_60%)] pointer-events-none -z-10" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(194,125,88,0.04),transparent_60%)] pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <main className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 text-center flex flex-col items-center gap-8">
        {/* Floating Top Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-clay/25 bg-brand-clay-light/50 px-4 py-1.5 text-xs font-semibold text-brand-clay tracking-wide uppercase select-none shadow-sm animate-fade-in">
          <span>✨</span> SpecDraft AI
        </div>

        {/* Hero Title */}
        <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-serif font-semibold leading-[1.1] text-text-darkest tracking-tight select-none">
          You've never built an FF&E spec <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-brand-clay to-brand-clay-dark bg-clip-text text-transparent">
            this fast before
          </span>
        </h1>

        {/* Hero Subheading */}
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-text-secondary">
          Gain sourcing superpowers. Turn any product link into clean structured specs, calculate trade markups automatically, and export client-ready proposals in minutes instead of hours.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <Link
            href="/login"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full bg-stone-900 px-8 font-sans text-sm font-semibold text-white shadow-lg transition-all hover:bg-stone-800 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          >
            Get started - for free
          </Link>
          <Link
            href="#features"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-border bg-white px-8 font-sans text-sm font-semibold text-text-primary shadow-sm transition-all hover:bg-surface-secondary hover:text-brand-clay hover:border-brand-clay/30"
          >
            Discover SpecDraft
          </Link>
        </div>

        {/* Embedded Dashboard Spread Mockup */}
        <div className="w-full max-w-5xl mt-12 sm:mt-16 relative group select-none">
          {/* Faint border glow around the mockup */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-clay/15 to-brand-clay-dark/5 opacity-40 blur-xl group-hover:opacity-60 transition-opacity pointer-events-none -z-10" />
          <DashboardMockup />
        </div>
      </main>

      {/* Value Proposition Cards Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 border-t border-border/80">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary">
            Sourcing to Proposal, Automated.
          </h2>
          <p className="text-sm text-text-secondary mt-2">
            SpecDraft is designed for the modern residential designer. No bloat, no accounting steep learning curves, just speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 rounded-lg bg-brand-clay-light flex items-center justify-center text-brand-clay text-lg mb-4">
              ⚡
            </div>
            <h3 className="font-serif text-lg font-semibold text-text-primary mb-2">1-Click URL Sourcing</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Paste a supplier link. SpecDraft fetches the page and uses Gemini 2.5 Flash to instantly parse SKU, dimensions, trade cost, and pictures.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 rounded-lg bg-brand-clay-light flex items-center justify-center text-brand-clay text-lg mb-4">
              📈
            </div>
            <h3 className="font-serif text-lg font-semibold text-text-primary mb-2">Flexible Markup Engine</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Set markup percentages globally, by room, or line-by-line. Instantly calculate client prices and see your total margin in real time.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="h-10 w-10 rounded-lg bg-brand-clay-light flex items-center justify-center text-brand-clay text-lg mb-4">
              📄
            </div>
            <h3 className="font-serif text-lg font-semibold text-text-primary mb-2">Branded Client Proposals</h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Generate gorgeous PDF proposals with custom cover details and logo settings. Toggle off trade costs & markup columns in one click before sharing.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Footer Block */}
      <section className="bg-surface-secondary/40 border-t border-border py-20 text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-text-primary">
            Ready to delete the copy-paste?
          </h2>
          <p className="text-sm text-text-secondary max-w-xl">
            Join interior designers who have cut their FF&E scheduling and proposal drafting admin from hours to minutes.
          </p>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-full bg-brand-clay px-8 font-sans text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-clay-dark"
          >
            Create Your First Project Spec
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-8 text-center text-xs text-text-muted">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-serif font-semibold text-text-secondary text-sm">SpecDraft</span>
          <span>© 2026 SpecDraft. All rights reserved. Designed for professional designers worldwide.</span>
        </div>
      </footer>
    </div>
  );
}

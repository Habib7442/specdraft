import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
        {/* Left Side: Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-clay to-brand-clay-dark shadow-sm transition-transform group-hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-white"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight text-text-darkest">
              SpecDraft
            </span>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="#features"
            className="font-sans text-sm font-medium text-text-secondary transition-colors hover:text-brand-clay"
          >
            Features
          </Link>
          <Link
            href="#sourcing"
            className="font-sans text-sm font-medium text-text-secondary transition-colors hover:text-brand-clay"
          >
            Sourcing
          </Link>
          <Link
            href="#pricing"
            className="font-sans text-sm font-medium text-text-secondary transition-colors hover:text-brand-clay"
          >
            Pricing
          </Link>
          <Link
            href="#showroom"
            className="font-sans text-sm font-medium text-text-secondary transition-colors hover:text-brand-clay"
          >
            Showroom
          </Link>
        </nav>

        {/* Right Side: Action Buttons */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="font-sans text-sm font-medium text-text-secondary transition-colors hover:text-brand-clay"
          >
            Sign In
          </Link>
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-full bg-brand-clay px-5 font-sans text-sm font-medium text-white shadow-sm transition-all hover:bg-brand-clay-dark hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-clay"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

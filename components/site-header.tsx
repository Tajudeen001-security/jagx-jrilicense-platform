import Link from "next/link";

const NAV = [
  { href: "/builds", label: "Builds" },
  { href: "/library", label: "Parts library" },
  { href: "/templates", label: "Templates" },
  { href: "/method", label: "Method" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="relative grid h-8 w-8 place-items-center rounded-md bg-forge-500 text-ink-950">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20 20 4" />
              <path d="M4 4h7v7" />
              <path d="M20 20h-7v-7" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-tight text-white">
              JagX <span className="text-steel-500">&amp;</span> Jrilicense
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-steel-500">
              Build platform
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-[13px] font-medium text-steel-300 transition-colors hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/builds/new" className="btn-primary ml-auto md:ml-0">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          New build
        </Link>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-white/[0.05] px-5 py-2 md:hidden">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-medium text-steel-300 hover:bg-white/[0.05] hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

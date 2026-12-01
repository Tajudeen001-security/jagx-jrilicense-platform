import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="text-[13px] font-semibold text-white">JagX &amp; Jrilicense</p>
          <p className="mt-2 text-[12px] leading-relaxed text-steel-500">
            A build platform for people who intend to actually make the thing.
            Design, parts, assembly and documentation for real physical builds.
          </p>
        </div>

        <div className="flex gap-10">
          <div>
            <p className="label mb-3">Platform</p>
            <ul className="space-y-2 text-[12px] text-steel-400">
              <li><Link href="/builds" className="hover:text-white">Builds</Link></li>
              <li><Link href="/library" className="hover:text-white">Parts library</Link></li>
              <li><Link href="/templates" className="hover:text-white">Templates</Link></li>
            </ul>
          </div>
          <div>
            <p className="label mb-3">Reference</p>
            <ul className="space-y-2 text-[12px] text-steel-400">
              <li><Link href="/method" className="hover:text-white">Build method</Link></li>
              <li><Link href="/method#safety" className="hover:text-white">Safety</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.05]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-5 text-[11px] text-steel-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Prices and part numbers are planning estimates. Verify every
            specification against the supplier datasheet before you buy.
          </p>
          <p className="mono shrink-0">v0.1.0</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="mono text-forge-500">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
        That page does not exist
      </h1>
      <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-steel-500">
        The link may be wrong, or the build may have been deleted from this
        browser.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/builds" className="btn-ghost">
          Builds
        </Link>
      </div>
    </div>
  );
}

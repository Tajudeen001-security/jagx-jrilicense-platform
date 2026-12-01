"use client";

import { useMemo, useState } from "react";
import { LIBRARY, LIBRARY_CATEGORIES } from "@/lib/library";
import { money } from "@/lib/format";
import { SectionHeading } from "@/components/ui";

export default function LibraryPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return LIBRARY.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        p.spec.toLowerCase().includes(needle) ||
        p.notes.toLowerCase().includes(needle)
      );
    });
  }, [q, cat]);

  return (
    <div>
      <SectionHeading
        eyebrow="Reference"
        title="Parts library"
        body="Components that show up in real builds, with a typical price, the practical note that matters, and the exact specification to verify before you buy."
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search parts, specs, notes…"
          className="field flex-1"
          aria-label="Search parts"
        />
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="field sm:w-48"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {LIBRARY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {results.map((p) => (
          <div key={p.id} className="panel p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="chip">{p.category}</span>
                <h3 className="mt-2.5 text-[14px] font-semibold text-white">
                  {p.name}
                </h3>
              </div>
              <div className="shrink-0 text-right">
                <p className="mono text-[13px] font-semibold text-forge-400">
                  {money(p.typicalPrice)}
                </p>
                <p className="text-[10px] text-steel-600">{p.unit}</p>
              </div>
            </div>

            <p className="mono mt-3 leading-relaxed text-steel-400">
              {p.spec}
            </p>

            <p className="mt-3 text-[12px] leading-relaxed text-steel-400">
              {p.notes}
            </p>

            <div className="mt-3 rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                Verify before buying
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-amber-200/80">
                {p.verify}
              </p>
            </div>
          </div>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="panel px-6 py-14 text-center">
          <p className="text-sm font-semibold text-white">No part matches</p>
          <p className="mt-1.5 text-[13px] text-steel-500">
            Try a broader search, or clear the category filter.
          </p>
        </div>
      ) : null}

      <p className="mt-6 text-[11.5px] leading-relaxed text-steel-600">
        Prices are rounded planning estimates in USD, not quotes. Part numbers
        and specifications change — always confirm against the supplier
        datasheet for the exact variant you are ordering.
      </p>
    </div>
  );
}

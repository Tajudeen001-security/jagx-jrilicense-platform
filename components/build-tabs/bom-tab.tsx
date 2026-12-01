"use client";

import { useMemo, useState } from "react";
import { newId } from "@/lib/store";
import { money } from "@/lib/format";
import { LIBRARY } from "@/lib/library";
import type { BomItem, Build, PartStatus } from "@/lib/types";
import { EmptyState } from "@/components/ui";

const PART_STATUSES: PartStatus[] = ["needed", "ordered", "received"];

export function BomTab({
  build,
  updateBuild,
  exportBomCsv,
}: {
  build: Build;
  updateBuild: (id: string, patch: Partial<Build>) => void;
  exportBomCsv: () => void;
}) {
  const [showLibrary, setShowLibrary] = useState(false);
  const [libQuery, setLibQuery] = useState("");

  const total = build.bom.reduce((s, p) => s + p.qty * p.unitPrice, 0);
  const ordered = build.bom
    .filter((p) => p.status !== "needed")
    .reduce((s, p) => s + p.qty * p.unitPrice, 0);

  const libResults = useMemo(() => {
    const q = libQuery.trim().toLowerCase();
    if (!q) return LIBRARY;
    return LIBRARY.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q)
    );
  }, [libQuery]);

  function setBom(bom: BomItem[]) {
    updateBuild(build.id, { bom });
  }

  function addBlank() {
    setBom([
      ...build.bom,
      {
        id: newId("part"),
        name: "",
        spec: "",
        qty: 1,
        unitPrice: 0,
        supplier: "",
        partNumber: "",
        category: "",
        status: "needed",
        notes: "",
      },
    ]);
  }

  function addFromLibrary(libId: string) {
    const lib = LIBRARY.find((p) => p.id === libId);
    if (!lib) return;
    setBom([
      ...build.bom,
      {
        id: newId("part"),
        name: lib.name,
        spec: lib.spec,
        qty: 1,
        unitPrice: lib.typicalPrice,
        supplier: "",
        partNumber: "",
        category: lib.category,
        status: "needed",
        notes: `Verify: ${lib.verify}`,
      },
    ]);
  }

  function patchPart(id: string, patch: Partial<BomItem>) {
    setBom(build.bom.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function removePart(id: string) {
    setBom(build.bom.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
          <span className="text-steel-400">
            Total{" "}
            <span className="mono font-semibold text-white">
              {money(total, build.constraints.currency)}
            </span>
          </span>
          <span className="text-steel-500">
            Committed{" "}
            <span className="mono text-steel-300">
              {money(ordered, build.constraints.currency)}
            </span>
          </span>
          {build.constraints.budget > 0 ? (
            <span
              className={
                total > build.constraints.budget
                  ? "text-red-400"
                  : "text-emerald-400"
              }
            >
              {total > build.constraints.budget
                ? `Over budget by ${money(
                    total - build.constraints.budget,
                    build.constraints.currency
                  )}`
                : `Under budget by ${money(
                    build.constraints.budget - total,
                    build.constraints.currency
                  )}`}
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowLibrary((v) => !v)}
            className="btn-ghost"
          >
            {showLibrary ? "Hide library" : "Add from library"}
          </button>
          <button type="button" onClick={addBlank} className="btn-ghost">
            Add blank line
          </button>
          <button
            type="button"
            onClick={exportBomCsv}
            className="btn-ghost"
            disabled={build.bom.length === 0}
          >
            Export CSV
          </button>
        </div>
      </div>

      {showLibrary ? (
        <div className="panel p-4">
          <input
            value={libQuery}
            onChange={(e) => setLibQuery(e.target.value)}
            placeholder="Search the component library…"
            className="field"
            aria-label="Search component library"
          />
          <div className="mt-3 grid max-h-72 gap-2 overflow-y-auto sm:grid-cols-2">
            {libResults.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => addFromLibrary(p.id)}
                className="rounded-lg border border-white/10 bg-white/[0.02] p-3 text-left transition-colors hover:border-forge-500/40 hover:bg-forge-500/[0.06]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[12.5px] font-medium text-white">
                    {p.name}
                  </span>
                  <span className="mono shrink-0 text-steel-400">
                    {money(p.typicalPrice)}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-steel-500">
                  {p.spec}
                </p>
              </button>
            ))}
            {libResults.length === 0 ? (
              <p className="col-span-full py-4 text-center text-[12px] text-steel-500">
                No library part matches that search.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {build.bom.length === 0 ? (
        <EmptyState
          title="No parts yet"
          body="Add lines from the component library or blank lines of your own. Every line needs a quantity and a unit price to give you a real cost."
          action={
            <button
              type="button"
              onClick={() => setShowLibrary(true)}
              className="btn-primary"
            >
              Add from library
            </button>
          }
        />
      ) : (
        <div className="panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-white/[0.07] bg-white/[0.02]">
                  {[
                    "Part",
                    "Spec",
                    "Qty",
                    "Unit",
                    "Line",
                    "Supplier",
                    "Part no.",
                    "Status",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-steel-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {build.bom.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.015]"
                  >
                    <td className="px-3 py-2">
                      <input
                        value={p.name}
                        onChange={(e) => patchPart(p.id, { name: e.target.value })}
                        className="w-40 rounded border border-transparent bg-transparent px-1.5 py-1 text-[12.5px] text-white outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                        placeholder="Part name"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        value={p.spec}
                        onChange={(e) => patchPart(p.id, { spec: e.target.value })}
                        className="w-48 rounded border border-transparent bg-transparent px-1.5 py-1 text-[12px] text-steel-300 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                        placeholder="Spec"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        min={0}
                        value={p.qty}
                        onChange={(e) =>
                          patchPart(p.id, { qty: Number(e.target.value) })
                        }
                        className="w-16 rounded border border-transparent bg-transparent px-1.5 py-1 text-[12px] text-steel-200 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={p.unitPrice}
                        onChange={(e) =>
                          patchPart(p.id, { unitPrice: Number(e.target.value) })
                        }
                        className="w-20 rounded border border-transparent bg-transparent px-1.5 py-1 text-[12px] text-steel-200 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                      />
                    </td>
                    <td className="mono whitespace-nowrap px-3 py-2 text-steel-300">
                      {money(p.qty * p.unitPrice, build.constraints.currency)}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        value={p.supplier}
                        onChange={(e) =>
                          patchPart(p.id, { supplier: e.target.value })
                        }
                        className="w-32 rounded border border-transparent bg-transparent px-1.5 py-1 text-[12px] text-steel-300 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                        placeholder="Supplier"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        value={p.partNumber}
                        onChange={(e) =>
                          patchPart(p.id, { partNumber: e.target.value })
                        }
                        className="mono w-32 rounded border border-transparent bg-transparent px-1.5 py-1 text-steel-400 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                        placeholder="—"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <select
                        value={p.status}
                        onChange={(e) =>
                          patchPart(p.id, {
                            status: e.target.value as PartStatus,
                          })
                        }
                        className={`rounded border px-1.5 py-1 text-[11px] font-medium outline-none ${
                          p.status === "received"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : p.status === "ordered"
                            ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                            : "border-white/10 bg-white/[0.03] text-steel-400"
                        }`}
                        aria-label="Part status"
                      >
                        {PART_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-ink-900">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-2 py-2">
                      <button
                        type="button"
                        onClick={() => removePart(p.id)}
                        className="rounded p-1.5 text-steel-600 hover:bg-red-500/10 hover:text-red-400"
                        aria-label={`Remove ${p.name || "part"}`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-[11.5px] leading-relaxed text-steel-600">
        Prices are planning estimates. Verify every part number and
        specification against the supplier datasheet before ordering.
      </p>
    </div>
  );
}

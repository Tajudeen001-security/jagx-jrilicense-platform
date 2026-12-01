"use client";

import { newId } from "@/lib/store";
import type { Build, Risk, Severity } from "@/lib/types";
import { EmptyState, SeverityBadge } from "@/components/ui";

export function RisksTab({
  build,
  updateBuild,
}: {
  build: Build;
  updateBuild: (id: string, patch: Partial<Build>) => void;
}) {
  function setRisks(risks: Risk[]) {
    updateBuild(build.id, { risks });
  }

  function addRisk() {
    setRisks([
      ...build.risks,
      {
        id: newId("risk"),
        hazard: "",
        severity: "medium",
        mitigation: "",
      },
    ]);
  }

  function patchRisk(id: string, patch: Partial<Risk>) {
    setRisks(build.risks.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  const order: Record<Severity, number> = { high: 0, medium: 1, low: 2 };
  const sorted = [...build.risks].sort(
    (a, b) => order[a.severity] - order[b.severity]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-[12.5px] leading-relaxed text-steel-400">
          Log every hazard you can see, with the mitigation that actually
          controls it. High-severity items are the ones that stop a build or hurt
          someone — they belong at the top of the list, not the bottom.
        </p>
        <button type="button" onClick={addRisk} className="btn-primary">
          Add risk
        </button>
      </div>

      {build.risks.length === 0 ? (
        <EmptyState
          title="No risks logged"
          body="High voltage, high current, hot work, pressurised systems and rotating machinery all need a written mitigation before you start."
          action={
            <button type="button" onClick={addRisk} className="btn-primary">
              Log the first risk
            </button>
          }
        />
      ) : (
        <div className="space-y-2">
          {sorted.map((r) => (
            <div key={r.id} className="panel p-4">
              <div className="flex flex-wrap items-start gap-3">
                <div className="min-w-0 flex-1">
                  <input
                    value={r.hazard}
                    onChange={(e) => patchRisk(r.id, { hazard: e.target.value })}
                    className="w-full rounded border border-transparent bg-transparent px-1.5 py-1 text-[13.5px] font-medium text-white outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                    placeholder="Hazard"
                  />
                  <input
                    value={r.mitigation}
                    onChange={(e) =>
                      patchRisk(r.id, { mitigation: e.target.value })
                    }
                    className="mt-1 w-full rounded border border-transparent bg-transparent px-1.5 py-1 text-[12.5px] text-steel-400 outline-none hover:border-white/10 focus:border-forge-500/50 focus:bg-ink-900"
                    placeholder="Mitigation — what actually controls it"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={r.severity} />
                  <select
                    value={r.severity}
                    onChange={(e) =>
                      patchRisk(r.id, {
                        severity: e.target.value as Severity,
                      })
                    }
                    className="field w-28 py-1.5 text-[12px]"
                    aria-label="Severity"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setRisks(build.risks.filter((x) => x.id !== r.id))
                    }
                    className="rounded p-1.5 text-steel-600 hover:bg-red-500/10 hover:text-red-400"
                    aria-label="Remove risk"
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
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

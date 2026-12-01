"use client";

import { newId } from "@/lib/store";
import { STATUS_LABEL } from "@/lib/types";
import type { Build, BuildStatus } from "@/lib/types";
import { Progress } from "@/components/ui";

const STATUSES = Object.keys(STATUS_LABEL) as BuildStatus[];

export function OverviewTab({
  build,
  updateBuild,
}: {
  build: Build;
  updateBuild: (id: string, patch: Partial<Build>) => void;
}) {
  const c = build.constraints;

  function setConstraint<K extends keyof typeof c>(key: K, value: (typeof c)[K]) {
    updateBuild(build.id, { constraints: { ...c, [key]: value } });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <div className="panel p-6 lg:col-span-2">
        <h2 className="text-[15px] font-semibold text-white">
          Constraints that change the design
        </h2>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-steel-500">
          Fill these in before the parts list. Budget, tools, skill and power
          source decide which design is actually buildable — not which one looks
          best.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="budget" className="label mb-2">
              Budget
            </label>
            <div className="flex gap-2">
              <input
                id="budget"
                type="number"
                min={0}
                value={c.budget || ""}
                onChange={(e) => setConstraint("budget", Number(e.target.value))}
                className="field"
                placeholder="0"
              />
              <select
                value={c.currency}
                onChange={(e) => setConstraint("currency", e.target.value)}
                className="field w-24"
                aria-label="Currency"
              >
                {["USD", "EUR", "GBP", "NGN", "CAD", "AUD", "INR"].map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="deadline" className="label mb-2">
              Timeline
            </label>
            <input
              id="deadline"
              value={c.deadline}
              onChange={(e) => setConstraint("deadline", e.target.value)}
              className="field"
              placeholder="e.g. 6 weekends"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="tools" className="label mb-2">
              Tools available
            </label>
            <textarea
              id="tools"
              value={c.tools}
              onChange={(e) => setConstraint("tools", e.target.value)}
              rows={2}
              className="field resize-y"
              placeholder="e.g. MIG welder, angle grinder, drill press, soldering iron, multimeter"
            />
          </div>

          <div>
            <label htmlFor="skill" className="label mb-2">
              Skill level
            </label>
            <input
              id="skill"
              value={c.skill}
              onChange={(e) => setConstraint("skill", e.target.value)}
              className="field"
              placeholder="e.g. beginner at welding, confident with electronics"
            />
          </div>

          <div>
            <label htmlFor="power" className="label mb-2">
              Power source
            </label>
            <input
              id="power"
              value={c.power}
              onChange={(e) => setConstraint("power", e.target.value)}
              className="field"
              placeholder="e.g. 3S LiPo, 12 V DC, mains 230 V"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="environment" className="label mb-2">
              Environment
            </label>
            <input
              id="environment"
              value={c.environment}
              onChange={(e) => setConstraint("environment", e.target.value)}
              className="field"
              placeholder="e.g. indoor flat floor, outdoor wet, workshop with ventilation"
            />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="panel p-6">
          <h2 className="text-[15px] font-semibold text-white">Status</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => updateBuild(build.id, { status: s })}
                className={`rounded-lg border px-3 py-2 text-[12px] font-medium transition-colors ${
                  build.status === s
                    ? "border-forge-500/60 bg-forge-500/10 text-forge-400"
                    : "border-white/10 bg-white/[0.02] text-steel-300 hover:border-white/20"
                }`}
              >
                {STATUS_LABEL[s]}
              </button>
            ))}
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="text-[15px] font-semibold text-white">Tags</h2>
          <p className="mt-1.5 text-[12px] text-steel-500">
            Comma separated. Used by search.
          </p>
          <input
            value={build.tags.join(", ")}
            onChange={(e) =>
              updateBuild(build.id, {
                tags: e.target.value
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              })
            }
            className="field mt-3"
            placeholder="rover, esp32, beginner"
          />
        </div>

        <div className="panel p-6">
          <h2 className="text-[15px] font-semibold text-white">Progress</h2>
          <div className="mt-4 space-y-4">
            <Progress
              value={build.steps.filter((s) => s.done).length}
              total={build.steps.length}
              label="Assembly steps"
            />
            <Progress
              value={build.bom.filter((p) => p.status === "received").length}
              total={build.bom.length}
              label="Parts received"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

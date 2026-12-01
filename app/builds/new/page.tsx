"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useBuilds } from "@/lib/store";
import { emptyBuild } from "@/lib/templates";
import { CATEGORY_LABEL } from "@/lib/types";
import type { BuildCategory } from "@/lib/types";
import { SectionHeading } from "@/components/ui";

const CATEGORIES = Object.keys(CATEGORY_LABEL) as BuildCategory[];

const HINTS: Record<BuildCategory, string> = {
  robot: "Drivetrain, actuators, control electronics, power budget, sensors.",
  vehicle: "Chassis, suspension geometry, drivetrain, braking, weight distribution.",
  structure: "Frame layout, material, joint design, jig, weld sequence, distortion.",
  electronics: "Power path, protection, logic, I/O, enclosure, wiring schedule.",
  mechanical: "Tolerances, fits, fasteners, bearing selection, DFM.",
  custom: "Decompose into subsystems, find the killer risk, prototype that first.",
};

export default function NewBuildPage() {
  const router = useRouter();
  const { addBuild } = useBuilds();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<BuildCategory>("robot");
  const [summary, setSummary] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const build = emptyBuild(name, category, summary);
    addBuild(build);
    router.push(`/builds/${build.id}`);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <SectionHeading
        eyebrow="New"
        title="Start a build"
        body="Name it and pick the discipline. You can change everything later — the point is to get the constraints down before the parts list."
      />

      <form onSubmit={submit} className="panel space-y-6 p-6">
        <div>
          <label htmlFor="name" className="label mb-2">
            Build name
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Two-seat electric kart"
            className="field"
            autoFocus
            required
          />
        </div>

        <div>
          <span className="label mb-2">Discipline</span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-lg border px-3 py-2.5 text-left text-[12.5px] font-medium transition-colors ${
                  category === c
                    ? "border-forge-500/60 bg-forge-500/10 text-forge-400"
                    : "border-white/10 bg-white/[0.02] text-steel-300 hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                {CATEGORY_LABEL[c]}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-steel-500">
            {HINTS[category]}
          </p>
        </div>

        <div>
          <label htmlFor="summary" className="label mb-2">
            What is it? <span className="normal-case text-steel-600">(optional)</span>
          </label>
          <textarea
            id="summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={3}
            placeholder="One or two sentences: what it does, who it is for, what success looks like."
            className="field resize-y"
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-white/[0.07] pt-5">
          <button
            type="button"
            onClick={() => router.push("/builds")}
            className="btn-ghost"
          >
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={!name.trim()}>
            Create build
          </button>
        </div>
      </form>
    </div>
  );
}

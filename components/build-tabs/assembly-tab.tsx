"use client";

import { useState } from "react";
import { newId } from "@/lib/store";
import { duration } from "@/lib/format";
import type { Build } from "@/lib/types";
import { EmptyState, Progress } from "@/components/ui";

export function AssemblyTab({
  build,
  updateBuild,
}: {
  build: Build;
  updateBuild: (id: string, patch: Partial<Build>) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);

  function setSteps(steps: Build["steps"]) {
    updateBuild(build.id, { steps });
  }

  function addStep() {
    const id = newId("step");
    setSteps([
      ...build.steps,
      {
        id,
        title: "",
        detail: "",
        tools: [],
        durationMin: 30,
        safety: "",
        done: false,
      },
    ]);
    setOpen(id);
  }

  function patchStep(id: string, patch: Partial<Build["steps"][number]>) {
    setSteps(build.steps.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function move(id: string, dir: -1 | 1) {
    const i = build.steps.findIndex((s) => s.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= build.steps.length) return;
    const next = [...build.steps];
    [next[i], next[j]] = [next[j], next[i]];
    setSteps(next);
  }

  const done = build.steps.filter((s) => s.done).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-[220px] flex-1">
          <Progress value={done} total={build.steps.length} label="Steps done" />
        </div>
        <button type="button" onClick={addStep} className="btn-primary">
          Add step
        </button>
      </div>

      {build.steps.length === 0 ? (
        <EmptyState
          title="No assembly steps"
          body="Write the sequence in the order you will actually do it. Each step gets its own tools, time estimate and safety call-out."
          action={
            <button type="button" onClick={addStep} className="btn-primary">
              Add the first step
            </button>
          }
        />
      ) : (
        <ol className="space-y-2">
          {build.steps.map((s, i) => {
            const isOpen = open === s.id;
            return (
              <li
                key={s.id}
                className={`panel overflow-hidden transition-colors ${
                  s.done ? "border-emerald-500/20" : ""
                }`}
              >
                <div className="flex items-start gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => patchStep(s.id, { done: !s.done })}
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition-colors ${
                      s.done
                        ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                        : "border-white/15 bg-white/[0.03] text-transparent hover:border-forge-500/50"
                    }`}
                    aria-label={s.done ? "Mark step incomplete" : "Mark step complete"}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : s.id)}
                      className="block w-full text-left"
                    >
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="mono text-steel-600">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[13.5px] font-medium ${
                            s.done
                              ? "text-steel-500 line-through"
                              : "text-white"
                          }`}
                        >
                          {s.title || "Untitled step"}
                        </span>
                        <span className="mono text-steel-600">
                          {duration(s.durationMin)}
                        </span>
                        {s.safety ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                            safety
                          </span>
                        ) : null}
                      </div>
                      {!isOpen && s.detail ? (
                        <p className="mt-1 line-clamp-1 text-[12px] text-steel-500">
                          {s.detail}
                        </p>
                      ) : null}
                    </button>

                    {isOpen ? (
                      <div className="mt-4 space-y-3">
                        <input
                          value={s.title}
                          onChange={(e) =>
                            patchStep(s.id, { title: e.target.value })
                          }
                          className="field"
                          placeholder="Step title"
                        />
                        <textarea
                          value={s.detail}
                          onChange={(e) =>
                            patchStep(s.id, { detail: e.target.value })
                          }
                          rows={4}
                          className="field resize-y"
                          placeholder="What to do, in order. Include the check that tells you it is right before moving on."
                        />
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="label mb-1.5">Tools</label>
                            <input
                              value={s.tools.join(", ")}
                              onChange={(e) =>
                                patchStep(s.id, {
                                  tools: e.target.value
                                    .split(",")
                                    .map((t) => t.trim())
                                    .filter(Boolean),
                                })
                              }
                              className="field"
                              placeholder="Comma separated"
                            />
                          </div>
                          <div>
                            <label className="label mb-1.5">
                              Time estimate (min)
                            </label>
                            <input
                              type="number"
                              min={0}
                              value={s.durationMin}
                              onChange={(e) =>
                                patchStep(s.id, {
                                  durationMin: Number(e.target.value),
                                })
                              }
                              className="field"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="label mb-1.5">
                            Safety call-out
                          </label>
                          <input
                            value={s.safety}
                            onChange={(e) =>
                              patchStep(s.id, { safety: e.target.value })
                            }
                            className="field"
                            placeholder="e.g. Full face shield, clamp the workpiece, fire extinguisher within reach"
                          />
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => move(s.id, -1)}
                              className="btn-ghost px-2.5 py-1.5"
                              aria-label="Move step up"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              onClick={() => move(s.id, 1)}
                              className="btn-ghost px-2.5 py-1.5"
                              aria-label="Move step down"
                            >
                              ↓
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setSteps(build.steps.filter((x) => x.id !== s.id))
                            }
                            className="btn-danger px-3 py-1.5"
                          >
                            Remove step
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

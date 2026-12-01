"use client";

import { useRouter } from "next/navigation";
import { useBuilds } from "@/lib/store";
import { TEMPLATES } from "@/lib/templates";
import { CATEGORY_LABEL } from "@/lib/types";
import { money, duration } from "@/lib/format";
import { SectionHeading } from "@/components/ui";

export default function TemplatesPage() {
  const router = useRouter();
  const { addBuild } = useBuilds();

  function useTemplate(tplId: string) {
    const tpl = TEMPLATES.find((t) => t.id === tplId);
    if (!tpl) return;
    const build = tpl.build();
    addBuild(build);
    router.push(`/builds/${build.id}`);
  }

  return (
    <div>
      <SectionHeading
        eyebrow="Templates"
        title="Worked builds you can edit"
        body="Each template opens as a complete build in your workspace: constraints, a BOM with suppliers and prices, ordered assembly steps with tools and safety notes, risks and documentation. Nothing here is a placeholder."
      />

      <div className="space-y-5">
        {TEMPLATES.map((t) => {
          const b = t.build();
          const cost = b.bom.reduce((s, p) => s + p.qty * p.unitPrice, 0);
          const mins = b.steps.reduce((s, st) => s + st.durationMin, 0);

          return (
            <div key={t.id} id={t.id} className="panel p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 max-w-2xl">
                  <span className="chip">{CATEGORY_LABEL[t.category]}</span>
                  <h2 className="mt-3 text-lg font-semibold tracking-tight text-white">
                    {t.name}
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-steel-400">
                    {t.blurb}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => useTemplate(t.id)}
                  className="btn-primary shrink-0"
                >
                  Use this template
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4 sm:grid-cols-4">
                <div>
                  <p className="label">Parts</p>
                  <p className="mono mt-1 text-steel-200">{b.bom.length}</p>
                </div>
                <div>
                  <p className="label">Est. cost</p>
                  <p className="mono mt-1 text-steel-200">{money(cost)}</p>
                </div>
                <div>
                  <p className="label">Steps</p>
                  <p className="mono mt-1 text-steel-200">{b.steps.length}</p>
                </div>
                <div>
                  <p className="label">Est. time</p>
                  <p className="mono mt-1 text-steel-200">{duration(mins)}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {b.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel mt-6 p-6">
        <h2 className="text-[15px] font-semibold text-white">
          Nothing here fits your build?
        </h2>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-steel-400">
          Start blank and use the same structure. The templates exist to show the
          level of detail a build needs — not to limit what you can make.
        </p>
        <button
          type="button"
          onClick={() => router.push("/builds/new")}
          className="btn-ghost mt-4"
        >
          Start a blank build
        </button>
      </div>
    </div>
  );
}

import Link from "next/link";
import type { Build } from "@/lib/types";
import { money } from "@/lib/format";
import { CategoryBadge, Progress, StatusBadge } from "./ui";

export function BuildCard({ build }: { build: Build }) {
  const total = build.bom.reduce((s, p) => s + p.qty * p.unitPrice, 0);
  const done = build.steps.filter((s) => s.done).length;
  const received = build.bom.filter((p) => p.status === "received").length;

  return (
    <Link
      href={`/builds/${build.id}`}
      className="panel panel-hover group flex flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <CategoryBadge category={build.category} />
        <StatusBadge status={build.status} />
      </div>

      <h3 className="mt-4 text-[15px] font-semibold leading-snug text-white group-hover:text-forge-400">
        {build.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-steel-400">
        {build.summary || "No summary yet."}
      </p>

      <div className="mt-4">
        <Progress value={done} total={build.steps.length} label="Assembly" />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-steel-600">
            Parts
          </p>
          <p className="mono mt-0.5 text-steel-300">
            {received}/{build.bom.length}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-steel-600">
            Cost
          </p>
          <p className="mono mt-0.5 text-steel-300">
            {money(total, build.constraints.currency)}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-wider text-steel-600">
            Risks
          </p>
          <p className="mono mt-0.5 text-steel-300">{build.risks.length}</p>
        </div>
      </div>
    </Link>
  );
}

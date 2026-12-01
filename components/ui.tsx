import type { BuildCategory, BuildStatus, Severity } from "@/lib/types";
import { CATEGORY_LABEL, STATUS_LABEL } from "@/lib/types";

const STATUS_STYLE: Record<BuildStatus, string> = {
  concept: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  design: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  sourcing: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  assembly: "border-forge-500/40 bg-forge-500/10 text-forge-400",
  testing: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  done: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const SEVERITY_STYLE: Record<Severity, string> = {
  low: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  high: "border-red-500/40 bg-red-500/10 text-red-300",
};

export function StatusBadge({ status }: { status: BuildStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${STATUS_STYLE[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function CategoryBadge({ category }: { category: BuildCategory }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-steel-300">
      {CATEGORY_LABEL[category]}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${SEVERITY_STYLE[severity]}`}
    >
      {severity}
    </span>
  );
}

export function Progress({
  value,
  total,
  label,
}: {
  value: number;
  total: number;
  label?: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-[0.14em] text-steel-500">
          {label ?? "Progress"}
        </span>
        <span className="mono text-steel-300">
          {value}/{total}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-forge-500 transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="panel px-4 py-3.5">
      <p className="label">{label}</p>
      <p className="mt-1.5 text-lg font-semibold tracking-tight text-white">
        {value}
      </p>
      {hint ? <p className="mt-0.5 text-[11px] text-steel-500">{hint}</p> : null}
    </div>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="panel flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-steel-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3v18M3 12h18" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-steel-500">
        {body}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  action,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-forge-500">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="text-xl font-semibold tracking-tight text-white">
          {title}
        </h2>
        {body ? (
          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-steel-400">
            {body}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

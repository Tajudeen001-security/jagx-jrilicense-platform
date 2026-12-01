"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useBuild } from "@/lib/store";
import { money, duration, shortDate } from "@/lib/format";
import { CATEGORY_LABEL, STATUS_LABEL } from "@/lib/types";
import type { Build, BuildStatus } from "@/lib/types";
import { CategoryBadge, EmptyState, Stat, StatusBadge } from "@/components/ui";
import { OverviewTab } from "@/components/build-tabs/overview-tab";
import { BomTab } from "@/components/build-tabs/bom-tab";
import { AssemblyTab } from "@/components/build-tabs/assembly-tab";
import { DocsTab } from "@/components/build-tabs/docs-tab";
import { RisksTab } from "@/components/build-tabs/risks-tab";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "bom", label: "Parts & BOM" },
  { id: "assembly", label: "Assembly" },
  { id: "docs", label: "Documentation" },
  { id: "risks", label: "Risks" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function BuildPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { build, ready, updateBuild, removeBuild } = useBuild(params.id);
  const [tab, setTab] = useState<TabId>("overview");

  if (!ready) {
    return <div className="panel h-64 animate-pulse" />;
  }

  if (!build) {
    return (
      <EmptyState
        title="Build not found"
        body="This build is not in this browser's storage. Builds are saved locally, so a link opened on another device or after clearing site data will not find it."
        action={
          <Link href="/builds" className="btn-primary">
            Back to builds
          </Link>
        }
      />
    );
  }

  const total = build.bom.reduce((s, p) => s + p.qty * p.unitPrice, 0);
  const done = build.steps.filter((s) => s.done).length;
  const totalMin = build.steps.reduce((s, st) => s + st.durationMin, 0);
  const received = build.bom.filter((p) => p.status === "received").length;
  const highRisks = build.risks.filter((r) => r.severity === "high").length;

  function exportJson() {
    if (!build) return;
    const blob = new Blob([JSON.stringify(build, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${build.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportBomCsv() {
    if (!build) return;
    const head = [
      "Name",
      "Spec",
      "Qty",
      "Unit price",
      "Line total",
      "Supplier",
      "Part number",
      "Category",
      "Status",
      "Notes",
    ];
    const rows = build.bom.map((p) => [
      p.name,
      p.spec,
      p.qty,
      p.unitPrice,
      (p.qty * p.unitPrice).toFixed(2),
      p.supplier,
      p.partNumber,
      p.category,
      p.status,
      p.notes,
    ]);
    const csv = [head, ...rows]
      .map((r) =>
        r
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${build.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-bom.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/builds"
          className="mb-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-steel-500 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          All builds
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <CategoryBadge category={build.category} />
              <StatusBadge status={build.status} />
              <span className="mono text-steel-600">
                updated {shortDate(build.updatedAt)}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {build.name}
            </h1>
            {build.summary ? (
              <p className="mt-2 max-w-3xl text-[13.5px] leading-relaxed text-steel-400">
                {build.summary}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={exportJson} className="btn-ghost">
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    `Delete "${build.name}"? This cannot be undone.`
                  )
                ) {
                  removeBuild(build.id);
                  router.push("/builds");
                }
              }}
              className="btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="BOM cost"
          value={money(total, build.constraints.currency)}
          hint={
            build.constraints.budget > 0
              ? `Budget ${money(build.constraints.budget, build.constraints.currency)}`
              : "No budget set"
          }
        />
        <Stat
          label="Parts received"
          value={`${received}/${build.bom.length}`}
          hint="Mark lines as ordered / received"
        />
        <Stat
          label="Assembly"
          value={`${done}/${build.steps.length}`}
          hint={`${duration(totalMin)} estimated`}
        />
        <Stat
          label="High risks"
          value={String(highRisks)}
          hint={`${build.risks.length} logged in total`}
        />
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-1 overflow-x-auto border-b border-white/[0.07]">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`relative whitespace-nowrap px-4 py-2.5 text-[13px] font-medium transition-colors ${
              tab === t.id
                ? "text-white"
                : "text-steel-500 hover:text-steel-300"
            }`}
          >
            {t.label}
            {tab === t.id ? (
              <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-forge-500" />
            ) : null}
          </button>
        ))}
      </div>

      {tab === "overview" ? (
        <OverviewTab build={build} updateBuild={updateBuild} />
      ) : null}
      {tab === "bom" ? (
        <BomTab
          build={build}
          updateBuild={updateBuild}
          exportBomCsv={exportBomCsv}
        />
      ) : null}
      {tab === "assembly" ? (
        <AssemblyTab build={build} updateBuild={updateBuild} />
      ) : null}
      {tab === "docs" ? (
        <DocsTab build={build} updateBuild={updateBuild} />
      ) : null}
      {tab === "risks" ? (
        <RisksTab build={build} updateBuild={updateBuild} />
      ) : null}
    </div>
  );
}

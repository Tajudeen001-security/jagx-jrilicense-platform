"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useBuilds } from "@/lib/store";
import { CATEGORY_LABEL, STATUS_LABEL } from "@/lib/types";
import type { BuildCategory, BuildStatus } from "@/lib/types";
import { BuildCard } from "@/components/build-card";
import { EmptyState, SectionHeading } from "@/components/ui";

const CATEGORIES = Object.keys(CATEGORY_LABEL) as BuildCategory[];
const STATUSES = Object.keys(STATUS_LABEL) as BuildStatus[];

export default function BuildsPage() {
  const { builds, ready } = useBuilds();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<BuildCategory | "all">("all");
  const [status, setStatus] = useState<BuildStatus | "all">("all");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return builds.filter((b) => {
      if (cat !== "all" && b.category !== cat) return false;
      if (status !== "all" && b.status !== status) return false;
      if (!needle) return true;
      return (
        b.name.toLowerCase().includes(needle) ||
        b.summary.toLowerCase().includes(needle) ||
        b.tags.some((t) => t.toLowerCase().includes(needle))
      );
    });
  }, [builds, q, cat, status]);

  return (
    <div>
      <SectionHeading
        eyebrow="Workspace"
        title="Builds"
        body="Every build you are working on, from first sketch to finished object. Stored in this browser — export a build to keep a copy."
        action={
          <Link href="/builds/new" className="btn-primary">
            New build
          </Link>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search builds, tags, summaries…"
            className="field pl-9"
            aria-label="Search builds"
          />
        </div>

        <select
          value={cat}
          onChange={(e) => setCat(e.target.value as BuildCategory | "all")}
          className="field sm:w-44"
          aria-label="Filter by category"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABEL[c]}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as BuildStatus | "all")}
          className="field sm:w-40"
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      {!ready ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="panel h-56 animate-pulse" />
          ))}
        </div>
      ) : builds.length === 0 ? (
        <EmptyState
          title="No builds yet"
          body="Start from a blank build, or open one of the worked templates — a rover, a welded chassis or a control module — and edit it into your own."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/builds/new" className="btn-primary">
                New build
              </Link>
              <Link href="/templates" className="btn-ghost">
                Browse templates
              </Link>
            </div>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="Nothing matches"
          body="No build matches that search and filter combination. Clear the filters to see everything."
          action={
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setQ("");
                setCat("all");
                setStatus("all");
              }}
            >
              Clear filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <BuildCard key={b.id} build={b} />
          ))}
        </div>
      )}
    </div>
  );
}

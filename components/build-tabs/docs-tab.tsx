"use client";

import { useState } from "react";
import { newId } from "@/lib/store";
import { shortDate } from "@/lib/format";
import type { Build } from "@/lib/types";
import { EmptyState } from "@/components/ui";

export function DocsTab({
  build,
  updateBuild,
}: {
  build: Build;
  updateBuild: (id: string, patch: Partial<Build>) => void;
}) {
  const [active, setActive] = useState<string | null>(
    build.docs[0]?.id ?? null
  );
  const doc = build.docs.find((d) => d.id === active) ?? null;

  function setDocs(docs: Build["docs"]) {
    updateBuild(build.id, { docs });
  }

  function addDoc() {
    const id = newId("doc");
    setDocs([
      ...build.docs,
      {
        id,
        title: "Untitled document",
        body: "",
        updatedAt: new Date().toISOString(),
      },
    ]);
    setActive(id);
  }

  function patchDoc(id: string, patch: Partial<Build["docs"][number]>) {
    setDocs(
      build.docs.map((d) =>
        d.id === id
          ? { ...d, ...patch, updatedAt: new Date().toISOString() }
          : d
      )
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
      <div className="panel h-fit p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="label">Documents</span>
          <button
            type="button"
            onClick={addDoc}
            className="rounded p-1 text-steel-400 hover:bg-white/[0.06] hover:text-white"
            aria-label="Add document"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        <ul className="space-y-0.5">
          {build.docs.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => setActive(d.id)}
                className={`w-full truncate rounded-md px-2.5 py-2 text-left text-[12.5px] transition-colors ${
                  active === d.id
                    ? "bg-forge-500/10 text-forge-400"
                    : "text-steel-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {d.title || "Untitled"}
              </button>
            </li>
          ))}
          {build.docs.length === 0 ? (
            <li className="px-2.5 py-3 text-[12px] text-steel-600">
              No documents yet.
            </li>
          ) : null}
        </ul>
      </div>

      {doc ? (
        <div className="panel p-6">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={doc.title}
              onChange={(e) => patchDoc(doc.id, { title: e.target.value })}
              className="field flex-1 text-[15px] font-semibold"
              placeholder="Document title"
            />
            <button
              type="button"
              onClick={() => {
                setDocs(build.docs.filter((d) => d.id !== doc.id));
                setActive(null);
              }}
              className="btn-danger"
            >
              Delete
            </button>
          </div>
          <textarea
            value={doc.body}
            onChange={(e) => patchDoc(doc.id, { body: e.target.value })}
            rows={22}
            className="field mono mt-4 resize-y leading-relaxed"
            placeholder={
              "Wiring schedule, weld procedure, inspection checklist, design intent…\n\nPlain text. Write it while you build, not after."
            }
          />
          <p className="mt-2 text-[11px] text-steel-600">
            Last edited {shortDate(doc.updatedAt)}
          </p>
        </div>
      ) : (
        <EmptyState
          title="No document selected"
          body="Create a document for the wiring schedule, the weld procedure, the inspection checklist or the design intent."
          action={
            <button type="button" onClick={addDoc} className="btn-primary">
              New document
            </button>
          }
        />
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import type { Build } from "./types";

const KEY = "jagx.builds.v1";
const EVENT = "jagx:builds-changed";

function read(): Build[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Build[]) : [];
  } catch {
    return [];
  }
}

function write(builds: Build[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(builds));
  window.dispatchEvent(new Event(EVENT));
}

export function newId(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now()
    .toString(36)
    .slice(-4)}`;
}

export function useBuilds() {
  const [builds, setBuilds] = useState<Build[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBuilds(read());
    setReady(true);
    const sync = () => setBuilds(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const save = useCallback((next: Build[]) => {
    write(next);
    setBuilds(next);
  }, []);

  const addBuild = useCallback(
    (build: Build) => {
      save([build, ...read()]);
      return build;
    },
    [save]
  );

  const updateBuild = useCallback(
    (id: string, patch: Partial<Build> | ((b: Build) => Build)) => {
      const next = read().map((b) => {
        if (b.id !== id) return b;
        const updated =
          typeof patch === "function" ? patch(b) : { ...b, ...patch };
        return { ...updated, updatedAt: new Date().toISOString() };
      });
      save(next);
    },
    [save]
  );

  const removeBuild = useCallback(
    (id: string) => {
      save(read().filter((b) => b.id !== id));
    },
    [save]
  );

  return { builds, ready, addBuild, updateBuild, removeBuild };
}

export function useBuild(id: string) {
  const { builds, ready, updateBuild, removeBuild } = useBuilds();
  const build = builds.find((b) => b.id === id) ?? null;
  return { build, ready, updateBuild, removeBuild };
}

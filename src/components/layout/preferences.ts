"use client";

import { useSyncExternalStore } from "react";

const key = "hj.display.v1";
const defaults = { still: false, contrast: false, size: 100, temporary: false };
type Preferences = typeof defaults;
let current = defaults;
let initialized = false;
const listeners = new Set<() => void>();

function publish(next: Preferences) {
  current = next;
  const root = document.documentElement;
  root.dataset.hjMotion = next.still ? "off" : "system";
  root.dataset.hjContrast = next.contrast ? "high" : "standard";
  root.dataset.hjSize = String(next.size);
  listeners.forEach(fn => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  if (!initialized) {
    initialized = true;
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      publish({ still: saved?.still === true, contrast: saved?.contrast === true,
        size: [100,112,125].includes(saved?.size) ? saved.size : 100, temporary: false });
    } catch { publish({ ...defaults, temporary: true }); }
  }
  return () => { listeners.delete(fn); };
}

export function usePreferences() {
  return useSyncExternalStore(subscribe, () => current, () => defaults);
}

export function changePreferences(patch: Partial<Preferences> | "reset") {
  const next = patch === "reset" ? { ...defaults } : { ...current, ...patch, temporary: false };
  try {
    if (patch === "reset") localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ still: next.still, contrast: next.contrast, size: next.size }));
  } catch { next.temporary = true; }
  publish(next);
}

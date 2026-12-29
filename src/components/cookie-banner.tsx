"use client";

import { useSyncExternalStore } from "react";
import { buttonClass } from "./button";

const KEY = "blc-cookies";
let dismissed = false; // covers browsers where storage is blocked
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
function hasChosen() {
  try {
    return dismissed || localStorage.getItem(KEY) !== null;
  } catch {
    return dismissed;
  }
}

export function CookieBanner() {
  const chosen = useSyncExternalStore(subscribe, hasChosen, () => true);
  if (chosen) return null;

  const choose = (value: "needed" | "all") => {
    dismissed = true;
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    listeners.forEach((fn) => fn());
  };

  return (
    <section aria-label="Cookies" className="on-dark fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl bg-pine p-4 text-white shadow-card sm:p-5">
      <p className="min-w-0 flex-1 basis-72 text-sm sm:text-base">We use cookies to keep you logged in and to see which pages help. You choose.</p>
      <div className="flex flex-1 gap-2 sm:flex-none">
        <button type="button" onClick={() => choose("needed")} className={buttonClass("glass", "flex-1 whitespace-nowrap px-4!")}>Only needed ones</button>
        <button type="button" onClick={() => choose("all")} className={buttonClass("red", "flex-1 whitespace-nowrap px-4!")}>Accept all</button>
      </div>
    </section>
  );
}

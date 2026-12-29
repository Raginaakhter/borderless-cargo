"use client";

import { useState } from "react";
import { statusMeanings, statusNames } from "@/data/tracking";
import type { Service } from "@/lib/pricing";

export function StatusExplorer({ service }: { service: Service }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {statusNames(service).map((name, i) => (
          <button key={name} type="button" aria-pressed={i === active} aria-controls="status-meaning" onClick={() => setActive(i)} className="group flex flex-col text-left">
            <span className={`block h-2 w-full transition-colors duration-500 ${i <= active ? "bg-pine" : "bg-mint group-hover:bg-leaf/50"}`} />
            <span className={`block py-3 pr-2 leading-snug ${i === active ? "font-bold" : "font-medium"}`}>{name}</span>
          </button>
        ))}
      </div>
      <p id="status-meaning" aria-live="polite" className="lead mt-3 min-h-20 max-w-2xl text-ink">{statusMeanings[active]}</p>
    </div>
  );
}

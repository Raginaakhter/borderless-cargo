"use client";

import * as m from "motion/react-m";
import { sampleShipments, statusNames } from "@/data/tracking";

const shipment = sampleShipments[0];
const names = statusNames(shipment.service);

export function TrackingCard() {
  return (
    <div className="rounded-2xl bg-white p-6 text-forest shadow-card sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{shipment.ref}</h3>
          <p className="text-ink">Sydney to Dhaka, 2 boxes</p>
        </div>
        <span className="rounded-lg bg-pale px-3 py-1.5 text-sm font-semibold">In transit</span>
      </div>
      <ol className="mt-6">
        {names.map((name, i) => {
          const done = i <= shipment.current;
          return (
            <li key={name} className="relative flex items-center gap-4 pb-6 last:pb-0">
              {i < names.length - 1 && (
                <span className="absolute left-[0.5625rem] top-4 h-full w-0.5 bg-line">
                  {i < shipment.current && (
                    <m.span
                      className="block h-full origin-top bg-leaf"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 + i * 0.5 }}
                    />
                  )}
                </span>
              )}
              <span className={`relative size-5 shrink-0 rounded-full border-2 ${i === shipment.current ? "border-[6px] border-leaf bg-white" : done ? "border-leaf bg-leaf" : "border-[#a9bfb3] bg-white"}`} />
              <span className="flex flex-1 flex-col justify-between gap-x-3 sm:flex-row sm:items-baseline">
                <span className={done ? "font-semibold" : "text-ink"}>{name}</span>
                <span className="text-sm text-ink tabular-nums">{shipment.times[i]}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

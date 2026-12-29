"use client";

import { MapPin, Tag } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { aud, quote, taka, type Service } from "@/lib/pricing";
import { ButtonLink, buttonClass } from "../button";

export function QuickPanel() {
  const router = useRouter();
  const [ref, setRef] = useState("");
  const [service, setService] = useState<Service>("cargo");
  const [weight, setWeight] = useState("10");
  const price = quote({ service, weight: Number(weight) });
  const query = `?service=${service}&weight=${encodeURIComponent(weight)}`;

  return (
    <section aria-label="Track or get a price" className="shell relative z-10 -mt-32 sm:-mt-28 lg:-mt-24">
      <div className="grid overflow-hidden rounded-2xl bg-white shadow-card lg:grid-cols-[1fr_1.65fr]">
        <form
          className="on-dark flex flex-col bg-pine p-6 text-white sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/track?ref=${encodeURIComponent(ref.trim())}`);
          }}
        >
          <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight"><MapPin className="size-5" /> Track a shipment</h2>
          <label className="label mt-5" htmlFor="quick-ref">Tracking number or booking reference</label>
          <input id="quick-ref" className="field" required placeholder="BLC-20487" autoComplete="off" value={ref} onChange={(e) => setRef(e.target.value)} />
          <button className={buttonClass("white", "mt-5 w-full lg:mt-auto")}>Track</button>
        </form>
        <div className="p-6 sm:p-8">
          <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight"><Tag className="size-5 text-leaf" /> Quick price</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-[2.4fr_1fr]">
            <div>
              <label className="label" htmlFor="quick-service">Service and direction</label>
              <select id="quick-service" className="field" value={service} onChange={(e) => setService(e.target.value as Service)}>
                <option value="cargo">Cargo, Australia to Bangladesh</option>
                <option value="courier">Courier, Bangladesh to Australia</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="quick-weight">Weight in kg</label>
              <input id="quick-weight" className="field" type="number" inputMode="decimal" min="0.1" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <output htmlFor="quick-service quick-weight">
              <span className="block text-3xl font-semibold tracking-tight tabular-nums">{aud(price.total)}</span>
              <span className="text-sm text-ink">about {taka(price.taka)}, sample rate</span>
            </output>
            <div className="flex flex-1 gap-2.5 sm:flex-none">
              <ButtonLink href={`/calculator${query}`} variant="outline" className="flex-1 whitespace-nowrap">Full calculator</ButtonLink>
              <ButtonLink href={`/book${query}`} className="flex-1 whitespace-nowrap">Book now</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

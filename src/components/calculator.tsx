"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { aud, kg, quote, rates, routes, taka } from "@/lib/pricing";
import { ButtonLink } from "./button";
import { defaultSizes, readRoute, readWeight, RouteFields, SizeFields, sizeNumbers } from "./route-fields";

export function CalculatorFromLink() {
  return <Calculator params={useSearchParams()} />;
}

export function Calculator({ params = null }: { params?: URLSearchParams | null }) {
  const [route, setRoute] = useState(() => readRoute(params));
  const [sizes, setSizes] = useState(() => ({ ...defaultSizes, weight: readWeight(params) }));
  const [fragile, setFragile] = useState(false);
  const q = quote({ service: route.service, ...sizeNumbers(sizes), fragile });
  const bookLink = `/book?${new URLSearchParams({ ...route, ...sizes, ...(fragile && { fragile: "1" }) })}`;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
      <form className="rounded-2xl bg-pale p-5 sm:p-9" onSubmit={(e) => e.preventDefault()}>
        <h2 className="sr-only">Parcel details</h2>
        <RouteFields value={route} onChange={setRoute} />
        <div className="mt-6"><SizeFields value={sizes} onChange={setSizes} /></div>
        <p className="mt-3 text-sm text-ink">Weight is the total. Size is for one box, and we multiply it by the number of boxes.</p>
        <label className="mt-6 flex w-fit cursor-pointer items-center gap-3 py-2">
          <input type="checkbox" className="size-5 accent-pine" checked={fragile} onChange={(e) => setFragile(e.target.checked)} />
          Handle with care (fragile)
        </label>
      </form>
      <section aria-label="Your price" className="on-dark flex flex-col rounded-2xl bg-pine p-6 text-white sm:p-9">
        <h2>{routes[route.service].short}</h2>
        <output className="block">
          <span className="block text-5xl font-semibold tracking-tighter tabular-nums sm:text-6xl">{aud(q.total)}</span>
          <span className="mt-2 block text-lg">about {taka(q.taka)}</span>
        </output>
        <dl className="my-7 space-y-3 border-t border-white/20 pt-6">
          {[
            ["Real weight", kg(q.real)],
            ["Volumetric weight", kg(q.volumetric)],
            ["You pay for", kg(q.charged)],
            ["Rate per kg", aud(q.rate)],
            ...(fragile ? [["Fragile handling", aud(rates.fragile)]] : []),
            ["Exchange rate", `A$1 = ${taka(rates.takaPerDollar)}`],
          ].map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-white/85">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>)}
        </dl>
        <p className="mb-6 text-sm text-white/85">Sample rates. We confirm the price after weighing.</p>
        <ButtonLink href={bookLink} className="mt-auto">Book this shipment</ButtonLink>
      </section>
    </div>
  );
}

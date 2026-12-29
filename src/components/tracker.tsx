"use client";

import { Check, Plane } from "lucide-react";
import * as m from "motion/react-m";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { images } from "@/data/images";
import { whatsappLink } from "@/data/site";
import { sampleShipments, statusNames, type Shipment } from "@/data/tracking";
import { findShipment } from "@/lib/api";
import { ButtonLink, buttonClass } from "./button";
import { Photo } from "./photo";

export function TrackerFromLink() {
  const ref = useSearchParams().get("ref")?.trim().toUpperCase() || sampleShipments[0].ref;
  return <Tracker key={ref} initial={ref} />;
}

export function Tracker({ initial = sampleShipments[0].ref }: { initial?: string }) {
  const router = useRouter();
  // undefined = still looking, null = not found
  const [shipment, setShipment] = useState<Shipment | null | undefined>(() => sampleShipments.find((s) => s.ref === initial));

  useEffect(() => {
    let live = true;
    findShipment(initial).then((s) => live && setShipment(s));
    return () => { live = false; };
  }, [initial]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ref = String(new FormData(e.currentTarget).get("ref")).trim();
    router.push(`/track?ref=${encodeURIComponent(ref)}`, { scroll: false });
  }

  return (
    <>
      <form onSubmit={submit} className="mt-7">
        <label className="label" htmlFor="track-ref">Tracking number or booking reference. No login needed.</label>
        <div className="flex gap-2.5">
          <input id="track-ref" name="ref" className="field text-lg" required autoComplete="off" defaultValue={initial} />
          <button className={buttonClass("pine", "px-7!")}>Track</button>
        </div>
        <p className="mt-2 text-sm text-ink">Samples to try: BLC-20487 (cargo) and BLC-20391 (courier).</p>
      </form>
      <div aria-live="polite" className="mt-6">
        {shipment === undefined && <p className="rounded-2xl bg-mist p-8 text-lg">Looking for {initial}…</p>}
        {shipment === null && (
          <div className="rounded-2xl bg-pale p-7 sm:p-10">
            <h2 className="text-3xl font-semibold tracking-tight">We can’t find {initial}</h2>
            <p className="lead mb-6 mt-3 max-w-xl text-ink">Check the reference in your booking email. It starts with BLC and has five numbers. If it still doesn’t show, message us.</p>
            <ButtonLink href={whatsappLink(`Hello, I can't find my shipment ${initial}.`)} variant="pine">Chat on WhatsApp</ButtonLink>
          </div>
        )}
        {shipment && <Result s={shipment} />}
      </div>
    </>
  );
}

function Result({ s }: { s: Shipment }) {
  const names = statusNames(s.service);
  const delivered = s.current === 5;
  const progress = [0, 6, 22, 55, 82, 90, 100][s.current + 1];
  const places = [s.from, `${s.from} Airport`, `On the way to ${s.to}`, s.to, s.to, "To the receiver"];
  return (
    <>
      <section className="rounded-2xl bg-mint p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2>
            <span className="block text-lg">{s.ref} is</span>
            <span className="display block">{s.current < 0 ? "Booked" : names[s.current]}</span>
          </h2>
          <p className="text-lg">
            {s.expected && <strong className="block">{delivered ? "Arrived" : "Expected"} {s.expected}</strong>}
            Updated {s.updated}
          </p>
        </div>
        <div className="mt-9 grid grid-cols-2 items-center gap-x-5 gap-y-5 font-semibold sm:grid-cols-[auto_1fr_auto]">
          <span>{s.from}</span>
          <span className="text-right sm:order-3">{s.to}</span>
          <div className="relative col-span-2 mx-5 h-2 rounded-full bg-white sm:order-2 sm:col-span-1" role="img" aria-label={`${progress}% of the way`}>
            <m.span className="absolute inset-y-0 left-0 rounded-full bg-pine" initial={{ width: "0%" }} animate={{ width: `${progress}%` }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
            <m.span className="absolute top-1/2 grid size-11 place-items-center rounded-full bg-pine text-white" initial={{ left: "0%", x: "-50%", y: "-50%" }} animate={{ left: `${progress}%` }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
              <Plane className="size-5 rotate-45 fill-current" />
            </m.span>
          </div>
        </div>
      </section>
      <div className="relative mt-4 h-48 overflow-hidden rounded-2xl sm:h-64"><Photo photo={images.warehouseDark} sizes="(min-width: 1344px) 1300px, 100vw" /></div>
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
        <section>
          <h2 className="heading">Every step</h2>
          <ol className="mt-8">
            {names.map((name, i) => {
              const done = i < s.current || delivered;
              const now = i === s.current && !delivered;
              return (
                <li key={name} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < 5 && <span className={`absolute left-[1.1875rem] top-10 h-[calc(100%-2.5rem)] w-[3px] ${i < s.current ? "bg-pine" : "bg-line"}`} />}
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full border-2 ${done ? "border-pine bg-pine text-white" : now ? "border-pine bg-pine text-white" : "border-[#a9bfb3]"}`}>
                    {done && <Check className="size-4" strokeWidth={3} />}
                    {now && <Plane className="size-4" />}
                  </span>
                  <div className="flex flex-1 flex-col justify-between gap-x-4 sm:flex-row">
                    <div><h3 className="text-lg font-semibold">{name}</h3><p className="text-ink">{places[i]}</p></div>
                    <p className="text-ink tabular-nums">{s.times[i]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
        <div className="space-y-4">
          <section className="rounded-2xl bg-pale p-7">
            <h2 className="text-2xl font-semibold tracking-tight">Shipment</h2>
            <dl className="mt-5 space-y-2.5">
              {[["Service", s.service === "cargo" ? "Cargo" : "Courier"], ["Boxes", s.boxes], ["Weight", s.weight], ["To", s.to], ["Carrier", s.carrier]].map(([k, v]) => (
                <div key={k} className="flex gap-4"><dt className="w-20 text-ink">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-ink">For courier parcels, the carrier’s number and link appear here.</p>
          </section>
          <section className="on-dark rounded-2xl bg-pine p-7 text-white">
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">Something not right?</h2>
            <ButtonLink href={whatsappLink(`Hello, I have a question about ${s.ref}.`)}>Chat on WhatsApp</ButtonLink>
          </section>
        </div>
      </div>
    </>
  );
}

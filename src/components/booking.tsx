"use client";

import { Check } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { createBooking } from "@/lib/api";
import { aud, kg, quote, rates, taka } from "@/lib/pricing";
import { ButtonLink, buttonClass } from "./button";
import { defaultSizes, readRoute, readWeight, RouteFields, SizeFields, sizeNumbers, type Sizes } from "./route-fields";

const steps = ["Route", "People", "Parcel", "Review", "Done"];
const titles = ["Which way is it going?", "Who is sending, and who is receiving?", "What’s in the parcel?", "Check it over", "You’re booked"];
const people = { senderName: "", senderPhone: "", senderEmail: "", receiverName: "", receiverPhone: "", receiverAddress: "" };
type People = typeof people;
const personFields: { title: string; fields: [keyof People, string, string, string][] }[] = [
  { title: "Sender", fields: [["senderName", "Full name", "text", "name"], ["senderPhone", "Phone or WhatsApp", "tel", "tel"], ["senderEmail", "Email", "email", "email"]] },
  { title: "Receiver", fields: [["receiverName", "Full name", "text", "off"], ["receiverPhone", "Phone or WhatsApp", "tel", "off"], ["receiverAddress", "Delivery address", "text", "off"]] },
];

export function BookingFromLink() {
  return <Booking params={useSearchParams()} />;
}

export function Booking({ params = null }: { params?: URLSearchParams | null }) {
  const [step, setStep] = useState(0);
  const [route, setRoute] = useState(() => readRoute(params));
  const [wantsLabel, setWantsLabel] = useState(params?.get("label") === "1");
  const [who, setWho] = useState(people);
  const [sizes, setSizes] = useState<Sizes>(() => {
    const read = (k: keyof Sizes) => (Number(params?.get(k)) > 0 ? String(Number(params?.get(k))) : defaultSizes[k]);
    return { weight: readWeight(params), boxes: read("boxes"), length: read("length"), width: read("width"), height: read("height") };
  });
  const [contents, setContents] = useState("");
  const [fragile, setFragile] = useState(params?.get("fragile") === "1");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  const canLabel = route.service === "cargo" && route.from !== "Sydney";
  const label = canLabel && wantsLabel;
  const q = quote({ service: route.service, ...sizeNumbers(sizes), fragile, label });

  function go(to: number) {
    setStep(to);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < 3) return go(step + 1);
    setBusy(true);
    const ref = await createBooking({ service: route.service, from: route.from, to: route.to, boxes: Number(sizes.boxes), weight: kg(q.real), carrier: route.service === "cargo" ? "Our cargo flight" : "Chosen after drop-off" });
    setReference(ref);
    setBusy(false);
    go(4);
  }

  return (
    <>
      <ol className="mb-8 mt-8 grid grid-cols-5 gap-1.5 sm:gap-2">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className="block h-2 overflow-hidden rounded-full bg-mint"><span className={`block h-full origin-left rounded-full bg-pine transition-transform duration-500 ease-glide ${i <= step ? "scale-x-100" : "scale-x-0"}`} /></span>
            <span className={`mt-2 block text-xs sm:text-base ${i === step ? "font-bold" : "font-medium text-ink"}`}>{s}</span>
          </li>
        ))}
      </ol>
      <div className="grid items-start gap-4 lg:grid-cols-[1.9fr_1fr]">
        <form onSubmit={submit} className="rounded-2xl border-2 border-line p-5 sm:p-9">
          <h2 ref={heading} tabIndex={-1} className="mb-7 text-2xl font-semibold tracking-tight outline-none! sm:text-3xl">{titles[step]}</h2>

          {step === 0 && (
            <>
              <RouteFields value={route} onChange={setRoute} />
              {route.service === "cargo" && (
                <label className={`mt-6 flex items-center gap-4 rounded-2xl bg-pale p-5 ${canLabel ? "cursor-pointer" : ""}`}>
                  <input type="checkbox" className="size-5 shrink-0 accent-pine" checked={label} disabled={!canLabel} onChange={(e) => setWantsLabel(e.target.checked)} />
                  <span><strong className="block font-semibold">Send me an AusPost label</strong>{canLabel ? "For parcels from outside Sydney" : "For parcels from outside Sydney. From Sydney, drop it at our warehouse."}</span>
                </label>
              )}
            </>
          )}

          {step === 1 && (
            <div className="grid gap-8 md:grid-cols-2">
              {personFields.map((group) => (
                <fieldset key={group.title} className="min-w-0 space-y-4">
                  <legend className="text-lg font-semibold">{group.title}</legend>
                  {group.fields.map(([key, text, type, auto]) => (
                    <div key={key}>
                      <label className="label" htmlFor={key}>{text}</label>
                      <input id={key} className="field" type={type} autoComplete={auto} required value={who[key]} onChange={(e) => setWho({ ...who, [key]: e.target.value })} />
                    </div>
                  ))}
                </fieldset>
              ))}
            </div>
          )}

          {step === 2 && (
            <>
              <SizeFields value={sizes} onChange={setSizes} />
              <label className="label mt-5" htmlFor="contents">What are you sending?</label>
              <input id="contents" className="field" required placeholder="Clothes, toys and two books" value={contents} onChange={(e) => setContents(e.target.value)} />
              <label className="mt-5 flex w-fit cursor-pointer items-center gap-3 py-2">
                <input type="checkbox" className="size-5 accent-pine" checked={fragile} onChange={(e) => setFragile(e.target.checked)} />
                Handle with care (fragile)
              </label>
            </>
          )}

          {step === 3 && (
            <dl>
              {([
                ["Route", `${route.from} to ${route.to}`, 0],
                ["Sender", `${who.senderName}, ${who.senderPhone}`, 1],
                ["Receiver", `${who.receiverName}, ${who.receiverAddress}`, 1],
                ["Parcel", `${sizes.boxes} × ${sizes.length} × ${sizes.width} × ${sizes.height} cm, ${kg(q.real)} in total`, 2],
                ["Contents", contents + (fragile ? " (fragile)" : ""), 2],
              ] as const).map(([k, v, to]) => (
                <div key={k} className="flex flex-wrap items-baseline gap-x-4 border-b border-line py-4 first:pt-0">
                  <dt className="w-24 text-ink">{k}</dt>
                  <dd className="min-w-0 flex-1 basis-40 font-semibold break-words">{v}</dd>
                  <dd><button type="button" onClick={() => go(to)} aria-label={`Change ${k.toLowerCase()}`} className="link py-1">Change</button></dd>
                </div>
              ))}
            </dl>
          )}

          {step === 4 && (
            <div>
              <span className="grid size-16 place-items-center rounded-full bg-pine text-white"><Check className="size-8" strokeWidth={3} /></span>
              <p className="mt-6 text-lg">Your reference is</p>
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{reference}</p>
              <p className="lead mt-5 max-w-lg text-ink">
                {label ? "Next, print your AusPost label and hand the box to any Australia Post counter." : `Next, bring the box to our ${route.service === "cargo" ? "Sydney warehouse" : "Dhaka office"}.`}
              </p>
              <p className="mt-4 rounded-2xl bg-pale p-4 text-sm">This is a demo booking, saved in this browser only. Nothing has been sent to our team.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href={`/track?ref=${reference}`}>Track this parcel</ButtonLink>
                <ButtonLink href="/" variant="pale">Go home</ButtonLink>
              </div>
            </div>
          )}

          {step < 4 && (
            <div className="mt-8 flex justify-between gap-3">
              {step > 0 ? <button type="button" onClick={() => go(step - 1)} className={buttonClass("pale", "px-7!")}>Back</button> : <ButtonLink href="/services" variant="pale" className="px-7!">Back</ButtonLink>}
              <button disabled={busy} className={buttonClass("red", "px-8!")}>{step < 3 ? "Continue" : busy ? "Booking…" : "Confirm booking"}</button>
            </div>
          )}
        </form>

        <section aria-label="Your price" className="on-dark rounded-2xl bg-pine p-6 text-white sm:p-8 lg:sticky lg:top-28">
          <h2 className="text-xl font-semibold">Your price</h2>
          <output className="block">
            <span className="mt-1 block text-5xl font-semibold tracking-tighter tabular-nums">{aud(q.total)}</span>
            <span className="mt-1.5 block">about {taka(q.taka)}</span>
          </output>
          <dl className="my-6 space-y-2.5 border-t border-white/20 pt-5">
            {[
              ["Service", route.service === "cargo" ? "Cargo" : "Courier"],
              ["You pay for", kg(q.charged)],
              ["Rate per kg", aud(q.rate)],
              ...(label ? [["AusPost label", aud(rates.auspostLabel)]] : []),
              ...(fragile ? [["Fragile handling", aud(rates.fragile)]] : []),
            ].map(([k, v]) => <div key={k} className="flex justify-between gap-4"><dt className="text-white/85">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>)}
          </dl>
          <p className="text-sm text-white/85">Sample rates. No account yet? You can finish as a guest.</p>
        </section>
      </div>
    </>
  );
}

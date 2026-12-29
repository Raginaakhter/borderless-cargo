"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { sendMessage } from "@/lib/api";
import { buttonClass } from "./button";

const inputs = [["name", "Your name", "text", "name"], ["email", "Email", "email", "email"], ["phone", "Phone or WhatsApp", "tel", "tel"]] as const;

export function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  async function submit(e: FormEvent) {
    e.preventDefault();
    setState("busy");
    await sendMessage();
    setState("done");
  }
  if (state === "done") {
    return (
      <div role="status">
        <h2 className="text-3xl font-semibold tracking-tight">Thanks, the form works</h2>
        <p className="lead mb-7 mt-3 max-w-md text-ink">This is a demo, so your message was not sent. For a real answer, use WhatsApp.</p>
        <button type="button" onClick={() => setState("idle")} className={buttonClass("pine")}>Write another</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit}>
      <h2 className="mb-6 text-3xl font-semibold tracking-tight">Send a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {inputs.map(([id, label, type, auto]) => (
          <div key={id}><label className="label" htmlFor={id}>{label}</label><input id={id} name={id} className="field" type={type} autoComplete={auto} required={id !== "phone"} /></div>
        ))}
        <div>
          <label className="label" htmlFor="about">About</label>
          <select id="about" name="about" className="field">{["A booking", "A price", "Tracking", "Something else"].map((o) => <option key={o}>{o}</option>)}</select>
        </div>
        <div className="sm:col-span-2"><label className="label" htmlFor="reference">Booking reference (optional)</label><input id="reference" name="reference" className="field" autoComplete="off" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="message">Message</label><textarea id="message" name="message" rows={5} required className="field" /></div>
      </div>
      <button disabled={state === "busy"} className={buttonClass("pine", "mt-6")}>{state === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}

export function OfficeMap() {
  const [place, setPlace] = useState<"sydney" | "dhaka">("sydney");
  const office = site.offices[place];
  return (
    <div className="flex min-h-80 flex-1 flex-col overflow-hidden rounded-2xl bg-mist">
      <div className="flex gap-2 p-3">
        {(["sydney", "dhaka"] as const).map((p) => (
          <button key={p} type="button" aria-pressed={p === place} onClick={() => setPlace(p)} className={buttonClass(p === place ? "pine" : "white", "min-h-11! flex-1 py-2!")}>{p === "sydney" ? "Sydney" : "Dhaka"}</button>
        ))}
      </div>
      <iframe key={place} title={`Map of the area around our ${office.name}`} src={office.map} loading="lazy" className="w-full flex-1 border-0" />
    </div>
  );
}

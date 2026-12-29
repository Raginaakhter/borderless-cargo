"use client";

import { routes, type Service } from "@/lib/pricing";

export type Route = { service: Service; from: string; to: string };

/** Direction switch plus from/to cities. Used by the calculator and the booking form. */
export function RouteFields({ value, onChange }: { value: Route; onChange: (r: Route) => void }) {
  const route = routes[value.service];
  return (
    <>
      <fieldset className="grid gap-2.5 sm:grid-cols-2">
        <legend className="sr-only">Direction</legend>
        {(Object.keys(routes) as Service[]).map((s) => (
          <label key={s} className="relative cursor-pointer rounded-2xl border-2 border-pine bg-white px-5 py-4 transition-colors has-checked:border-pine has-checked:bg-pine has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-leaf">
            <input type="radio" name="direction" className="sr-only" checked={value.service === s} onChange={() => onChange({ service: s, from: routes[s].from[0], to: routes[s].to[0] })} />
            <span className="block text-lg font-semibold leading-tight">{routes[s].title}</span>
            <span className="text-sm">{routes[s].note}</span>
          </label>
        ))}
      </fieldset>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
        {(["from", "to"] as const).map((end) => (
          <div key={end}>
            <label className="label" htmlFor={`route-${end}`}>{end === "from" ? "From" : "To"}</label>
            <select id={`route-${end}`} className="field" value={value[end]} onChange={(e) => onChange({ ...value, [end]: e.target.value })}>
              {route[end].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        ))}
      </div>
    </>
  );
}

export type Sizes = { weight: string; boxes: string; length: string; width: string; height: string };
const fields: [keyof Sizes, string, string, string][] = [
  ["weight", "Weight (kg)", "0.1", "0.1"],
  ["boxes", "Boxes", "1", "1"],
  ["length", "Length (cm)", "1", "any"],
  ["width", "Width (cm)", "1", "any"],
  ["height", "Height (cm)", "1", "any"],
];

export function SizeFields({ value, onChange }: { value: Sizes; onChange: (s: Sizes) => void }) {
  return (
    <div className="grid grid-cols-6 gap-3 lg:grid-cols-5">
      {fields.map(([key, label, min, step], i) => (
        <div key={key} className={`flex flex-col justify-end lg:col-span-1 ${i < 2 ? "col-span-3" : "col-span-2"}`}>
          <label className="label" htmlFor={`size-${key}`}>{label}</label>
          <input id={`size-${key}`} className="field px-3! sm:px-4!" type="number" inputMode="decimal" required min={min} step={step} value={value[key]} onChange={(e) => onChange({ ...value, [key]: e.target.value })} />
        </div>
      ))}
    </div>
  );
}

export const defaultSizes: Sizes = { weight: "10", boxes: "1", length: "45", width: "35", height: "30" };
export const sizeNumbers = (s: Sizes) => ({ weight: Number(s.weight), boxes: Number(s.boxes), length: Number(s.length), width: Number(s.width), height: Number(s.height) });

/** Reads the starting service, weight and city from the page link. */
export function readRoute(params: URLSearchParams | null): Route {
  const service: Service = params?.get("service") === "courier" ? "courier" : "cargo";
  const pick = (end: "from" | "to") => {
    const wanted = params?.get(end);
    return wanted && routes[service][end].includes(wanted) ? wanted : routes[service][end][0];
  };
  return { service, from: pick("from"), to: pick("to") };
}
export function readWeight(params: URLSearchParams | null) {
  const w = Number(params?.get("weight"));
  return w > 0 && Number.isFinite(w) ? String(w) : defaultSizes.weight;
}

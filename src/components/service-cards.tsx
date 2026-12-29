import { Check } from "lucide-react";
import { serviceSummaries } from "@/data/services";
import { ButtonLink } from "./button";
import { Reveal } from "./motion";
import { Photo } from "./photo";

export function ServiceCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {(["cargo", "courier"] as const).map((key, i) => {
        const s = serviceSummaries[key];
        const dark = key === "cargo";
        return (
          <Reveal key={key} delay={i * 0.12} className="h-full">
            <article className={`group flex h-full flex-col overflow-hidden rounded-2xl ${dark ? "on-dark bg-pine text-white" : "bg-mint"}`}>
              <div className="relative aspect-[16/8] overflow-hidden">
                <div className="absolute inset-0 transition duration-[1200ms] ease-glide group-hover:scale-105"><Photo photo={s.image} sizes="(min-width: 768px) 50vw, 100vw" /></div>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-9">
                <h3 className="text-4xl font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-lg font-medium">{s.direction}</p>
                <ul className="mb-8 mt-6 space-y-3">
                  {s.points.map((p) => <li key={p} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0" />{p}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3">
                  <ButtonLink href={`/book?service=${key}`}>Book {key}</ButtonLink>
                  <ButtonLink href={`/${key}`} variant={dark ? "glass" : "white"} aria-label={`Learn more about ${key}`}>Learn more</ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}

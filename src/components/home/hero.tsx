"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { images } from "@/data/images";
import { ButtonLink } from "../button";
import { Photo } from "../photo";

const slides = [
  { tab: "Air cargo", title: ["Air cargo, Australia", "to Bangladesh"], text: "Shared flights about every 7–10 days, so every kilo costs less.", photo: images.planeBelow },
  { tab: "Express courier", title: ["Express courier,", "Bangladesh to Australia"], text: "On demand, any day, with DHL, FedEx, UPS or Aramex.", photo: images.courierCarrying },
  { tab: "Live tracking", title: ["Follow every box,", "shore to shore"], text: "Six updates from our warehouse to the door. No account needed.", photo: images.sunsetHorizon },
];
const DURATION = 7000;

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(timer);
  }, [active, playing]);

  const slide = slides[active];

  return (
    <section className="on-dark relative isolate -mt-(--header) overflow-hidden bg-pine-deep text-white">
      {slides.map((s, i) => (
        <div
          key={s.tab}
          aria-hidden={i !== active}
          className={`absolute inset-x-0 top-0 -z-20 h-[58%] transition-[opacity,scale] duration-[1400ms] ease-glide md:h-full ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
        >
          <Photo photo={s.photo} sizes="100vw" preload={i === 0} />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-pine-deep to-transparent md:hidden" />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-deep/80 via-pine-deep/35 to-transparent max-md:hidden" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-pine-deep/80 to-transparent max-md:hidden" />

      <div className="shell flex min-h-[min(56rem,100svh)] flex-col justify-end pb-44 pt-36 sm:pb-40 lg:pb-36">
        <div key={active} className="rise flex min-h-[21rem] max-w-4xl flex-col justify-end sm:min-h-[19rem]">
          <h1 className="display text-wrap!">
            <span className="block">{slide.title[0]}</span> <span className="block">{slide.title[1]}</span>
          </h1>
          <p className="lead mt-5 max-w-md text-white/90">{slide.text}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/book">Book shipment</ButtonLink>
          <ButtonLink href="/track" variant="glass">Track shipment</ButtonLink>
          <ButtonLink href="/calculator" variant="glass">Calculate price</ButtonLink>
        </div>
        <div className="mt-12 flex items-start gap-4 lg:mt-16">
          <div className="grid flex-1 grid-cols-3 items-start gap-3 sm:gap-5">
            {slides.map((s, i) => (
              <button key={s.tab} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group pb-1 pt-3 text-left text-sm font-semibold sm:text-base">
                <span className="mb-3 block h-[3px] overflow-hidden rounded-full bg-white/35 transition group-hover:bg-white/60">
                  {i === active && (
                    <span
                      className="block h-full origin-left rounded-full bg-white"
                      style={playing ? { animation: `fill ${DURATION}ms linear` } : undefined}
                    />
                  )}
                </span>
                {s.tab}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slides" : "Play slides"} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-forest">
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}

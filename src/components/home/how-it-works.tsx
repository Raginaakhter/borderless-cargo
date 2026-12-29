"use client";

import { useInView, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Plane } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { images } from "@/data/images";
import { ButtonLink } from "../button";
import { Reveal } from "../motion";
import { Photo } from "../photo";

const steps = [
  { title: "Book online", text: "Pick a direction, enter the weight and see the price.", photo: images.bookingDesk },
  { title: "Hand it over", text: "Drop it off. Outside Sydney, post it with an AusPost label.", photo: images.tapingBox },
  { title: "We weigh and send it", text: "We scan and weigh each box, then load it for the next departure.", photo: images.cargoLoading },
  { title: "It arrives", text: "Collected or delivered. You get a message at every step.", photo: images.parcelHands },
];

const GROW = 2.1; // how much wider the active card is than the others
const GAP = 16;
const share = 1 / (GROW + steps.length - 1);
/** Centre of card `i` along the row while card `active` is the wide one. */
const centre = (i: number, active: number) => {
  const before = i * share + (active < i ? (GROW - 1) * share : 0);
  const half = ((i === active ? GROW : 1) * share) / 2;
  return `calc((100% - ${GAP * (steps.length - 1)}px) * ${before + half} + ${GAP * i}px)`;
};

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const row = useRef<HTMLOListElement>(null);
  const inView = useInView(row, { amount: 0.4 });

  // Flies the route once when the section appears, then leaves it to the visitor.
  useEffect(() => {
    if (!inView || touched || active === steps.length - 1) return;
    const timer = setTimeout(() => setActive(active + 1), 1500);
    return () => clearTimeout(timer);
  }, [inView, touched, active]);

  const { scrollYProgress } = useScroll({ target: row, offset: ["start 0.6", "end 0.6"] });
  const railTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const choose = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <section className="section bg-white pt-0!">
      <div className="shell">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="heading">How it works</h2>
            <p className="lead mt-4 max-w-md text-ink">Four steps from your hands to theirs.</p>
          </div>
          <ButtonLink href="/book">Book a shipment</ButtonLink>
        </Reveal>

        {/* Flight route, wide screens */}
        <div aria-hidden className="relative mt-14 hidden h-14 xl:block">
          <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-pine/35" />
          <span className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 bg-pine transition-[width] duration-900 ease-glide" style={{ width: centre(active, active) }} />
          {steps.map((s, i) => (
            <span key={s.title} style={{ left: centre(i, active) }} className={`absolute top-1/2 size-4 -translate-1/2 rounded-full border-[3px] transition-[left,background-color,border-color] duration-900 ease-glide ${i <= active ? "border-red bg-white" : "border-pine/40 bg-white"}`} />
          ))}
          <span style={{ left: centre(active, active) }} className="absolute top-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-red text-white shadow-card transition-[left] duration-900 ease-glide">
            <Plane className="size-6 rotate-45 fill-current" />
          </span>
        </div>

        <ol ref={row} className="relative mt-12 grid gap-5 pl-14 sm:grid-cols-2 sm:pl-0 xl:mt-6 xl:flex xl:gap-4">
          {/* Flight route, phones */}
          <li aria-hidden className="absolute inset-y-6 left-5 border-l-2 border-dashed border-pine/35 sm:hidden">
            <m.span style={{ top: railTop }} className="absolute -left-px grid size-10 -translate-1/2 place-items-center rounded-full bg-red text-white shadow-card">
              <Plane className="size-5 rotate-135 fill-current" />
            </m.span>
          </li>
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.title}
                onMouseEnter={() => choose(i)}
                onClick={() => choose(i)}
                style={{ "--grow": on ? GROW : 1 } as CSSProperties}
                className={`group min-w-0 overflow-hidden rounded-2xl border border-line bg-white transition-[flex-grow,border-color,box-shadow] duration-900 ease-glide xl:basis-0 xl:grow-(--grow) ${on ? "xl:border-pine xl:shadow-card" : ""}`}
              >
                <div className="relative">
                  <div className="relative h-52 overflow-hidden sm:h-60 xl:h-72">
                    <div className="absolute inset-0 transition duration-[1200ms] ease-glide group-hover:scale-105">
                      <Photo photo={s.photo} sizes="(min-width: 1280px) 40vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                  </div>
                  <span className={`absolute -bottom-6 left-5 grid size-12 place-items-center rounded-full border-4 border-white text-lg font-bold text-white transition-colors duration-500 ${on ? "bg-red" : "bg-red xl:bg-pine"}`}>{i + 1}</span>
                </div>
                <div className="p-5 pt-10 xl:w-54">
                  <h3 className="text-xl leading-tight font-semibold tracking-tight text-pine xl:min-h-12">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

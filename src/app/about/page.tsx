import { Box, Check, Plane } from "lucide-react";
import { Parallax, Reveal } from "@/components/motion";
import { Photo } from "@/components/photo";
import { ServiceCards } from "@/components/service-cards";
import { CtaBanner, MintCards } from "@/components/ui";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About us",
  description: "Borderless Cargo moves parcels between Australia and Bangladesh with clear prices, honest dates and a message at every step.",
  path: "/about",
});

const aims = [
  [Box, "Mission", "Make sending a parcel between Australia and Bangladesh as simple as sending one across town."],
  [Plane, "Vision", "Start with two countries. Add more when we can do them just as well."],
  [Check, "How we work", "Clear prices, honest dates and a message at every step."],
] as const;

const promises = ["You see the price before you book.", "We weigh your parcel and show you the number.", "If something goes wrong, we tell you first."];

export default function About() {
  return (
    <>
      <section className="shell pt-14 lg:pt-20">
        <h1 className="display"><span className="block">Two countries,</span> one family table</h1>
        <p className="lead mt-6 max-w-2xl text-ink">Borderless Cargo carries the things families and small shops send between Australia and Bangladesh: gifts, stock and papers.</p>
        <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[14/5]"><Photo photo={images.jumboGate} sizes="(min-width: 1344px) 1300px, 100vw" preload /></div>
      </section>

      <section className="section shell">
        <Reveal><h2 className="heading mb-10">What we are here to do</h2></Reveal>
        <MintCards columns={3} items={aims.map(([Icon, title, text]) => ({ title, text, mark: <span className="grid size-12 place-items-center rounded-xl bg-white"><Icon className="size-5" /></span> }))} />
      </section>

      <section className="shell pb-[clamp(4rem,8vw,7.5rem)]">
        <Reveal><h2 className="heading mb-10">Our two services</h2></Reveal>
        <ServiceCards />
      </section>

      <div className="shell"><Parallax className="h-[16rem] rounded-2xl sm:h-[24rem] lg:h-[30rem]"><Photo photo={images.warehouseDark} sizes="(min-width: 1344px) 1300px, 100vw" /></Parallax></div>

      <section className="section shell">
        <Reveal><h2 className="heading">What we promise you</h2></Reveal>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {promises.map((p, i) => <li key={p}><Reveal delay={i * 0.1} className="border-t-2 border-pine pt-5 text-xl font-medium leading-snug lg:text-2xl">{p}</Reveal></li>)}
        </ul>
      </section>
      <CtaBanner title="Come and say hello" photo={images.packingDesk} />
    </>
  );
}

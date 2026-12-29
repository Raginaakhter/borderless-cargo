import { Reveal } from "@/components/motion";
import { Photo } from "@/components/photo";
import { ServiceCards } from "@/components/service-cards";
import { CtaBanner, DataTable } from "@/components/ui";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cargo and courier services",
  description: "Compare shared air cargo from Australia to Bangladesh with express courier from Bangladesh to Australia: timing, price and tracking side by side.",
  path: "/services",
});

const rows = [
  ["Direction", "Australia to Bangladesh", "Bangladesh to Australia"],
  ["How often", "About every 7–10 days", "Any day"],
  ["Usual time", "10–16 working days from Sydney", "Set by the carrier, confirmed when you book"],
  ["Best for", "Heavier boxes, lower price", "Urgent parcels and documents"],
  ["Price", "Per kg, in AUD", "Per kg, in AUD"],
  ["Tracking", "Our six steps", "Our steps and the carrier’s number"],
];

export default function Services() {
  return (
    <>
      <section className="shell pt-14 lg:pt-20">
        <div className="space-y-6">
          <h1 className="display"><span className="block">Pick a direction.</span> We do the rest.</h1>
          <p className="lead max-w-xl text-ink">Cargo brings parcels to Bangladesh on a shared flight. Courier takes them to Australia by express.</p>
        </div>
        <div className="relative mb-4 mt-12 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[21/9]"><Photo photo={images.cargoLoading} sizes="(min-width: 1344px) 1300px, 100vw" preload /></div>
        <ServiceCards />
      </section>
      <section className="section shell">
        <Reveal><h2 className="heading">Side by side</h2></Reveal>
        <Reveal className="mt-10">
          <DataTable head={["", "Cargo", "Courier"]} rows={rows} />
        </Reveal>
      </section>
      <CtaBanner title="Know what you are sending?" photo={images.handover} />
    </>
  );
}

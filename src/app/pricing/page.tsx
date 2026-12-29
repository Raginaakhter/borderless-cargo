import { Box, Plus, Tag } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Photo } from "@/components/photo";
import { CtaBanner, DataTable, MintCards } from "@/components/ui";
import { images } from "@/data/images";
import { aud, rates, taka } from "@/lib/pricing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Prices per kilo",
  description: "Cargo from Australia to Bangladesh and courier from Bangladesh to Australia, priced per kilo in Australian dollars with taka alongside.",
  path: "/pricing",
});

const tables = [
  { title: "Cargo, Australia to Bangladesh", service: "cargo", rows: [["Up to 20 kg", rates.cargoUpTo20], ["Over 20 kg", rates.cargoOver20]] },
  { title: "Courier, Bangladesh to Australia", service: "courier", rows: [["Any weight", rates.courier]] },
] as const;

const notes = [
  [Box, "Real or volumetric", "Length × width × height in cm, divided by 5,000. We charge for whichever is larger."],
  [Plus, "Extra charges", `AusPost label: ${aud(rates.auspostLabel)}. Fragile handling: ${aud(rates.fragile)}. Both are sample fees.`],
  [Tag, "Exchange rate", `Today A$1 is ${taka(rates.takaPerDollar)}. You always pay in Australian dollars.`],
] as const;

export default function Pricing() {
  return (
    <>
      <section className="shell grid items-stretch gap-10 pt-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col justify-center py-10 lg:py-24">
          <h1 className="display">One rate per kilo</h1>
          <p className="lead mt-5 max-w-lg text-ink">Prices are in Australian dollars. These are sample rates. We confirm yours after weighing.</p>
        </div>
        <div className="relative min-h-[18rem] overflow-hidden rounded-2xl"><Photo photo={images.tapingBox} sizes="(min-width: 1024px) 42vw, 100vw" preload /></div>
      </section>
      <section className="shell mt-10 space-y-12">
        {tables.map((t) => (
          <Reveal key={t.title}>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">{t.title}</h2>
            <DataTable head={["Weight", "Price per kg", "About in taka"]} rows={t.rows.map(([label, price]) => [label, aud(price), taka(price * rates.takaPerDollar)])} />
            <Link href={`/calculator?service=${t.service}`} className="link mt-3 inline-block py-2">Calculate a price</Link>
          </Reveal>
        ))}
      </section>
      <section className="section shell">
        <Reveal><h2 className="heading mb-10">Good to know about price</h2></Reveal>
        <MintCards columns={3} items={notes.map(([Icon, title, text]) => ({ title, text, mark: <span className="grid size-12 place-items-center rounded-xl bg-white"><Icon className="size-5" /></span> }))} />
      </section>
      <CtaBanner title="Try it with your own box" photo={images.warehouseTeam} />
    </>
  );
}

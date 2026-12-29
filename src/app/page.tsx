import { Box, MapPin, Plane, Tag } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { QuickPanel } from "@/components/home/quick-panel";
import { TrackingCard } from "@/components/home/tracking-card";
import { Parallax, Reveal } from "@/components/motion";
import { Photo } from "@/components/photo";
import { CheckList, DataTable, FaqSection } from "@/components/ui";
import { faqs } from "@/data/faqs";
import { images } from "@/data/images";
import { sampleReviews } from "@/data/reviews";
import { serviceSummaries } from "@/data/services";
import { whatsappLink } from "@/data/site";
import { aud, cities, rates } from "@/lib/pricing";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Air cargo, Australia to Bangladesh",
  description: "Send parcels from Australia to Bangladesh on shared cargo flights, or by express courier from Bangladesh to Australia. See the price by weight and track every step.",
  path: "/",
});

const prices = [
  ["Cargo, up to 20 kg", "Australia to Bangladesh", aud(rates.cargoUpTo20)],
  ["Cargo, over 20 kg", "Australia to Bangladesh", aud(rates.cargoOver20)],
  ["Courier, any weight", "Bangladesh to Australia", aud(rates.courier)],
];

const places = [
  { name: "Australia", list: cities.australia, photo: images.sydney },
  { name: "Bangladesh", list: cities.bangladesh, photo: images.dhaka },
];

const facts = [
  [Plane, "7–10 days", "between cargo flights, roughly"],
  [MapPin, "6 updates", "from our warehouse to the door"],
  [Tag, "A$12.00", "per kilo for cargo, sample rate"],
  [Box, "4 carriers", "for express courier"],
] as const;

export default function Home() {
  return (
    <>
      <Hero />
      <QuickPanel />

      <section className="section">
        <div className="shell">
          <Reveal><h2 className="heading max-w-xl">Two services, one for each direction</h2></Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {(["cargo", "courier"] as const).map((key, i) => {
              const s = serviceSummaries[key];
              return (
                <Reveal key={key} delay={i * 0.12} className="group">
                  <article className="on-dark relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white sm:p-9 lg:min-h-[38rem]">
                    <div className="absolute inset-0 -z-20 transition duration-[1200ms] ease-glide group-hover:scale-105">
                      <Photo photo={s.image} sizes="(min-width: 1024px) 50vw, 100vw" />
                    </div>
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-pine-deep from-15% via-pine-deep/70 via-45% to-transparent" />
                    <h3 className="text-4xl font-semibold tracking-tight lg:text-5xl">{s.name}</h3>
                    <p className="mt-2 text-lg text-white/90">{s.direction}</p>
                    <dl className="mt-6 grid gap-4 border-t border-white/25 pt-5 sm:grid-cols-3">
                      {s.facts.map(([term, value]) => (
                        <div key={term} className="flex gap-3 sm:block">
                          <dt className="w-16 shrink-0 text-sm text-white/80 sm:w-auto">{term}</dt>
                          <dd className="font-semibold leading-snug sm:mt-1">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <ButtonLink href={`/book?service=${key}`}>Book {key}</ButtonLink>
                      <ButtonLink href={`/${key}`} variant="glass" aria-label={`Learn more about ${key}`}>Learn more</ButtonLink>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="section bg-mist">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative pb-20 pr-[18%]">
            <Reveal x={-30} y={0}><Parallax className="aspect-[4/5] rounded-2xl"><Photo photo={images.warehouseWorker} sizes="(min-width: 1024px) 40vw, 80vw" /></Parallax></Reveal>
            <Reveal delay={0.2} className="absolute bottom-0 right-0 aspect-[5/4] w-[58%] overflow-hidden rounded-2xl border-[8px] border-mist">
              <Photo photo={images.phoneScan} sizes="(min-width: 1024px) 28vw, 55vw" />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <h2 className="heading max-w-md">Your parcel is never out of sight</h2>
            <p className="lead mt-5 max-w-lg text-ink">Family gifts, shop stock or papers. We handle each one the same way, and you can check on it at any time.</p>
            <CheckList className="mt-7" items={["We weigh and scan every box when it reaches us", "You see the final price before it leaves", "A message at each step by WhatsApp, SMS or email", "Your invoice and label stay in your account"]} />
            <ButtonLink href="/about" variant="pine" className="mt-9">About us</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="on-dark section relative isolate overflow-hidden bg-pine-deep text-white">
        <Parallax className="absolute! inset-0 -z-20"><Photo photo={images.wingSunset} sizes="100vw" decorative /></Parallax>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-deep/95 via-pine-deep/70 to-pine-deep/25" />
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="heading max-w-md">Know where your parcel is</h2>
            <p className="lead mt-5 max-w-md text-white/90">Six updates from our warehouse to the door. Enter your reference to see them. You do not need an account.</p>
            <p className="lead mt-4 max-w-md text-white/90">We also message you on WhatsApp, SMS or email. You choose.</p>
            <ButtonLink href="/track" className="mt-8">Track a parcel</ButtonLink>
          </Reveal>
          <Reveal delay={0.15}><TrackingCard /></Reveal>
        </div>
      </section>

      <section className="on-dark grid bg-pine text-white lg:grid-cols-2">
        <Parallax className="min-h-[20rem] sm:min-h-[26rem] lg:min-h-[32rem]"><Photo photo={images.labelledParcels} sizes="(min-width: 1024px) 50vw, 100vw" /></Parallax>
        <Reveal className="flex flex-col items-start justify-center px-[clamp(1.15rem,4vw,5rem)] py-16">
          <h2 className="heading">Living outside Sydney?</h2>
          <p className="lead mt-5 max-w-lg text-white/90">Choose an AusPost label when you book. Print it from your account, stick it on the box and hand it to any Australia Post counter. We take it from there.</p>
          <ButtonLink href="/book?service=cargo&from=Melbourne&label=1" className="mt-8">Book with an AusPost label</ButtonLink>
        </Reveal>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="heading">Simple prices, by weight</h2>
              <p className="lead mt-4 max-w-xl text-ink">You pay for the real or volumetric weight, whichever is larger. These are sample rates.</p>
            </div>
            <Link href="/pricing" className="link py-2">All prices</Link>
          </Reveal>
          <Reveal className="mt-10"><DataTable head={["Service", "Direction", "Price per kg"]} rows={prices} lastRight /></Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="shell">
          <Reveal><h2 className="heading mb-10">Where we deliver</h2></Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {places.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.12} className="group h-full">
                <div className="h-full overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative aspect-[2/1] overflow-hidden">
                    <div className="absolute inset-0 transition duration-[1200ms] ease-glide group-hover:scale-105"><Photo photo={p.photo} sizes="(min-width: 768px) 50vw, 100vw" /></div>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">{p.list.map((c) => <li key={c} className="rounded-md bg-pale px-4 py-2.5 text-sm font-medium">{c}</li>)}</ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pt-[clamp(3.5rem,6vw,5.5rem)]" aria-label="In short">
          <dl className="on-dark grid gap-x-6 gap-y-8 rounded-2xl bg-pine p-7 text-white sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
            {facts.map(([Icon, value, text], i) => (
              <Reveal key={value} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-pine" aria-hidden><Icon className="size-5" /></span>
                  <div className="flex flex-col-reverse justify-end">
                    <dt className="mt-0.5 text-white/90">{text}</dt>
                    <dd className="text-2xl font-semibold tracking-tight">{value}</dd>
                  </div>
                </div>
              </Reveal>
            ))}
          </dl>
      </section>

      <section className="shell pt-[clamp(4rem,8vw,7.5rem)]">
        <Reveal className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="heading">What customers say</h2>
          <p className="text-ink">Sample reviews, to be replaced</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sampleReviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1} className="h-full">
              <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-pale p-7 transition-colors duration-500 hover:bg-mint">
                <blockquote className="text-lg leading-relaxed text-pretty">“{r.text}”</blockquote>
                <figcaption className="text-sm text-ink">{r.name}, {r.city}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <FaqSection title="Common questions" intro="The things people ask us most before they book." photo={images.doorstep} faqs={[faqs.price, faqs.account, faqs.currency, faqs.auspost]} />

      <section className="on-dark relative isolate overflow-hidden bg-pine-deep text-white">
        <Parallax className="absolute! inset-0 -z-20"><Photo photo={images.parcelStack} sizes="100vw" decorative /></Parallax>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-deep/95 via-pine-deep/60 to-transparent" />
        <div className="shell flex min-h-[32rem] flex-col items-start justify-center py-24 lg:min-h-[40rem]">
          <Reveal>
            <h2 className="display max-w-2xl"><span className="block">Door to door,</span> shore to shore</h2>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/book">Book a shipment</ButtonLink>
              <ButtonLink href={whatsappLink()} variant="glass">Chat on WhatsApp</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

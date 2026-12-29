import { Check, X } from "lucide-react";
import { sendRules, servicePages, serviceSummaries } from "@/data/services";
import { site } from "@/data/site";
import type { Service } from "@/lib/pricing";
import { ButtonLink } from "./button";
import { Parallax, Reveal } from "./motion";
import { Photo } from "./photo";
import { StatusExplorer } from "./status-explorer";
import { CtaBanner, FaqSection, JsonLd, MintCards } from "./ui";

export function ServicePage({ service }: { service: Service }) {
  const page = servicePages[service];
  const summary = serviceSummaries[service];
  const [from, to] = summary.direction.split(" to ");
  return (
    <>
      <JsonLd data={{ "@type": "Service", name: `${summary.name}, ${summary.direction}`, serviceType: summary.facts[0][1], description: page.lead, url: `${site.url}/${service}`, areaServed: [from, to], provider: { "@type": "Organization", name: site.name, url: site.url } }} />

      <section className="on-dark relative isolate -mt-(--header) overflow-hidden bg-pine-deep text-white">
        <div className="absolute inset-0 -z-20"><Photo photo={page.hero} sizes="100vw" preload /></div>
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-deep/90 via-pine-deep/55 to-transparent" />
        <div className="shell flex min-h-[38rem] flex-col justify-end pb-14 pt-36 lg:min-h-[46rem] lg:pb-20">
          <div className="rise">
            <h1 className="display"><span className="block">{page.title[0]}</span> {page.title[1]}</h1>
            <p className="lead mt-5 max-w-md text-white/90">{page.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/book?service=${service}`}>Book {service}</ButtonLink>
              <ButtonLink href={`/calculator?service=${service}`} variant="white">Calculate price</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <dl className="shell grid gap-x-8 sm:grid-cols-3">
        {page.stats.map(([value, text], i) => (
          <Reveal key={value} delay={i * 0.08} className="border-line py-7 max-sm:border-b sm:py-12">
            <div className="flex flex-col-reverse"><dt className="mt-1 text-ink">{text}</dt><dd className="text-4xl font-semibold tracking-tight lg:text-5xl">{value}</dd></div>
          </Reveal>
        ))}
      </dl>

      <div className="shell"><Parallax className="h-[16rem] rounded-2xl sm:h-[24rem] lg:h-[30rem]"><Photo photo={page.band} sizes="(min-width: 1344px) 1300px, 100vw" /></Parallax></div>

      <section className="section shell">
        <Reveal><h2 className="heading mb-10">{page.stepsTitle}</h2></Reveal>
        <MintCards columns={4} items={page.steps.map(([title, text], i) => ({ title, text, mark: <span className="grid size-11 place-items-center rounded-xl bg-pine text-lg font-bold text-white">{i + 1}</span> }))} />
      </section>

      <section className="shell pb-[clamp(4rem,8vw,7.5rem)]">
        <Reveal><h2 className="heading">What you can send</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <Reveal className="rounded-2xl bg-pale p-7 sm:p-9">
            <h3 className="text-2xl font-semibold tracking-tight">Accepted</h3>
            <ul className="mt-5 space-y-3">{sendRules.accepted.map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-leaf" strokeWidth={2.5} />{t}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-2xl border-2 border-pine bg-white p-7 sm:p-9">
            <h3 className="text-2xl font-semibold tracking-tight">Not accepted</h3>
            <ul className="mt-5 space-y-3">{sendRules.restricted.map((t) => <li key={t} className="flex gap-3"><X className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />{t}</li>)}</ul>
          </Reveal>
          <Reveal delay={0.16} className="rounded-2xl bg-pale p-7 sm:p-9">
            <h3 className="text-2xl font-semibold tracking-tight">Size and weight</h3>
            <dl className="mt-5 space-y-3">{sendRules.limits.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
          </Reveal>
        </div>
      </section>

      <section className="pb-4">
        <div className="shell">
          <Reveal><h2 className="heading mb-10">What each status means</h2></Reveal>
          <StatusExplorer service={service} />
        </div>
      </section>

      <FaqSection title={`About ${service}`} intro={page.faqIntro} photo={page.faqPhoto} faqs={page.faqs} />
      <CtaBanner title={`Send it by ${service}`} photo={page.cta} />
    </>
  );
}

import { Check, MessageCircle, Plus } from "lucide-react";
import type { ReactNode } from "react";
import type { Faq } from "@/data/faqs";
import type { Photo as PhotoData } from "@/data/images";
import { whatsappLink } from "@/data/site";
import { ButtonLink } from "./button";
import { Parallax, Reveal } from "./motion";
import { Photo } from "./photo";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

export function FaqItem({ faq, open = false }: { faq: Faq; open?: boolean }) {
  return (
    <details className="faq group border-b border-line" open={open}>
      <summary className="flex items-center justify-between gap-6 py-5 text-lg font-semibold transition-colors hover:text-leaf">
        {faq.q}
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-pale transition duration-300 group-open:rotate-45 group-open:bg-pine group-open:text-white"><Plus className="size-5" /></span>
      </summary>
      <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ink">{faq.a}</p>
    </details>
  );
}

/** Question card. Turns logo green while open. */
function FaqCard({ faq, open }: { faq: Faq; open: boolean }) {
  return (
    <details className="faq group rounded-2xl border border-line bg-white transition-colors duration-300 open:border-pine open:bg-pine open:text-white hover:border-pine" open={open}>
      <summary className="flex items-center gap-4 p-5 text-lg leading-snug font-semibold sm:p-6 sm:text-xl">
        <span className="flex-1">{faq.q}</span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-pine text-white transition duration-300 group-open:rotate-45 group-open:bg-red"><Plus className="size-5" /></span>
      </summary>
      <p className="px-5 pb-6 leading-relaxed text-white sm:px-6 sm:pr-20 sm:text-lg">{faq.a}</p>
    </details>
  );
}

export function FaqSection({ title, intro, faqs, photo }: { title: string; intro: string; faqs: Faq[]; photo: PhotoData }) {
  return (
    <section className="section">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal className="h-full">
          <div className="on-dark relative isolate flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white sm:p-8 lg:min-h-[31rem]">
            <Parallax className="absolute! inset-0 -z-20"><Photo photo={photo} sizes="(min-width: 1024px) 42vw, 100vw" /></Parallax>
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-pine from-20% via-pine/75 via-55% to-transparent lg:from-5% lg:via-pine/60 lg:via-45%" />
            <p className="text-2xl font-semibold tracking-tight">Still not sure?</p>
            <p className="mt-2 max-w-sm leading-relaxed text-balance">Ask us on WhatsApp. It is the fastest way to reach us.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink()}><MessageCircle className="size-4" /> Chat on WhatsApp</ButtonLink>
              <ButtonLink href="/help" variant="white">See all questions</ButtonLink>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col justify-center">
          <Reveal>
            <h2 className="heading">{title}</h2>
            <p className="lead mt-4 max-w-xl text-ink">{intro}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-3">
            {faqs.map((f, i) => <FaqCard key={f.q} faq={f} open={i === 0} />)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items, className = "", tick = "bg-pine text-white" }: { items: readonly string[]; className?: string; tick?: string }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${tick}`}><Check className="size-3.5" strokeWidth={3} /></span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Rounded photo banner that closes most inner pages. */
export function CtaBanner({ title, photo }: { title: string; photo: PhotoData }) {
  return (
    <section className="shell pb-20 lg:pb-28">
      <Reveal>
        <div className="on-dark relative isolate overflow-hidden rounded-2xl bg-pine-deep text-white">
          <Parallax className="absolute! inset-0 -z-10"><Photo photo={photo} sizes="100vw" decorative /></Parallax>
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-pine-deep/95 via-pine-deep/65 to-pine-deep/10" />
          <div className="flex min-h-[22rem] flex-col items-start justify-end gap-7 p-6 sm:p-12 lg:min-h-[27rem] lg:p-16">
            <h2 className="heading max-w-lg">{title}</h2>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/book">Book shipment</ButtonLink>
              <ButtonLink href={whatsappLink()} variant="white">Chat on WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

type Cell = ReactNode;

/** Bordered table. On phones each row stacks, with its column names beside the values. */
export function DataTable({ head, rows, lastRight = false }: { head: string[]; rows: Cell[][]; lastRight?: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <table className="block w-full text-left md:table md:table-fixed">
        <thead className="hidden bg-pine text-sm text-white md:table-header-group">
          <tr>{head.map((h, i) => (h ? <th key={h} scope="col" className={`px-5 py-4 font-medium ${lastRight && i === head.length - 1 ? "text-right" : ""}`}>{h}</th> : <td key="blank" />))}</tr>
        </thead>
        <tbody className="block md:table-row-group">
          {rows.map((row, r) => (
            <tr key={r} className="block border-t border-line px-5 py-4 transition-colors first:border-t-0 hover:bg-mist md:table-row md:p-0 md:first:border-t">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="block text-lg font-semibold md:table-cell md:px-5 md:py-5 md:text-base">{cell}</th>
                ) : (
                  <td key={i} className={`mt-1.5 flex justify-between gap-4 text-right md:mt-0 md:table-cell md:px-5 md:py-5 ${lastRight && i === row.length - 1 ? "font-semibold text-pine md:text-right md:text-xl" : "md:text-left"}`}>
                    <span className="text-left font-normal text-ink md:hidden">{head[i]}</span>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Row of numbered or icon cards on a mint background. */
export function MintCards({ items, columns }: { items: { mark: ReactNode; title: string; text: string }[]; columns: 3 | 4 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "md:grid-cols-3"}`}>
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={i * 0.08} className="h-full">
            <div className="h-full rounded-2xl bg-pale p-6 transition duration-500 ease-glide hover:-translate-y-1 hover:bg-mint sm:p-7">
              {item.mark}
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink">{item.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

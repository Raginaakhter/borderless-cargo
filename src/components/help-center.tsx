"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { faqs, topics } from "@/data/faqs";
import { buttonClass } from "./button";
import { FaqItem } from "./ui";

const all = Object.values(faqs);
const slug = (t: string) => t.toLowerCase().replace(/\s+/g, "-");

export function HelpCenter() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((f) => words.every((w) => `${f.topic} ${f.q} ${f.a}`.toLowerCase().includes(w)));
  const shown = topics.filter((t) => found.some((f) => f.topic === t));

  return (
    <>
      <form role="search" className="relative mt-7 flex max-w-2xl gap-2.5" onSubmit={(e) => { e.preventDefault(); document.getElementById("answers")?.scrollIntoView(); }}>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink" />
        <input type="search" aria-label="Search help" placeholder="Search help" className="field min-h-14! pl-12! text-lg" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className={buttonClass("pine", "px-7!")}>Search</button>
      </form>
      <p className="sr-only" aria-live="polite">{query && `${found.length} answers`}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2.6fr] lg:gap-16">
        <nav aria-label="Topics" className="-mx-[clamp(1.15rem,4vw,3rem)] overflow-x-auto px-[clamp(1.15rem,4vw,3rem)] lg:mx-0 lg:overflow-visible lg:px-0">
          <ul className="flex w-max gap-2 lg:sticky lg:top-28 lg:w-auto lg:flex-col lg:gap-1">
            {topics.map((t) => (
              <li key={t}>
                <a href={`#${slug(t)}`} onClick={() => setQuery("")} className="block rounded-xl bg-pale px-4 py-3 font-medium transition-colors hover:bg-mint lg:bg-transparent lg:hover:bg-pale">{t}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div id="answers" className="min-h-80 space-y-12">
          {shown.map((t, i) => (
            <section key={t} id={slug(t)}>
              <h2 className="border-b border-line pb-3 text-3xl font-semibold tracking-tight">{t}</h2>
              {found.filter((f) => f.topic === t).map((f, j) => <FaqItem key={`${f.q}${words.length > 0}`} faq={f} open={words.length > 0 || (i === 0 && j === 0)} />)}
            </section>
          ))}
          {!shown.length && <p className="lead">Nothing matches “{query}”. Try a shorter word, or message us below.</p>}
        </div>
      </div>
    </>
  );
}

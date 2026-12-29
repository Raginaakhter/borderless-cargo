import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { policies } from "@/data/policies";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(policies).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) return {};
  return pageMeta({ title: policy.title, description: `${policy.title} for shipping with Borderless Cargo between Australia and Bangladesh.`, path: `/policies/${slug}` });
}

export default async function Policy({ params }: Props) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();
  return (
    <div className="shell grid gap-10 pb-28 pt-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16 lg:pt-20">
      <nav aria-label="Policies">
        <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
          {Object.entries(policies).map(([key, p]) => (
            <li key={key}><Link href={`/policies/${key}`} aria-current={key === slug ? "page" : undefined} className={`block rounded-xl px-4 py-3 font-medium transition-colors ${key === slug ? "bg-pine text-white" : "bg-pale hover:bg-mint lg:bg-transparent lg:hover:bg-pale"}`}>{p.title}</Link></li>
          ))}
        </ul>
      </nav>
      <article className="max-w-2xl">
        <h1 className="display">{policy.title}</h1>
        <p className="mt-5 text-ink">Draft wording, not final</p>
        {policy.sections.map(([title, text]) => (
          <section key={title} className="mt-10">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="lead mt-2 text-ink">{text}</p>
          </section>
        ))}
      </article>
    </div>
  );
}

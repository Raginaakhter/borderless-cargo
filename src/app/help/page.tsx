import { HelpCenter } from "@/components/help-center";
import { CtaBanner, JsonLd } from "@/components/ui";
import { faqs } from "@/data/faqs";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Help and common questions",
  description: "Answers about booking, prices, cargo flights, courier carriers, tracking, AusPost labels and restricted items.",
  path: "/help",
});

export default function Help() {
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: Object.values(faqs).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="shell pb-24 pt-14 lg:pt-20">
        <h1 className="display">How can we help?</h1>
        <p className="lead mt-4 text-ink">Search, or pick a topic.</p>
        <HelpCenter />
      </div>
      <CtaBanner title="Still stuck? Ask us" photo={images.doorstep} />
    </>
  );
}

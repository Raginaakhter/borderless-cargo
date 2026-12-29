import { ContactForm, OfficeMap } from "@/components/contact";
import { ButtonLink } from "@/components/button";
import { Photo } from "@/components/photo";
import { images } from "@/data/images";
import { site, whatsappLink } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact us",
  description: "Message Borderless Cargo on WhatsApp, send us a note, or find our Sydney warehouse and Dhaka office.",
  path: "/contact",
});

export default function Contact() {
  const { sydney, dhaka } = site.offices;
  return (
    <div className="shell pb-24 pt-14 lg:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="display">Talk to a person</h1>
          <p className="lead mt-4 text-ink">WhatsApp is the fastest way to reach us.</p>
        </div>
        <ButtonLink href={whatsappLink()}>Chat on WhatsApp</ButtonLink>
      </div>
      <div className="relative mb-4 mt-10 h-56 overflow-hidden rounded-2xl sm:h-80"><Photo photo={images.warehouseDark} sizes="(min-width: 1344px) 1300px, 100vw" preload /></div>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl bg-pale p-5 sm:p-9"><ContactForm /></div>
        <div className="flex flex-col gap-4">
          {[sydney, dhaka].map((o, i) => (
            <section key={o.name} className={`rounded-2xl p-7 ${i ? "bg-mint" : "on-dark bg-pine text-white"}`}>
              <h2 className="text-2xl font-semibold tracking-tight">{o.name}</h2>
              <address className="mt-3 leading-relaxed not-italic">
                {o.address.join(", ")}<br />
                <a className="hover:underline" href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a><br />
                {o.hours}
              </address>
            </section>
          ))}
          <OfficeMap />
          <p className="flex flex-wrap gap-x-6">
            <a className="link py-2" href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="link py-2" href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="link py-2" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>
        </div>
      </div>
    </div>
  );
}

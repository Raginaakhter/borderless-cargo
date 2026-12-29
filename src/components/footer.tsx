import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { footerNav, site, whatsappLink } from "@/data/site";
import { Logo } from "./logo";

const contacts = [
  { Icon: Phone, label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { Icon: Mail, label: site.email, href: `mailto:${site.email}` },
  { Icon: MessageCircle, label: "Chat on WhatsApp", href: whatsappLink() },
];

const socials = [
  ["Facebook", site.social.facebook],
  ["Instagram", site.social.instagram],
];

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Footer() {
  return (
    <footer className="on-dark bg-pine text-white">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.15fr_1.6fr] lg:gap-20 lg:py-20">
        <div>
          <Logo badge />
          <p className="mt-6 text-xl font-medium tracking-tight">{site.tagline}</p>
          <ul className="mt-6 space-y-2">
            {contacts.map(({ Icon, label, href }) => (
              <li key={label}>
                <a href={href} {...external(href)} className="group inline-flex max-w-full items-center gap-3 py-1">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/12 transition-colors duration-300 group-hover:bg-red"><Icon className="size-4" /></span>
                  <span className="min-w-0 break-words underline-offset-4 group-hover:underline">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-lg font-semibold">{group.title}</h2>
                <ul className="mt-2.5">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-block py-1.5 text-white/85 transition duration-300 ease-glide hover:translate-x-1 hover:text-white">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.values(site.offices).map((o) => (
              <address key={o.name} className="flex gap-3.5 rounded-2xl bg-white/10 p-5 not-italic">
                <MapPin className="mt-0.5 size-5 shrink-0" />
                <span>
                  <strong className="block font-semibold">{o.name}</strong>
                  {o.address.map((line) => <span key={line} className="block text-white/85">{line}</span>)}
                </span>
              </address>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-sm">
          <p className="text-white/85">© 2026 {site.name}</p>
          <div className="flex items-center gap-6">
            {socials.map(([label, href]) => <a key={label} href={href} {...external(href)} className="py-2 underline-offset-4 hover:underline">{label}</a>)}
            <a href="#top" aria-label="Back to top" className="grid size-11 place-items-center rounded-full bg-white text-pine transition duration-300 hover:-translate-y-0.5 hover:bg-red hover:text-white"><ArrowUp className="size-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Business details. Everything marked SAMPLE is a stand-in:
 * replace it with real details before the site goes live.
 */
export const site = {
  name: "Borderless Cargo",
  tagline: "Door to door, shore to shore",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://borderlesscargo.example", // SAMPLE
  phone: "+61 2 5550 0142", // SAMPLE
  email: "hello@borderlesscargo.example", // SAMPLE
  whatsapp: "61491570156", // SAMPLE, digits only with country code
  social: {
    facebook: "https://www.facebook.com/", // SAMPLE
    instagram: "https://www.instagram.com/", // SAMPLE
  },
  offices: {
    sydney: {
      name: "Sydney warehouse",
      address: ["Unit 4, 12 Sample Street", "Mascot NSW 2020"], // SAMPLE
      phone: "+61 2 5550 0142", // SAMPLE
      hours: "Mon to Sat, 9 am to 6 pm", // SAMPLE
      map: "https://www.openstreetmap.org/export/embed.html?bbox=151.17%2C-33.95%2C151.22%2C-33.91&layer=mapnik",
    },
    dhaka: {
      name: "Dhaka office",
      address: ["House 00, Sample Road", "Uttara, Dhaka 1230"], // SAMPLE
      phone: "+880 2 0000 0000", // SAMPLE
      hours: "Sat to Thu, 10 am to 7 pm", // SAMPLE
      map: "https://www.openstreetmap.org/export/embed.html?bbox=90.37%2C23.85%2C90.42%2C23.89&layer=mapnik",
    },
  },
};

export const whatsappLink = (text = "Hello Borderless Cargo, I have a question.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/cargo", label: "Cargo" },
  { href: "/courier", label: "Courier" },
  { href: "/pricing", label: "Pricing" },
  { href: "/calculator", label: "Calculator" },
  { href: "/track", label: "Track" },
  { href: "/help", label: "Help" },
  { href: "/login", label: "Log in" },
];

export const footerNav = [
  { title: "Services", links: [["Cargo", "/cargo"], ["Courier", "/courier"], ["Pricing", "/pricing"], ["Calculator", "/calculator"]] },
  { title: "Help", links: [["Track a parcel", "/track"], ["Questions", "/help"], ["Contact", "/contact"], ["Log in", "/login"]] },
  { title: "Company", links: [["About us", "/about"], ["Terms and policies", "/policies/shipping-terms"]] },
] as const;

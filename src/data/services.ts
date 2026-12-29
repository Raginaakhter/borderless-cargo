import { images } from "./images";
import { faqs } from "./faqs";
import type { Service } from "@/lib/pricing";

export const serviceSummaries = {
  cargo: {
    name: "Cargo",
    direction: "Australia to Bangladesh",
    image: images.jumboGate,
    facts: [["Type", "Consolidated air cargo"], ["Flight", "About every 7–10 days"], ["Delivery", "10–16 working days, Sydney"]],
    points: ["Shared cargo flight, about every 7–10 days", "Usually 10–16 working days from Sydney", "AusPost label if you live outside Sydney"],
  },
  courier: {
    name: "Courier",
    direction: "Bangladesh to Australia",
    image: images.courierTrolley,
    facts: [["Type", "Express, on demand"], ["Leaves", "Any day"], ["Carriers", "DHL, FedEx, UPS, Aramex"]],
    points: ["Express and on demand, any day", "Moves with DHL, FedEx, UPS or Aramex", "Carrier tracking inside your account"],
  },
} as const;

/** SAMPLE lists: confirm with your carriers and customs broker. */
export const sendRules = {
  accepted: ["Clothes, shoes and fabric", "Toys, books and papers", "Sealed cosmetics and gifts"],
  restricted: ["Loose lithium batteries", "Aerosols and flammable liquids", "Cash, weapons and fresh food"],
  limits: [["Smallest parcel", "1 kg"], ["Largest box", "30 kg"], ["Largest side", "120 cm"]],
};

export const servicePages = {
  cargo: {
    title: ["Cargo to", "Bangladesh"],
    lead: "Your parcel shares a flight with others from Australia, so you pay less per kilo.",
    hero: images.jumboGate,
    band: images.warehouseDark,
    cta: images.cargoLoading,
    stats: [["7–10 days", "between flights, roughly"], ["10–16", "working days from Sydney, usually"], ["A$12.00", "per kg, sample rate"]],
    stepsTitle: "Live outside Sydney?",
    steps: [
      ["Book and pick “AusPost label”", "Choose it if you are outside Sydney."],
      ["Print and stick", "The label appears in your account."],
      ["Post it", "Hand it to any Australia Post counter."],
      ["We receive it", "We scan, weigh and add it to the next flight."],
    ],
    faqIntro: "When flights leave, how long delivery takes and what goes in the box.",
    faqPhoto: images.warehouseAbove,
    faqs: [faqs.flights, faqs.time, faqs.auspost, faqs.price, faqs.restricted],
  },
  courier: {
    title: ["Courier to", "Australia"],
    lead: "Express delivery from Bangladesh to any address in Australia, on the day you need it.",
    hero: images.courierTrolley,
    band: images.warehouseTeam,
    cta: images.courierCarrying,
    stats: [["Any day", "no waiting for a shared flight"], ["4", "carriers: DHL, FedEx, UPS, Aramex"], ["A$28.00", "per kg, sample rate"]],
    stepsTitle: "From Dhaka to their door",
    steps: [
      ["Book it", "Enter the address in Australia."],
      ["Drop it off", "Bring it to our Dhaka office."],
      ["We hand it to a carrier", "DHL, FedEx, UPS or Aramex."],
      ["Follow it", "Use our tracking or the carrier’s link."],
    ],
    faqIntro: "Who carries your parcel, how you follow it and what goes in the box.",
    faqPhoto: images.handover,
    faqs: [faqs.carrier, faqs.number, faqs.price, faqs.restricted],
  },
} satisfies Record<Service, unknown>;

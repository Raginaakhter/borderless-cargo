export type Faq = { topic: string; q: string; a: string };

export const faqs = {
  account: { topic: "Booking", q: "Do I need an account to book?", a: "You can start as a guest. We create your account when you confirm, so you can track the parcel." },
  change: { topic: "Booking", q: "Can I change or cancel a booking?", a: "Yes, until we receive the parcel. After that, contact us." },
  price: { topic: "Pricing and payment", q: "How is the price worked out?", a: "By weight. We compare the real weight with the volumetric weight and charge for the larger one." },
  currency: { topic: "Pricing and payment", q: "Which currency do I pay in?", a: "Australian dollars. We show taka next to it so you can compare." },
  flights: { topic: "Cargo", q: "How often do flights leave?", a: "About every 7–10 days, when the shared cargo is ready." },
  time: { topic: "Cargo", q: "How long does delivery take?", a: "Usually 10–16 working days from Sydney. Flights and customs can change this." },
  carrier: { topic: "Courier", q: "Which carrier will bring my parcel?", a: "DHL, FedEx, UPS or Aramex. You see the carrier and its tracking number in your account." },
  number: { topic: "Tracking", q: "Where do I find my tracking number?", a: "In your booking email, in WhatsApp and in your account." },
  auspost: { topic: "AusPost labels", q: "Who can get an AusPost label?", a: "Anyone in Australia outside Sydney who books cargo to Bangladesh." },
  restricted: { topic: "Restricted items", q: "What can I not send?", a: "Loose lithium batteries, aerosols and flammable liquids, cash, weapons, and fresh food. Ask us first if you are not sure." },
} satisfies Record<string, Faq>;

export const topics = ["Booking", "Pricing and payment", "Cargo", "Courier", "Tracking", "AusPost labels", "Restricted items"];

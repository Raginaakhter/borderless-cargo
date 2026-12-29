import { sendRules } from "./services";

/** SAMPLE policies. Have the final wording checked by a lawyer before launch. */
export const policies: Record<string, { title: string; sections: [string, string][] }> = {
  "privacy-policy": {
    title: "Privacy policy",
    sections: [
      ["What we collect", "Your name, contact details, the receiver’s details and what is in the parcel. We need these to move it and clear customs."],
      ["Who sees it", "Our staff, the airline or carrier moving your parcel, and customs in both countries."],
      ["Your choices", "Ask us at any time to see, correct or delete your details."],
    ],
  },
  "terms-and-conditions": {
    title: "Terms and conditions",
    sections: [
      ["Using this site", "Prices on this site are sample rates. We confirm your price after weighing."],
      ["Your booking", "Tell us truthfully what is in each box. Customs can open any parcel."],
      ["Payment", "You pay in Australian dollars. Taka amounts are a guide only."],
    ],
  },
  "shipping-terms": {
    title: "Shipping terms",
    sections: [
      ["Weight and price", "We charge for the larger of real and volumetric weight. If our scale differs from your booking, we update the price and tell you."],
      ["Delivery times", "Times are estimates. Flights, customs and weather can change them."],
      ["What you may send", `You may send: ${sendRules.accepted.join("; ").toLowerCase()}. You may not send: ${sendRules.restricted.join("; ").toLowerCase()}.`],
      ["Loss and damage", "Our liability terms will be published here before launch."],
      ["Cancelling", "You can cancel until we receive the parcel. After that, contact us."],
    ],
  },
  "refunds-and-cancellations": {
    title: "Refunds and cancellations",
    sections: [
      ["Before we receive the parcel", "You can change or cancel your booking."],
      ["After we receive it", "Contact us. What we can do depends on whether the parcel has left on its flight."],
    ],
  },
  cookies: {
    title: "Cookies",
    sections: [
      ["Needed cookies", "These keep you logged in and remember your cookie choice."],
      ["Optional cookies", "These show us which pages help. They are used only if you accept them."],
    ],
  },
};

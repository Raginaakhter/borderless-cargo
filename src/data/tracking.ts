import type { Service } from "@/lib/pricing";

export type Shipment = {
  ref: string;
  service: Service;
  from: string;
  to: string;
  boxes: number;
  weight: string;
  carrier: string;
  expected: string;
  updated: string;
  /** Index of the current step, 0 to 5. -1 means booked, not yet received. */
  current: number;
  times: string[];
};

export const statusNames = (service: Service) => [
  "Received at warehouse",
  "Flight dispatched",
  "In transit",
  service === "cargo" ? "Arrived in Bangladesh" : "Arrived in Australia",
  "Ready for delivery",
  "Delivered",
];

export const statusMeanings = [
  "Your box is with us. We have scanned and weighed it, and the final price is in your account.",
  "Your box has left our warehouse and is booked on its flight.",
  "Your box is in the air or changing planes.",
  "The flight has landed and your box is going through customs.",
  "Customs is done. We will message the receiver to arrange a time.",
  "The receiver has the box. Your invoice stays in your account.",
];

/** Sample shipments, used until a real tracking API is connected in src/lib/api.ts */
export const sampleShipments: Shipment[] = [
  {
    ref: "BLC-20487", service: "cargo", from: "Sydney", to: "Dhaka", boxes: 2, weight: "18.4 kg", carrier: "Our cargo flight",
    expected: "22 Jan", updated: "16 Jan, 06:10", current: 2,
    times: ["12 Jan, 10:20", "15 Jan, 21:45", "16 Jan, 06:10", "Expected 17 Jan", "Expected 20 Jan", "Expected 22 Jan"],
  },
  {
    ref: "BLC-20391", service: "courier", from: "Dhaka", to: "Melbourne", boxes: 1, weight: "3.2 kg", carrier: "DHL",
    expected: "9 Jan", updated: "9 Jan, 14:32", current: 5,
    times: ["4 Jan, 11:05", "5 Jan, 02:15", "5 Jan, 09:40", "7 Jan, 07:55", "8 Jan, 16:20", "9 Jan, 14:32"],
  },
];

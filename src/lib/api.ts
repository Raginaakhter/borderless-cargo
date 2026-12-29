/**
 * The only place the site "talks to a server". Today these return sample data
 * from the browser. To connect a backend, replace each body with a fetch call.
 */
import { sampleShipments, type Shipment } from "@/data/tracking";

const STORE = "blc-bookings";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function savedBookings(): Shipment[] {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "[]");
  } catch {
    return [];
  }
}

export async function findShipment(ref: string): Promise<Shipment | null> {
  await wait(350);
  const wanted = ref.trim().toUpperCase();
  return [...sampleShipments, ...savedBookings()].find((s) => s.ref === wanted) ?? null;
}

export async function createBooking(booking: Omit<Shipment, "ref" | "current" | "times" | "updated" | "expected">) {
  await wait(500);
  const ref = `BLC-${Math.floor(30000 + Math.random() * 60000)}`;
  const shipment: Shipment = { ...booking, ref, current: -1, times: Array(6).fill("Not yet"), updated: "just now", expected: "" };
  try {
    localStorage.setItem(STORE, JSON.stringify([...savedBookings(), shipment].slice(-10)));
  } catch {
    // Storage is blocked: the booking still completes, it just can't be tracked later.
  }
  return ref;
}

export async function sendMessage() {
  await wait(500);
}

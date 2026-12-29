import { Suspense } from "react";
import { Booking, BookingFromLink } from "@/components/booking";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a shipment",
  description: "Book air cargo to Bangladesh or express courier to Australia in four short steps. See the price as you go. No account needed.",
  path: "/book",
});

export default function Book() {
  return (
    <div className="shell pb-24 pt-12 lg:pt-16">
      <h1 className="display">Book a shipment</h1>
      <Suspense fallback={<Booking />}><BookingFromLink /></Suspense>
    </div>
  );
}

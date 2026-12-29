import { Suspense } from "react";
import { Tracker, TrackerFromLink } from "@/components/tracker";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Track a parcel",
  description: "Enter your tracking number or booking reference to see all six steps of your shipment. No login needed.",
  path: "/track",
});

export default function Track() {
  return (
    <div className="shell pb-24 pt-14 lg:pt-20">
      <h1 className="display">Where’s my box?</h1>
      <Suspense fallback={<Tracker />}><TrackerFromLink /></Suspense>
    </div>
  );
}

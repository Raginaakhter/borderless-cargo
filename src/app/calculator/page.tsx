import { Suspense } from "react";
import { Calculator, CalculatorFromLink } from "@/components/calculator";
import { Photo } from "@/components/photo";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shipping price calculator",
  description: "Enter weight and box size to see the price between Australia and Bangladesh in Australian dollars, with taka alongside.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <div className="shell pb-24 pt-6">
      <div className="mb-4 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-4">
        <div className="py-8 lg:py-24">
          <h1 className="display"><span className="block">Weigh it.</span> See the price.</h1>
          <p className="lead mt-5 text-ink">You pay by weight, in Australian dollars.</p>
        </div>
        <div className="relative hidden overflow-hidden rounded-2xl lg:block"><Photo photo={images.tapingBox} sizes="(min-width: 1024px) 38vw, 1px" /></div>
      </div>
      <Suspense fallback={<Calculator />}><CalculatorFromLink /></Suspense>
    </div>
  );
}

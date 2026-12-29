"use client";

import { buttonClass } from "@/components/button";
import { StatusPage } from "@/components/status-page";
import { images } from "@/data/images";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <StatusPage code="500" title="Something broke on our side" text="We are on it. Try again in a minute." tone="mint" photo={images.tapedBox}>
      <button type="button" onClick={reset} className={buttonClass("pine")}>Try again</button>
    </StatusPage>
  );
}

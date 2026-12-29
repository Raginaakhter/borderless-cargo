import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { StatusPage } from "@/components/status-page";
import { images } from "@/data/images";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusPage code="404" title="This page took a wrong turn" text="The link is old or mistyped." tone="pale" photo={images.planeBelow}>
      <ButtonLink href="/" variant="pine">Go home</ButtonLink>
    </StatusPage>
  );
}

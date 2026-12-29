import { ButtonLink } from "@/components/button";
import { StatusPage } from "@/components/status-page";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "No access", description: "Log in with an account that has access.", path: "/403", index: false });

export default function Forbidden() {
  return (
    <StatusPage code="403" title="You can’t open this one" text="Log in with an account that has access." tone="pine" photo={images.warehouseAisle}>
      <ButtonLink href="/login">Log in</ButtonLink>
    </StatusPage>
  );
}

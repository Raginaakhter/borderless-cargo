import { ButtonLink } from "@/components/button";
import { StatusPage } from "@/components/status-page";
import { images } from "@/data/images";
import { whatsappLink } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Back soon", description: "We are making repairs. Tracking still works on WhatsApp.", path: "/maintenance", index: false });

export default function Maintenance() {
  return (
    <StatusPage code="Back soon" title="We are making repairs" text="Tracking still works on WhatsApp." tone="mint" photo={images.palletWorker}>
      <ButtonLink href={whatsappLink()} variant="pine">Chat with us</ButtonLink>
    </StatusPage>
  );
}

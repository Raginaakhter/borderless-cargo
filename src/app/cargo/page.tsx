import { ServicePage } from "@/components/service-page";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Air cargo from Australia to Bangladesh",
  description: "Shared cargo flights to Bangladesh about every 7–10 days, usually 10–16 working days from Sydney. AusPost labels for senders outside Sydney.",
  path: "/cargo",
});

export default function Cargo() {
  return <ServicePage service="cargo" />;
}

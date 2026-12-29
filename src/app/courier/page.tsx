import { ServicePage } from "@/components/service-page";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Express courier from Bangladesh to Australia",
  description: "Send urgent parcels and documents from Bangladesh to any address in Australia, any day, with DHL, FedEx, UPS or Aramex.",
  path: "/courier",
});

export default function Courier() {
  return <ServicePage service="courier" />;
}

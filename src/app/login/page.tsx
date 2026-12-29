import { Login } from "@/components/login";
import { Photo } from "@/components/photo";
import { images } from "@/data/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Log in", description: "Log in or register to see your bookings, invoices and labels.", path: "/login", index: false });

export default function LoginPage() {
  return (
    <div className="shell grid items-center gap-10 pb-20 pt-6 lg:grid-cols-2 lg:gap-20">
      <div className="relative h-52 overflow-hidden rounded-2xl sm:h-72 lg:h-[min(46rem,78vh)]"><Photo photo={images.warehouseDark} sizes="(min-width: 1024px) 50vw, 100vw" preload /></div>
      <Login />
    </div>
  );
}

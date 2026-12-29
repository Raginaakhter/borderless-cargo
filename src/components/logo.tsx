import Link from "next/link";

/** `badge` puts the logo on a white pill, so its colours stay true on dark backgrounds. */
export function Logo({ badge = false }: { badge?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Borderless Cargo, home"
      className={`inline-block font-logo text-[1.6rem] leading-none tracking-[-0.01em] whitespace-nowrap text-pine min-[380px]:text-[1.85rem] sm:text-[2.2rem] ${badge ? "rounded-full bg-white px-6 pt-3.5 pb-4 shadow-card transition-transform duration-500 ease-glide hover:-translate-y-0.5 sm:px-7" : ""}`}
    >
      Borderless <span className="-ml-[0.12em] text-red">Cargo</span>
    </Link>
  );
}

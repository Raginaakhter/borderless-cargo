import Link from "next/link";
import type { ComponentProps } from "react";

const styles = {
  red: "bg-red text-white hover:bg-red-deep",
  pine: "bg-pine text-white hover:bg-pine-soft",
  white: "bg-white text-forest hover:bg-pale",
  glass: "border border-white/50 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-forest",
  outline: "border border-forest/60 text-forest hover:bg-pine hover:text-white",
  pale: "bg-pale text-forest hover:bg-mint",
};
// hhhhhhhhhhhh
export type ButtonStyle = keyof typeof styles;

export const buttonClass = (variant: ButtonStyle = "red", extra = "") =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-[0.95rem] font-semibold leading-tight transition duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ${styles[variant]} ${extra}`;

type Props = ComponentProps<"a"> & { href: string; variant?: ButtonStyle };

export function ButtonLink({ href, variant, className, ...rest }: Props) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("http")) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest} />;
  return <Link href={href} className={cls} {...rest} />;
}

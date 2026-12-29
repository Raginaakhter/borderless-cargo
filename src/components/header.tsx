"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowUpRight, Menu, Plane, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, whatsappLink } from "@/data/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";

const mainLinks = nav.filter((n) => n.href !== "/login");

/** Desktop links with a green highlight that glides to whichever link is hovered or focused. */
function DesktopNav({ path }: { path: string }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const lit = hovered ?? mainLinks.find((l) => l.href === path)?.href;

  useLayoutEffect(() => {
    const place = () => {
      const item = list.current?.querySelector<HTMLElement>("[data-lit=true]");
      if (!pill.current) return;
      pill.current.style.opacity = item ? "1" : "0";
      if (!item) return;
      pill.current.style.width = `${item.offsetWidth}px`;
      pill.current.style.transform = `translateX(${item.offsetLeft}px)`;
    };
    place();
    const observer = new ResizeObserver(place); // fonts loading or resizing move the links
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [lit]);

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul ref={list} onMouseLeave={() => setHovered(null)} className="relative flex rounded-full bg-pale p-1">
        <span ref={pill} aria-hidden className="absolute inset-y-1 left-0 rounded-full bg-pine opacity-0 transition-all duration-400 ease-glide" />
        {mainLinks.map(({ href, label }) => (
          <li key={href} data-lit={lit === href} className="relative">
            <Link
              href={href}
              aria-current={path === href ? "page" : undefined}
              onMouseEnter={() => setHovered(href)}
              onFocus={() => setHovered(href)}
              onBlur={() => setHovered(null)}
              className={`block rounded-full px-3.5 py-2.5 text-[0.92rem] leading-none font-medium transition-colors duration-300 ${lit === href ? "text-white" : ""}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openOn === path; // navigating closes the menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    const wide = window.matchMedia("(min-width: 1280px)");
    const onWide = () => setOpenOn(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="pointer-events-none sticky top-0 z-50 h-(--header) px-3 pt-3 sm:px-5">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[84rem] items-center justify-between gap-3 rounded-full border pr-2 pl-5 backdrop-blur-xl transition-all duration-500 ease-glide sm:pl-7 ${
          scrolled || open ? "h-15 border-line bg-white/95 shadow-card" : "h-17 border-white/60 bg-white/90 shadow-[0_10px_40px_-18px_rgb(10_43_34/0.35)]"
        }`}
      >
        <Logo />
        <DesktopNav path={path} />
        <div className="flex items-center gap-1.5">
          <Link href="/login" aria-current={path === "/login" ? "page" : undefined} className="hidden items-center gap-2 rounded-full px-3 py-2.5 text-[0.92rem] font-medium transition-colors hover:bg-pale aria-[current]:bg-pale xl:flex">
            <User className="size-4" /> Log in
          </Link>
          <ButtonLink href="/book" className="group rounded-full! py-2! pr-2! max-sm:hidden">
            Book shipment
            <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-white text-red">
              <Plane className="size-4 fill-current transition-transform duration-500 ease-glide group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-115" />
            </span>
          </ButtonLink>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : path)}
            className="grid size-11 place-items-center rounded-full bg-pine text-white transition hover:bg-pine-soft active:scale-95 xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark pointer-events-auto absolute inset-x-0 top-0 -z-10 h-dvh overflow-y-auto overscroll-contain bg-pine pt-(--header) text-white xl:hidden"
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-8 py-5">
              <ul>
                {nav.map(({ href, label }, i) => (
                  <m.li key={href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.035, duration: 0.4 }} className="border-b border-white/15">
                    <Link
                      href={href}
                      onClick={() => setOpenOn(null)}
                      aria-current={path === href ? "page" : undefined}
                      className="flex items-center justify-between py-3 text-2xl font-semibold tracking-tight"
                    >
                      {label}
                      <span className={`grid size-9 place-items-center rounded-full ${path === href ? "bg-red" : "bg-white/12"}`}><ArrowUpRight className="size-4" /></span>
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="grid gap-3 sm:grid-cols-2">
                <ButtonLink href="/book" onClick={() => setOpenOn(null)}>Book shipment</ButtonLink>
                <ButtonLink href={whatsappLink()} variant="glass">Chat on WhatsApp</ButtonLink>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

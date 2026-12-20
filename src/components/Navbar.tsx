"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";
import { buttonClass } from "./ui/Button";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
      <circle cx="12" cy="5.5" r="4.5" />
      <circle cx="12" cy="18.5" r="4.5" />
      <circle cx="5.5" cy="12" r="4.5" />
      <circle cx="18.5" cy="12" r="4.5" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // highlight the link of the section in the middle of the screen
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      className={`absolute top-10 left-1/2 z-50 flex animate-nav-in w-[min(1290px,calc(100%-48px))] -translate-x-1/2 items-center justify-between bg-white pr-1.5 pl-6 shadow-nav ${
        open ? "flex-wrap rounded-[28px] py-1.5 pb-5" : "h-[60px] rounded-full"
      }`}
    >
      <Link href="#home" className="flex h-12 items-center gap-2 font-display text-xl font-semibold tracking-[-0.01em]">
        <LogoMark className="size-[22px]" />
        Studify
      </Link>

      <ul
        className={`${
          open ? "order-3 flex w-full flex-col gap-3.5 pt-3.5 pb-1" : "hidden"
        } lg:absolute lg:left-1/2 lg:flex lg:w-auto lg:-translate-x-1/2 lg:flex-row lg:gap-[38px] lg:p-0`}
      >
        {navLinks.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-[15px] transition-colors hover:text-ink ${
                active === l.href ? "font-semibold text-ink" : "text-muted-2"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className={`${open ? "order-4 flex w-full pt-3" : "hidden"} items-center gap-[22px] lg:flex lg:w-auto lg:p-0`}>
        <Link href="#" className="text-[15px] text-muted hover:text-ink">
          Login
        </Link>
        <Link href="#" className={buttonClass("dark", "md", "h-12! px-[26px]!")}>
          Get started
        </Link>
      </div>

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-ink lg:hidden"
      >
        <span className={`h-0.5 w-[18px] rounded bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
        <span className={`h-0.5 w-[18px] rounded bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
      </button>
    </nav>
  );
}

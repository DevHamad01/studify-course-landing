"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "up" | "down" | "left" | "right" | "scale" | "rise";

const hidden: Record<Variant, string> = {
  up: "translate-y-10 opacity-0",
  down: "-translate-y-10 opacity-0",
  left: "-translate-x-14 opacity-0",
  right: "translate-x-14 opacity-0",
  scale: "scale-[0.92] opacity-0",
  rise: "translate-y-[45%] opacity-0",
};

type Props = {
  className?: string;
  /** stagger delay in ms */
  delay?: number;
  variant?: Variant;
  /** animation length in ms */
  duration?: number;
  /** how much of the element must be visible before it animates (0–1) */
  threshold?: number;
  children: React.ReactNode;
};

/** Animates its children in the first time they scroll into view. */
export default function Reveal({
  className = "",
  delay = 0,
  variant = "up",
  duration = 900,
  threshold = 0.15,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={`transition-[opacity,translate,scale] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,translate] ${
        shown ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hidden[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

import Link from "next/link";
import { navLinks } from "@/data/content";
import Img from "./ui/Img";
import Reveal from "./ui/Reveal";

const socials = [
  {
    label: "X",
    d: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z",
  },
  {
    label: "Instagram",
    d: "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8c-.1-1.5-.4-2.8-1.5-3.9S17.9 2.6 16.4 2.5c-1.6-.1-6.2-.1-7.8 0C7.1 2.6 5.8 2.9 4.7 4S3.2 6.5 3.1 8c-.1 1.6-.1 6.2 0 7.8.1 1.5.4 2.8 1.5 3.9s2.4 1.5 3.9 1.5c1.6.1 6.2.1 7.8 0 1.5-.1 2.8-.4 3.9-1.5s1.5-2.4 1.5-3.9c.1-1.6.1-6.2.2-7.8zm-2.1 9.5a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.2.4-5.6.4s-4.3.1-5.6-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.2-.4-5.6s-.1-4.3.4-5.6A3.2 3.2 0 0 1 6.8 4.6c1.3-.5 4.2-.4 5.6-.4s4.3-.1 5.6.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.2.4 5.6s.1 4.3-.4 5.6z",
  },
  {
    label: "LinkedIn",
    d: "M6.9 21H3.2V9h3.7v12zM5 7.4A2.1 2.1 0 1 1 5 3.2a2.1 2.1 0 0 1 0 4.2zM21 21h-3.7v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21H9.4V9h3.5v1.6h.1c.5-.9 1.7-2 3.5-2 3.8 0 4.5 2.5 4.5 5.7V21z",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      {/* one full-bleed scene: wordmark, nav and legal row all sit on top of the image */}
      <div className="relative flex min-h-[max(700px,64vw)] flex-col justify-end">
        <Img
          src="/images/footer-scene.jpg"
          alt="Three students studying together under a tree"
          fill
          sizes="100vw"
          fallback="hide"
          className="object-cover object-[center_28%]"
        />
        {/* melt the clouds above into the scene */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[14%] bg-linear-to-b from-white via-white/50 to-transparent" />

        <div className="relative z-10 pb-8 [text-shadow:0_1px_8px_rgb(20_50_10/0.35)]">
          {/* giant wordmark, fully visible; rises in when the footer appears */}
          <Reveal variant="rise" duration={1400} threshold={0.2} className="pointer-events-none text-center">
            <span
              aria-hidden="true"
              className="inline-block font-display text-[14vw] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap [text-shadow:0_6px_0_rgb(40_80_20/0.18),0_18px_40px_rgb(30_70_10/0.3)]"
            >
              Studify
            </span>
          </Reveal>

          <div className="wrap mt-[2vw]">
            <ul className="mx-auto flex max-w-[980px] flex-wrap justify-center gap-x-8 gap-y-3 rounded-[28px] border border-white/40 bg-white/15 px-[34px] py-4 backdrop-blur-md lg:justify-between lg:rounded-full">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm font-medium opacity-95 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid items-center justify-items-center gap-3.5 text-center text-[11px] font-medium tracking-[0.08em] lg:grid-cols-[1fr_auto_1fr] lg:justify-items-stretch lg:text-left">
              <span>&copy; 2026 STUDIFY. ALL RIGHTS RESERVED</span>
              <span className="flex gap-[22px]">
                <Link href="#" className="hover:underline">PRIVACY</Link>
                <Link href="#" className="hover:underline">TERMS</Link>
              </span>
              <span className="flex gap-4 lg:justify-self-end">
                {socials.map((s) => (
                  <Link key={s.label} href="#" aria-label={s.label} className="transition-transform hover:-translate-y-0.5">
                    <svg viewBox="0 0 24 24" className="size-4 fill-white drop-shadow-[0_1px_4px_rgb(20_50_10/0.4)]">
                      <path d={s.d} />
                    </svg>
                  </Link>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

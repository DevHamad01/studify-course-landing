import { testimonials } from "@/data/content";
import SectionHead from "./ui/SectionHead";
import Img from "./ui/Img";
import Reveal from "./ui/Reveal";

/* Full-width open envelope. The back (flap + inside) sits behind the cards,
   the front pocket sits in front of them so the cards look tucked in. */
const envBox = "pointer-events-none absolute bottom-0 left-1/2 h-[460px] w-screen -translate-x-1/2 max-lg:hidden";

function EnvelopeBack() {
  return (
    <svg viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true" className={`${envBox} z-0`}>
      <defs>
        <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6fafd" />
          <stop offset="1" stopColor="#e2eef8" />
        </linearGradient>
      </defs>
      <polygon points="0,170 720,0 1440,170" fill="url(#env-flap)" stroke="#d6e6f3" strokeWidth="1.5" />
      <rect x="0" y="170" width="1440" height="290" fill="#e6f0f9" />
    </svg>
  );
}

function EnvelopeFront() {
  return (
    <svg viewBox="0 0 1440 460" preserveAspectRatio="none" aria-hidden="true" className={`${envBox} z-20`}>
      <defs>
        <linearGradient id="env-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f6fb" />
        </linearGradient>
        <filter id="env-shadow" x="-5%" y="-30%" width="110%" height="160%">
          <feDropShadow dx="0" dy="-8" stdDeviation="10" floodColor="#4a7aa5" floodOpacity="0.10" />
        </filter>
      </defs>
      <g filter="url(#env-shadow)">
        <polygon points="0,170 700,350 0,460" fill="url(#env-side)" />
        <polygon points="1440,170 740,350 1440,460" fill="url(#env-side)" />
        <polygon points="0,460 720,292 1440,460" fill="#ffffff" />
      </g>
      <polyline points="0,170 700,350" stroke="#e3edf6" strokeWidth="1.5" fill="none" />
      <polyline points="1440,170 740,350" stroke="#e3edf6" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="relative bg-linear-to-b from-sky via-[#cbe8fa] to-sky-2 pt-[90px]">
      <Img src="/images/sky-clouds.jpg" fill sizes="100vw" fallback="hide" className="object-cover object-top" />

      <div className="wrap relative">
        <SectionHead
          eyebrow="Testimonial"
          leadClassName="text-[#4b5763]"
          title={
            <>
              <span className="hl hl-white">&ldquo;Studify helped me build real skills,</span>
              <br />
              not just theory.&rdquo;
            </>
          }
          lead={
            <>
              The lessons are clear, practical, and easy to follow. I was able to apply what I
              <br className="max-sm:hidden" /> learned immediately in real projects.
            </>
          }
        />

        <div className="relative mt-[60px] pb-24 lg:h-[660px] lg:pb-0">
          <svg
            viewBox="0 0 160 120"
            aria-hidden="true"
            className="absolute -top-2.5 right-[60px] z-20 w-[150px] fill-none stroke-white [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:3] max-lg:hidden"
          >
            <path d="M8 110 C 10 60, 40 30, 70 40 C 100 50, 90 90, 65 80 C 40 70, 60 20, 110 18 C 130 17, 142 22, 150 30" />
            <path d="M138 14 L152 31 L132 38" />
          </svg>

          <EnvelopeBack />
          <EnvelopeFront />

          <div className="relative z-10 flex flex-col items-center gap-[30px] pt-[30px] lg:flex-row lg:items-start lg:justify-center lg:gap-[28px]">
            {testimonials.map((t, i) => (
              <Reveal key={t.avatar} delay={i * 150} duration={1000} className="w-full max-w-[360px] lg:w-auto lg:max-w-none">
              <article
                className={`relative w-full max-w-[360px] rounded-lg bg-white px-6 pt-10 pb-7 shadow-paper transition-[rotate,translate] duration-[350ms] hover:z-30 hover:-translate-y-2 hover:rotate-0 lg:w-[330px] lg:hover:-translate-y-2 lg:max-w-none xl:w-[380px] xl:px-9 xl:pt-12 xl:pb-9 ${t.tilt}`}
              >
                <Img
                  src="/images/star-3d.png"
                  width={112}
                  height={112}
                  className="absolute -top-7 -left-7 z-10 size-[68px] -rotate-12 object-contain drop-shadow-[0_6px_10px_rgb(180_130_20/0.25)]"
                  phClassName="text-transparent! rounded-full! p-0!"
                />
                <h4 className="text-[22px] leading-[1.3] font-semibold tracking-[-0.02em]">
                  {t.quote.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h4>
                <p className="mt-[18px] max-w-[260px] text-xs leading-relaxed text-muted">{t.body}</p>
                <div className="mt-[34px] flex items-center gap-3">
                  <Img
                    src={`/images/${t.avatar}`}
                    width={92}
                    height={92}
                    className="size-[46px] rounded-full object-cover"
                    phClassName="p-0! text-transparent! rounded-full!"
                  />
                  <div>
                    <strong className="block text-lg font-medium tracking-[-0.01em]">{t.name}</strong>
                    <span className="text-xs text-muted">{t.role}</span>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

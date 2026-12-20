import { partners } from "@/data/content";
import Img from "./ui/Img";
import Button from "./ui/Button";
import AvatarStack from "./ui/AvatarStack";
import Reveal from "./ui/Reveal";
import CountUp from "./ui/CountUp";

// transparent, tightly-cropped PNGs sized to the text
const inlineIcon = "mx-[0.1em] inline-block size-[1.02em] -translate-y-[0.08em] align-middle object-contain";

const stats = [
  { num: 2, suffix: "x", label: "Faster Skills", body: ["Learn concepts quicker with structured", "lessons and guided practice."] },
  { num: 30, suffix: "%", label: "Course Completion", body: ["Stay motivated with progress tracking", "and milestone-based learning."] },
];

export default function Partners() {
  return (
    <section id="about" className="bg-white pt-[70px] pb-[130px]">
      <Reveal>
      <p className="text-center text-sm font-medium text-muted">Partners with Industry</p>

      {/* logo marquee (list rendered twice for a seamless loop) */}
      <div className="mask-fade-x relative mt-1 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-[110px] py-[18px] hover:[animation-play-state:paused]">
          {[...partners, ...partners].map((p, i) => (
            <span key={i} aria-hidden={i >= partners.length} className={`whitespace-nowrap text-[#1d1f22] ${p.className}`}>
              {p.name}
            </span>
          ))}
        </div>
      </div>
      </Reveal>

      <div className="wrap">
        <Reveal duration={1100}>
          <h2 className="relative mx-auto mt-[90px] max-w-[980px] pl-[30px] text-[28px] leading-[1.5] font-semibold tracking-[-0.035em] md:text-[40px] lg:max-w-[820px] lg:pl-11 lg:text-[54px] xl:max-w-[980px] xl:text-[66px]">
            <span className="absolute top-[-0.1em] left-0 font-serif text-[1em] text-[#c9cdd3]">&ldquo;</span>
            Platform that{" "}
            <AvatarStack
              size="lg"
              avatars={["avatar-4.jpg", "avatar-5.jpg", "avatar-6.jpg"]}
              className="mx-1.5 -translate-y-1.5 align-middle"
            />{" "}
            helps
            <br />
            curious{" "}
            <Img src="/images/sparkle-3d.png" width={124} height={124} className={inlineIcon} phClassName="inline-flex! p-0! text-transparent! text-[length:inherit]! rounded-full!" />{" "}
            minds learn
            <br />
            faster build skills and
            <br />
            succeed{" "}
            <Img src="/images/hand-3d.png" width={124} height={124} className={inlineIcon} phClassName="inline-flex! p-0! text-transparent! text-[length:inherit]! rounded-full!" />{" "}
            anywhere
          </h2>
        </Reveal>

        <Reveal className="mt-[110px] grid items-center gap-[60px] md:grid-cols-2 lg:grid-cols-[1fr_240px_300px]">
          {/* stats */}
          <div className="flex flex-col gap-14 md:col-span-2 lg:col-span-1">
            {stats.map((s) => (
              <div key={s.num} className="grid items-center gap-3 sm:grid-cols-[230px_1fr] sm:gap-8 xl:grid-cols-[270px_1fr]">
                <div className="flex items-end gap-3">
                  <strong className="text-[56px] leading-none font-medium tracking-[-0.035em] xl:text-[68px]">
                    <CountUp to={s.num} suffix={s.suffix} />
                  </strong>
                  <span className="pb-2 text-[13px] whitespace-nowrap text-muted">{s.label}</span>
                </div>
                <p className="text-base leading-relaxed text-muted xl:text-[17px]">
                  {s.body[0]}
                  <br className="max-sm:hidden" /> {s.body[1]}
                </p>
              </div>
            ))}
          </div>

          {/* boy card; the paper plane flies back toward the text */}
          <div className="relative mx-auto w-full max-w-[240px]">
            <Img
              src="/images/paper-plane.png"
              width={168}
              height={128}
              className="absolute -top-[118px] -right-[58px] z-10 w-[86px] -scale-x-100 animate-plane"
              phClassName="h-[60px]"
            />
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="absolute -top-[72px] -right-[70px] size-[100px] fill-none stroke-[#3a3d42] [stroke-dasharray:4_5] [stroke-linecap:round] [stroke-width:1.6]"
            >
              <path d="M62 6 C 96 14, 100 42, 76 46 C 54 50, 56 24, 73 28 C 92 33, 72 62, 30 70" />
            </svg>
            <div className="relative h-[440px] overflow-hidden rounded-[22px] bg-linear-to-b from-[#e6f3fd] to-[#b5dcf7]">
              <Img
                src="/images/boy-suit.jpg"
                alt="Student in a suit with sunglasses"
                fill
                sizes="240px"
                className="object-cover object-top"
                phClassName="rounded-none!"
              />
            </div>
          </div>

          {/* side copy */}
          <div className="flex max-w-[300px] flex-col items-start gap-5">
            <p className="text-[15px] leading-relaxed text-muted">
              Work on practical exercises and projects designed to reinforce skills and boost confidence.
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              Learn at your own pace with guided lessons, mentor feedback and real-world projects.
            </p>
            <Button size="md" className="mt-2">
              Join Now
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

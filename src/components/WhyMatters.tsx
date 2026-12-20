import { whyCards } from "@/data/content";
import SectionHead from "./ui/SectionHead";
import Img from "./ui/Img";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import Parallax from "./ui/Parallax";

const tile =
  "absolute h-[200px] w-[170px] overflow-hidden rounded-[14px] shadow-tile transition-transform duration-[350ms]";

export default function WhyMatters() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#fff_0%,#fff_45%,#eaf5fd_75%,var(--color-sky)_100%)] pt-10">
      <div className="wrap">
        <SectionHead
          eyebrow="Why does it matter?"
          title={
            <>
              <span className="hl">Education Built for Real</span>
              <br />
              Growth
            </>
          }
          lead={
            <>
              Studify helps learners build real world skills through expert-led courses, flexible
              <br className="max-sm:hidden" /> learning, and clear progress tracking.
            </>
          }
        />

        <div className="relative z-10 mt-[70px] grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {whyCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 110} variant="scale">
              <article className="group relative h-[450px] overflow-hidden rounded-[18px] bg-white px-6 pt-[26px] shadow-soft transition-transform duration-300 hover:-translate-y-1.5">
                <p className="text-xs text-muted">{c.caption}</p>
                <h3 className="mt-2 text-[26px] font-medium tracking-[-0.02em]">{c.title}</h3>
                <div className="absolute inset-x-0 top-[120px] bottom-0">
                  <div className={`${tile} bottom-[34px] left-[34px] -rotate-9 group-hover:-translate-x-1.5 group-hover:-rotate-13`}>
                    <Img src={`/images/${c.tiles[0]}`} fill sizes="170px" className="object-cover" />
                  </div>
                  <div className={`${tile} top-1.5 right-[26px] z-10 rotate-7 group-hover:translate-x-1.5 group-hover:rotate-10`}>
                    <Img src={`/images/${c.tiles[1]}`} fill sizes="170px" className="object-cover" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* full-width meadow banner */}
      <div className="relative -mt-[140px] h-[min(max(620px,46vw),100svh)] overflow-hidden bg-[linear-gradient(180deg,rgb(191_226_248/0)_0%,var(--color-sky)_22%,#d5ecfb_55%,#9ccd5a_56%,#6fae3c_100%)]">
        <Parallax speed={0.1} className="absolute inset-x-0 -top-[12%] bottom-0">
          <Img
            src="/images/banner-learning.jpg"
            alt="Student pointing across a green meadow"
            fill
            sizes="100vw"
            fallback="hide"
            className="object-cover object-[78%_100%] md:object-bottom"
          />
        </Parallax>
        {/* blend the banner's sky into the section above */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[38%] bg-linear-to-b from-sky via-sky/60 to-transparent" />
        <Button href="#courses" size="sm" className="absolute top-[45%] left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-2">
          Start Learning
        </Button>
      </div>
    </section>
  );
}

import { courses, type Course } from "@/data/content";
import SectionHead from "./ui/SectionHead";
import Img from "./ui/Img";
import Button, { buttonClass } from "./ui/Button";
import Reveal from "./ui/Reveal";

const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="size-3.5">
    <path fill="#F5B82E" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#6b6f76" strokeWidth="2" className="size-3.5">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" strokeLinecap="round" />
  </svg>
);
const MedalIcon = () => (
  <svg viewBox="0 0 24 24" className="size-3.5">
    <path fill="#E65A4B" d="M7 2h4l2 5-3 2zM17 2h-4l-2 5 3 2z" />
    <circle cx="12" cy="15" r="6" fill="#F5B82E" />
    <circle cx="12" cy="15" r="3.4" fill="#FFD66B" />
  </svg>
);

function CourseCard({ c }: { c: Course }) {
  return (
    <article className="group h-full rounded-[18px] bg-white p-2.5 pb-[18px] shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-[14px]" style={{ background: c.bg }}>
        <div className="absolute top-3.5 left-3.5 z-10 flex gap-1.5">
          {["Popular", "Online"].map((t) => (
            <span key={t} className="rounded-full border border-white/90 bg-white/70 px-3 py-1.5 text-[10px] text-ink-2">
              {t}
            </span>
          ))}
        </div>
        <div className="relative h-[88%] w-[78%]">
          <Img
            src={`/images/${c.img}`}
            alt={c.title}
            fill
            sizes="(min-width: 1024px) 330px, 80vw"
            className="object-contain mix-blend-multiply transition-transform duration-400 group-hover:scale-105 group-hover:-rotate-1"
            phClassName="bg-white/50!"
          />
        </div>
      </div>

      <div className="px-2.5 pt-[18px]">
        <h3 className="text-[21px] font-medium tracking-[-0.02em]">{c.title}</h3>
        <p className="mt-2 min-h-[38px] text-xs leading-relaxed text-muted">{c.desc}</p>

        <div className="mt-3.5 flex flex-wrap items-center gap-x-[18px] gap-y-2 border-b border-line pb-4 text-[11px] text-ink-2">
          <span className="inline-flex items-center gap-[5px]">
            <StarIcon />
            {c.rating} <em className="text-muted-2 not-italic">({c.reviews})</em>
          </span>
          <span className="inline-flex items-center gap-[5px]">
            <ClockIcon />
            {c.time}
          </span>
          <span className="inline-flex items-center gap-[5px]">
            <MedalIcon />
            Certificate
          </span>
        </div>

        <div className="mt-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Img
              src={`/images/${c.avatar}`}
              width={68}
              height={68}
              className="size-[34px] rounded-full object-cover"
              phClassName="p-0! text-transparent! rounded-full!"
            />
            <div>
              <strong className="block text-xs font-semibold">{c.instructor}</strong>
              <span className="text-[10px] text-muted-2">Instructor</span>
            </div>
          </div>
          <a
            href="#"
            className={buttonClass(
              c.featured ? "dark" : "outline",
              "sm",
              "h-[38px]! px-[18px]! text-xs! shadow-none!"
            )}
          >
            Join Course
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Courses() {
  return (
    <section id="courses" className="bg-[linear-gradient(180deg,#fff_0%,#fff_35%,#e8f4fd_80%,var(--color-sky-2)_100%)] pt-[110px] pb-[150px]">
      <div className="wrap">
        <SectionHead
          eyebrow="Our Courses"
          title={
            <>
              <span className="hl">Skills That Matter in the</span>
              <br />
              Real World
            </>
          }
          lead={
            <>
              From beginner to advanced, our courses help you build job-ready skills through hands-on
              <br className="max-sm:hidden" /> projects, expert guidance, and flexible learning paths.
            </>
          }
        />

        <div className="mt-[70px] mb-[60px] grid gap-[26px] md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80}>
              <CourseCard c={c} />
            </Reveal>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg">Explore All Courses</Button>
        </div>
      </div>
    </section>
  );
}

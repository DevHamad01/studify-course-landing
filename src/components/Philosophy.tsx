import { philosophy } from "@/data/content";
import SectionHead from "./ui/SectionHead";
import Img from "./ui/Img";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

export default function Philosophy() {
  return (
    <section
      id="resource"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#fff_0%,#fff_40%,#e4f2fd_75%,var(--color-sky-deep)_100%)] pt-[60px] pb-[200px]"
    >
      <div className="absolute inset-x-0 bottom-0 h-[28vw] min-h-[220px]">
        <Img
          src="/images/sky-clouds-bottom.jpg"
          fill
          sizes="100vw"
          fallback="hide"
          className="object-cover object-bottom"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-b from-transparent to-white" />
      </div>

      <div className="wrap relative">
        <SectionHead
          eyebrow="Our Philosophy"
          title={
            <>
              <span className="hl">More Than Courses</span>
              <br />A Smarter Way to Learn.
            </>
          }
          lead={
            <>
              Practical, industry-ready courses taught by expert instructors. Learn at
              <br className="max-sm:hidden" /> your own pace or live from anywhere in the world.
            </>
          }
        />

        <div className="mx-auto mt-[70px] grid max-w-[842px] gap-[22px] md:grid-cols-2">
          {philosophy.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="rounded-[20px] bg-white p-2.5 pb-[22px] shadow-soft transition-transform duration-300 hover:-translate-y-1.5">
                <div className="flex h-[290px] items-center justify-center overflow-hidden rounded-[14px] bg-white">
                  <div className="relative h-[90%] w-[82%]">
                    <Img src={`/images/${p.img}`} fill sizes="340px" className="object-contain mix-blend-multiply" />
                  </div>
                </div>
                <div className="mt-2.5 flex items-end justify-between gap-3 px-3">
                  <div>
                    <h3 className="text-[21px] font-medium tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-1.5 max-w-[250px] text-[11px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                  <Button size="xs">Join Course</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

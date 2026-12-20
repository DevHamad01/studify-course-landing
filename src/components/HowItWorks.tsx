import SectionHead from "./ui/SectionHead";
import Img from "./ui/Img";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";

function CurlArrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 70"
      aria-hidden="true"
      className={`w-[130px] justify-self-center fill-none stroke-ink [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] max-lg:hidden ${
        flip ? "-scale-x-100 rotate-10" : ""
      }`}
    >
      <path d="M4 40 C 30 10, 60 6, 66 26 C 72 46, 44 52, 44 34 C 44 18, 80 20, 110 44" />
      <path d="M96 48 L112 46 L106 30" />
    </svg>
  );
}

function Fluffy({ src, delayed = false }: { src: string; delayed?: boolean }) {
  return (
    <div
      className={`relative h-[300px] w-full max-w-[520px] animate-float mx-auto lg:h-[380px] ${
        delayed ? "[animation-delay:-3s]" : ""
      }`}
    >
      <Img src={src} fill sizes="(min-width: 1024px) 520px, 90vw" className="object-contain mix-blend-multiply" />
    </div>
  );
}

function Copy({ title, body }: { title: [string, string]; body: string[] }) {
  return (
    <div>
      <h3 className="text-[28px] leading-[1.2] font-medium tracking-[-0.025em] lg:text-4xl">
        {title[0]}
        <br />
        {title[1]}
      </h3>
      <p className="mt-5 text-sm leading-[1.7] text-muted">
        {body.map((line, i) => (
          <span key={i} className="lg:block">
            {line}{" "}
          </span>
        ))}
      </p>
      <Button size="sm" className="mt-7">
        Join Course
      </Button>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="pricing" className="bg-white pt-[70px] pb-[140px]">
      <div className="wrap">
        <SectionHead
          eyebrow="How Learning Works at Studify"
          title={
            <>
              Learning
              <br />
              <span className="hl">Built Around Real Life</span>
            </>
          }
          lead={
            <>
              Practical, industry-ready courses taught by expert instructors. Learn at
              <br className="max-sm:hidden" /> your own pace or live from anywhere in the world.
            </>
          }
        />

        {/* row 1: copy slides in from the left, shape from the right */}
        <div className="mt-[90px] grid items-center gap-[30px] text-center lg:grid-cols-[1fr_160px_1fr] lg:text-left">
          <Reveal variant="left" className="lg:pl-5 xl:pl-[90px]">
            <Copy
              title={["Real World Focused", "Learning"]}
              body={["Learn by doing  with hands-on lessons, real", "examples, and projects that reflect real industry", "challenges."]}
            />
          </Reveal>
          <Reveal variant="scale" delay={200} className="justify-self-center">
            <CurlArrow />
          </Reveal>
          <Reveal variant="right" delay={120}>
            <Fluffy src="/images/fluffy-orange.jpg" />
          </Reveal>
        </div>

        {/* row 2: mirrored */}
        <div className="mt-10 grid items-center gap-[30px] text-center lg:grid-cols-[1fr_160px_1fr] lg:text-left">
          <Reveal variant="left" delay={120} className="max-lg:order-2">
            <Fluffy src="/images/fluffy-blue.jpg" delayed />
          </Reveal>
          <Reveal variant="scale" delay={200} className="justify-self-center">
            <CurlArrow flip />
          </Reveal>
          <Reveal variant="right" className="max-lg:order-1 lg:pl-[30px]">
            <Copy
              title={["Flexible, Self Paced", "Growth"]}
              body={["Learn anytime, anywhere. Move at your own", "speed without pressure, deadlines, or", "unnecessary complexity."]}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

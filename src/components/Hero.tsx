import Navbar from "./Navbar";
import Img from "./ui/Img";
import Button from "./ui/Button";
import AvatarStack from "./ui/AvatarStack";

/** staggered entrance on page load */
const intro = (ms: number) => ({ className: "animate-intro", style: { animationDelay: `${ms}ms` } });

/**
 * The hero image is never cropped:
 * - xl+ : the hero takes the image's own aspect ratio (1200×896), so the full picture
 *         fills it edge to edge (a little taller than the screen) and the copy sits on its sky.
 * - below xl: copy first, then the complete image underneath, pulled up so its empty
 *   sky sits behind the copy (same sky colour, no visible seam).
 */
export default function Hero() {
  return (
    <header id="home" className="relative overflow-hidden bg-[#b1deff] xl:aspect-[1200/896]">
      <Navbar />

      <div className="relative z-10 flex flex-col items-center px-6 pt-32 text-center md:pt-36 xl:pt-[clamp(118px,9.5vw,150px)]">
        <div {...intro(250)}>
          <div className="inline-flex h-[38px] items-center gap-2.5 rounded-full border border-white/70 bg-white/55 pr-4 pl-1.5 text-xs font-medium text-ink-2 backdrop-blur-md">
            <AvatarStack avatars={["avatar-1.jpg", "avatar-2.jpg", "avatar-3.jpg"]} />
            Trusted By 1500+ Users
          </div>
        </div>

        <h1
          {...intro(400)}
          className="mt-7 animate-intro text-[34px] leading-[1.12] font-semibold tracking-[-0.035em] md:text-[44px] lg:text-[54px] xl:text-[58px] 2xl:text-[62px]"
        >
          Learn Smarter. Grow Faster.
          <br />
          Succeed Anywhere.
        </h1>

        <p {...intro(550)} className="mt-5 animate-intro text-[15px] leading-relaxed text-[#2f343a]">
          Practical, industry-ready courses taught by expert instructors. Learn at
          <br className="max-sm:hidden" /> your own pace or live from anywhere in the world.
        </p>

        <div {...intro(700)} className="mt-[30px] animate-intro">
          <Button href="#courses" size="lg">
            Explore Course
          </Button>
        </div>
      </div>

      {/* complete image: below the copy on smaller screens, full background on xl+ */}
      <div className="relative z-0 -mt-[18vw] aspect-[1200/896] w-full overflow-hidden xl:absolute xl:inset-0 xl:mt-0 xl:aspect-auto">
        <div className="absolute inset-0 animate-hero-zoom">
          <Img
            src="/images/hero-bg.jpg"
            alt="Group of smiling students pointing at the viewer"
            fill
            priority
            unoptimized
            sizes="100vw"
            fallback="hide"
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}

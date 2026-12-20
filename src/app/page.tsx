import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import WhyMatters from "@/components/WhyMatters";
import Courses from "@/components/Courses";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Partners />
        <WhyMatters />
        <Courses />
        <Testimonials />
        <HowItWorks />
        <Philosophy />
      </main>
      <Footer />
    </>
  );
}

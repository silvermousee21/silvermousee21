import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Empathy } from "@/components/sections/Empathy";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FamilyTypes } from "@/components/sections/FamilyTypes";
import { Experts } from "@/components/sections/Experts";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaSection } from "@/components/sections/CtaSection";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Empathy />
      <HowItWorks />
      <FamilyTypes />
      <Experts />
      <Testimonials />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}

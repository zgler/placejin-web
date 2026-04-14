import Hero from "@/components/landing/Hero";
import Problem from "@/components/landing/Problem";
import ThreePillars from "@/components/landing/ThreePillars";
import ProductDemo from "@/components/landing/ProductDemo";
import WhyUs from "@/components/landing/WhyUs";
import RippleEffect from "@/components/landing/RippleEffect";
import ProcessPricing from "@/components/landing/ProcessPricing";
import FAQ from "@/components/landing/FAQ";
import ContactCTA from "@/components/landing/ContactCTA";
import Footer from "@/components/landing/Footer";

export default function TopExposurePage() {
  return (
    <main className="bg-[#1a1208] text-white overflow-x-hidden">
      <Hero />
      <Problem />
      <ThreePillars />
      <ProductDemo />
      <WhyUs />
      <RippleEffect />
      <ProcessPricing />
      <FAQ />
      <ContactCTA />
      <Footer />
    </main>
  );
}

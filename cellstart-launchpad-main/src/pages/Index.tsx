import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScienceSection from "@/components/ScienceSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ScienceSection />
        <BenefitsSection />
        <TestimonialsSection />
      </main>
    </div>
  );
};

export default Index;

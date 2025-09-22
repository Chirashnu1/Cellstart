import { TrendingUp, Zap, Shield, Dna } from "lucide-react";
import cellularScience from "@/assets/cellular-science.jpg";
import nadChart from "@/assets/nad-chart.jpg";

const ScienceSection = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Energy Production",
      description: "NAD+ is a key driver of metabolism, helping your body turn food into usable energy for every cell."
    },
    {
      icon: Dna,
      title: "DNA Repair",
      description: "It helps power your body's natural defenses to fix damaged DNA and keep your cells healthy."
    },
    {
      icon: Shield,
      title: "Cellular Defense",
      description: "NAD+ activates important 'longevity genes' that help your body fight off stress and maintain overall cellular wellness."
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-light-blue/5 to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-accent px-4 py-2 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-brand-navy" />
            <span className="text-sm font-cabin font-semibold text-brand-navy">
              The Science Behind ChronoNAD+
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-cabin font-bold text-brand-navy mb-6">
            The <span className="text-brand-blue">1.7x Advantage</span>
          </h2>
          
          <p className="text-lg font-source text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Research shows that combining NAD+ with Resveratrol can boost NAD+ levels in our body up to 
            1.7x higher than using NAD+ alone. This powerful combination activates your cellular defense systems.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left side - Scientific visual */}
          <div className="relative">
            <img 
              src={cellularScience} 
              alt="Cellular Science Illustration" 
              className="w-full rounded-2xl shadow-medium"
            />
            
            {/* Overlay card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-strong max-w-xs">
              <div className="text-2xl font-cabin font-bold text-brand-blue mb-2">1.7x</div>
              <div className="text-sm font-source text-muted-foreground">
                Higher NAD+ levels when combined with Resveratrol
              </div>
              <div className="text-xs font-source text-brand-navy mt-2 italic">
                Source: Jiang et al., Pharmacology Research & Perspectives, 2022
              </div>
            </div>
          </div>

          {/* Right side - How they work together */}
          <div className="space-y-8">
            <h3 className="text-3xl font-cabin font-bold text-brand-navy">
              How They Work Together
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-gradient-subtle rounded-xl">
                <div className="bg-brand-light-blue rounded-lg p-3 flex-shrink-0">
                  <span className="text-lg font-cabin font-bold text-brand-navy">1</span>
                </div>
                <div>
                  <h4 className="font-cabin font-semibold text-brand-navy mb-2">Resveratrol</h4>
                  <p className="font-source text-muted-foreground text-sm">
                    Activates "Longevity" Genes that help optimize cellular function and resilience.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-4 bg-gradient-subtle rounded-xl">
                <div className="bg-brand-blue rounded-lg p-3 flex-shrink-0">
                  <span className="text-lg font-cabin font-bold text-white">2</span>
                </div>
                <div>
                  <h4 className="font-cabin font-semibold text-brand-navy mb-2">Boosts NAD+'s Function</h4>
                  <p className="font-source text-muted-foreground text-sm">
                    This optimization allows NAD+ to work more effectively in supporting cellular processes.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-4 bg-gradient-subtle rounded-xl">
                <div className="bg-brand-navy rounded-lg p-3 flex-shrink-0">
                  <span className="text-lg font-cabin font-bold text-white">3</span>
                </div>
                <div>
                  <h4 className="font-cabin font-semibold text-brand-navy mb-2">Enhanced Cellular Health & Defense</h4>
                  <p className="font-source text-muted-foreground text-sm">
                    The result is improved energy production, DNA repair, and overall cellular wellness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-cabin font-bold text-brand-navy mb-4">
            Why Is NAD+ Your Cellular Fuel?
          </h3>
          <p className="text-lg font-source text-muted-foreground max-w-2xl mx-auto">
            Understanding NAD+ and its powerful partner, Resveratrol
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="text-center p-8 bg-gradient-subtle rounded-2xl shadow-soft hover:shadow-medium transition-shadow">
                <div className="bg-gradient-accent rounded-2xl p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <IconComponent className="w-8 h-8 text-brand-navy" />
                </div>
                <h4 className="text-xl font-cabin font-bold text-brand-navy mb-4">
                  {benefit.title}
                </h4>
                <p className="font-source text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Research citation */}
        <div className="mt-16 text-center">
          <div className="bg-white border border-border rounded-xl p-6 max-w-2xl mx-auto shadow-soft">
            <p className="text-sm font-source text-muted-foreground italic">
              "Research shows that combining NAD+ with Resveratrol can boost NAD+ levels in our body up to 1.7x higher than using NAD+ alone."
            </p>
            <p className="text-xs font-source text-brand-navy mt-2 font-semibold">
              Source: Covarrubias et al., Nature Reviews Molecular Cell Biology, 2021
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Heart, Brain, Sparkles } from "lucide-react";
import nadChart from "@/assets/nad-chart.jpg";

const BenefitsSection = () => {
  const keyBenefits = [
    {
      icon: Sparkles,
      title: "Feel More Energized",
      description: "Support your body's natural energy production at the cellular level for sustained vitality throughout the day."
    },
    {
      icon: Brain,
      title: "Mental Clarity",
      description: "NAD+ supports cognitive function and helps maintain mental sharpness as you age."
    },
    {
      icon: Heart,
      title: "Cardiovascular Health",
      description: "Support healthy circulation and cardiovascular function with enhanced cellular energy."
    },
    {
      icon: Clock,
      title: "Healthy Aging",
      description: "Activate longevity pathways and support your body's natural defense mechanisms."
    }
  ];

  const ageRanges = [
    { age: "30-40", decline: "15%", status: "Early decline begins" },
    { age: "40-50", decline: "35%", status: "Noticeable changes" },
    { age: "50-60", decline: "50%", status: "Significant impact" },
    { age: "60-70", decline: "65%", status: "Major decline" }
  ];

  return (
    <section className="py-20 bg-gradient-subtle relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6">
        {/* NAD+ Decline Chart Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left side - Chart */}
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-medium">
              <h3 className="text-2xl font-cabin font-bold text-brand-navy mb-6 text-center">
                NAD+ Declines by Up to 65% Between Ages 30 and 70
              </h3>
              
              <img 
                src={nadChart} 
                alt="NAD+ Decline Chart" 
                className="w-full rounded-lg mb-6"
              />
              
              <div className="space-y-3">
                {ageRanges.map((range, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gradient-subtle rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-brand-blue rounded-full"></div>
                      <span className="font-cabin font-semibold text-brand-navy">Age {range.age}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-cabin font-bold text-brand-blue">{range.decline}</div>
                      <div className="text-xs font-source text-muted-foreground">{range.status}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              <p className="text-xs font-source text-muted-foreground mt-4 italic text-center">
                By middle age, our NAD+ levels can plummet to half of what they were in our youth.
              </p>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-cabin font-bold text-brand-navy mb-6">
                Unlock Your 
                <span className="block text-brand-blue">Cellular Potential</span>
              </h2>
              
              <p className="text-lg font-source text-muted-foreground leading-relaxed mb-6">
                The key to a more vibrant you lies in your cells. ChronoNAD+ is designed to help restore 
                your cellular energy and vitality, supporting the natural processes that keep you feeling young.
              </p>
              
              <div className="bg-white rounded-xl p-6 shadow-soft border-l-4 border-brand-teal">
                <h4 className="font-cabin font-bold text-brand-navy mb-2">The Science is Clear</h4>
                <p className="font-source text-muted-foreground text-sm">
                  Research published in leading scientific journals demonstrates that NAD+ supplementation, 
                  especially when combined with Resveratrol, can significantly support cellular health and energy production.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-cabin font-bold text-brand-navy mb-4">
            Experience the ChronoNAD+ Difference
          </h3>
          <p className="text-lg font-source text-muted-foreground max-w-2xl mx-auto">
            Feel the difference that optimized cellular energy can make in your daily life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {keyBenefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 hover:transform hover:scale-105">
                <div className="bg-gradient-accent rounded-xl p-3 w-12 h-12 mb-4 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-brand-navy" />
                </div>
                <h4 className="text-lg font-cabin font-bold text-brand-navy mb-3">
                  {benefit.title}
                </h4>
                <p className="font-source text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white rounded-2xl p-12 shadow-medium">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-cabin font-bold text-brand-navy mb-4">
              Ready to Restore Your Cellular Energy?
            </h3>
            <p className="text-lg font-source text-muted-foreground mb-8">
              Join thousands who have experienced the power of ChronoNAD+ for themselves. 
              Feel more vibrant, energized, and ready to take on each day.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="cta" size="lg" className="group">
                Shop Now - Free Shipping
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="font-cabin font-semibold">
                View Ingredient List
              </Button>
            </div>
            
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm font-source text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
                <span>30-Day Money Back Guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
                <span>Made in USA</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
                <span>GMP Certified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import cellStartLogo from "@/assets/cellstart-new-logo.jpg";
import chronoNadProduct from "@/assets/chrono-nad-product.jpg";
import lifestyleActiveWoman from "@/assets/lifestyle-active-woman.jpg";
const Hero = () => {
  return <section className="relative min-h-screen bg-gradient-subtle overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-light-blue/10 to-transparent" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand-teal/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-light-blue/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left column - Content */}
          <div className="space-y-8">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              
            </div>

            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-accent px-4 py-2 rounded-full">
              <Star className="w-4 h-4 text-brand-navy" />
              <span className="text-sm font-cabin font-semibold text-brand-navy">
                Clinically Researched Formula
              </span>
            </div>

            {/* Main headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-cabin font-bold text-brand-navy leading-tight">
                Restore Your
                <span className="block bg-gradient-to-r from-brand-blue to-brand-teal bg-clip-text text-transparent">
                  Cellular Energy
                </span>
              </h1>
              <p className="text-xl text-brand-blue font-cabin font-semibold">
                with ChronoNAD+
              </p>
            </div>

            {/* Subtext */}
            <p className="text-lg font-source text-muted-foreground leading-relaxed max-w-xl">
              As we age, our NAD+ levels decline by up to 65%. ChronoNAD+ is designed to restore these levels, 
              helping you feel more vibrant and energized. Research shows combining NAD+ with Resveratrol can 
              boost NAD+ levels up to <strong className="text-brand-blue">1.7x higher</strong> than using NAD+ alone.
            </p>

            {/* Key benefits */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white/50 rounded-lg shadow-soft hover-scale transform transition-all duration-500 hover:shadow-lg hover:bg-white/70 cursor-pointer group">
                <div className="text-2xl font-cabin font-bold text-brand-navy group-hover:scale-110 transition-transform duration-300">65%</div>
                <div className="text-sm font-source text-muted-foreground group-hover:text-brand-navy transition-colors duration-300">NAD+ Decline</div>
                <div className="text-xs font-source text-muted-foreground">Ages 30-70</div>
              </div>
              <div className="text-center p-4 bg-white/50 rounded-lg shadow-soft hover-scale transform transition-all duration-500 hover:shadow-lg hover:bg-white/70 cursor-pointer group">
                <div className="text-2xl font-cabin font-bold text-brand-blue group-hover:scale-110 transition-transform duration-300">1.7x</div>
                <div className="text-sm font-source text-muted-foreground group-hover:text-brand-blue transition-colors duration-300">Higher Levels</div>
                <div className="text-xs font-source text-muted-foreground">With Resveratrol</div>
              </div>
              <div className="text-center p-4 bg-white/50 rounded-lg shadow-soft hover-scale transform transition-all duration-500 hover:shadow-lg hover:bg-white/70 cursor-pointer group">
                <div className="text-2xl font-cabin font-bold text-brand-teal group-hover:scale-110 transition-transform duration-300">1x</div>
                <div className="text-sm font-source text-muted-foreground group-hover:text-brand-teal transition-colors duration-300">Daily Dose</div>
                <div className="text-xs font-source text-muted-foreground">Easy to Take</div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group hover-scale transform transition-all duration-300 hover:shadow-lg active:scale-95" onClick={() => window.location.href = '/shop'}>
                Shop ChronoNAD+
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button variant="outline" size="lg" className="font-cabin font-semibold hover-scale transform transition-all duration-300 hover:shadow-md hover:bg-brand-navy/5 active:scale-95">
                Learn More
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="pt-6 border-t border-border/50">
              <p className="text-sm font-source text-muted-foreground mb-3">Trusted by thousands of customers</p>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-brand-teal text-brand-teal" />)}
                <span className="ml-2 text-sm font-cabin font-semibold text-brand-navy">4.8/5</span>
                <span className="text-sm font-source text-muted-foreground">(2,847 reviews)</span>
              </div>
            </div>
          </div>

          {/* Right column - Lifestyle image with product */}
          <div className="relative">
            <div className="relative z-10 space-y-4 mx-0">
              {/* Product image */}
              <div className="relative group cursor-pointer">
                <img src={chronoNadProduct} alt="ChronoNAD+ Supplement Bottle" className="w-full max-w-lg mx-auto h-[500px] object-cover bg-white p-4 transform transition-all duration-700 hover:scale-110 hover:rotate-2 hover:shadow-2xl group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-brand-light-blue/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                    <div className="w-3 h-3 bg-brand-teal rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              
              {/* Product showcase */}
              
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-8 -right-8 bg-white rounded-xl p-4 shadow-medium z-20 hover-scale transform transition-all duration-300 hover:shadow-lg cursor-pointer">
              <div className="text-sm font-cabin font-semibold text-brand-navy">30-Day Supply</div>
              <div className="text-xs font-source text-muted-foreground">60 Capsules</div>
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-white rounded-xl p-4 shadow-medium z-20 hover-scale transform transition-all duration-300 hover:shadow-lg cursor-pointer">
              <div className="text-sm font-cabin font-semibold text-brand-blue">Made in USA</div>
              <div className="text-xs font-source text-muted-foreground">GMP Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;
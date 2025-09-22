import lifestyleMorningGroup from "@/assets/lifestyle-morning-group.jpg";
import lifestyleActiveWoman from "@/assets/lifestyle-active-woman.jpg";
import lifestyleProfessionalMan from "@/assets/lifestyle-professional-man.jpg";
import lifestyleFamilyWellness from "@/assets/lifestyle-family-wellness.jpg";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Rodriguez",
    age: 52,
    location: "Austin, TX",
    image: lifestyleActiveWoman,
    quote: "I started taking ChronoNAD+ 3 months ago, and I genuinely feel like I have the energy I had in my 30s. My morning yoga sessions feel effortless now.",
    rating: 5
  },
  {
    name: "David Chen",
    age: 43,
    location: "Seattle, WA", 
    image: lifestyleProfessionalMan,
    quote: "As a busy dad and professional, I was constantly exhausted. ChronoNAD+ has been a game-changer for my daily energy and focus.",
    rating: 5
  },
  {
    name: "The Johnson Family",
    age: "Multi-generational",
    location: "Denver, CO",
    image: lifestyleFamilyWellness,
    quote: "We all started taking NAD+ together as a family wellness routine. It's amazing to see three generations supporting each other's health journey.",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-cabin font-bold text-brand-navy mb-6">
            Real Stories from Real People
          </h2>
          <p className="text-xl font-source text-muted-foreground max-w-3xl mx-auto">
            Join thousands who've discovered the life-changing benefits of ChronoNAD+. 
            Every age, every background, every wellness journey matters.
          </p>
        </div>

        {/* Main lifestyle image */}
        <div className="mb-16">
          <div className="relative rounded-2xl overflow-hidden shadow-strong">
            <img 
              src={lifestyleMorningGroup} 
              alt="Diverse group of friends enjoying their morning wellness routine together"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <Quote className="w-8 h-8 mb-4 opacity-80" />
              <p className="text-lg font-cabin font-semibold mb-2">
                "Making wellness a shared experience strengthens both our friendships and our health."
              </p>
              <p className="text-sm opacity-90">- Sarah's Morning Wellness Group, Portland</p>
            </div>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-medium">
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-teal text-brand-teal" />
                ))}
              </div>

              {/* Quote */}
              <Quote className="w-6 h-6 text-brand-blue mb-4" />
              <p className="text-muted-foreground font-source mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* User info with image */}
              <div className="flex items-center space-x-4">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} using ChronoNAD+`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-cabin font-semibold text-brand-navy">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.age} • {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-accent px-6 py-3 rounded-full">
            <Star className="w-5 h-5 text-brand-navy" />
            <span className="font-cabin font-semibold text-brand-navy">
              Join 12,000+ satisfied customers across all backgrounds
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
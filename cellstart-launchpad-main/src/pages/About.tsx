import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import cellularScience from "@/assets/cellular-science.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            About <span className="text-primary">CellStart</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Pioneering cellular health and longevity through cutting-edge NAD+ research and innovative wellness solutions.
          </p>
        </section>

        {/* Mission Section */}
        <section className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground mb-4">
              At CellStart, we believe that optimal health begins at the cellular level. Our mission is to unlock the secrets of cellular regeneration and provide science-backed solutions that help people live healthier, longer lives.
            </p>
            <p className="text-lg text-muted-foreground">
              Through extensive research and development, we've created premium NAD+ supplements that support your body's natural ability to repair and regenerate at the cellular level.
            </p>
          </div>
          <div className="relative">
            <img 
              src={cellularScience} 
              alt="Cellular Science Research" 
              className="w-full h-auto rounded-lg shadow-medium"
            />
          </div>
        </section>

        {/* Values Cards */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-medium transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-primary">Science-Based</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every product is backed by rigorous scientific research and clinical studies to ensure maximum efficacy.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-medium transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-primary">Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We use only the highest quality ingredients, manufactured in state-of-the-art facilities with strict quality control.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-medium transition-all duration-300 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-primary">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Continuously advancing the field of cellular health through cutting-edge research and breakthrough formulations.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Commitment</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            We're committed to helping you achieve optimal health and longevity through scientifically proven cellular nutrition. 
            Our team of researchers, scientists, and health professionals work tirelessly to bring you the most effective 
            NAD+ supplements on the market.
          </p>
        </section>
      </main>
    </div>
  );
};

export default About;
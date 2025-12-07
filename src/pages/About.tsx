import { useEffect, useRef, useState } from "react";
import Layout from "@/components/layout/Layout";
import { Camera, Heart, Award, Users } from "lucide-react";

const values = [
  { icon: Camera, title: "Creativity", description: "Unique perspectives and artistic vision" },
  { icon: Heart, title: "Commitment", description: "Dedicated to exceeding expectations" },
  { icon: Award, title: "Quality", description: "Premium equipment and techniques" },
  { icon: Users, title: "Client-First", description: "Your story, your way" },
];

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-charcoal to-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-sans animate-fade-in">
            Our Story
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            About Us
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Crafting visual stories that transcend time
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section ref={sectionRef} className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div
              className={`relative aspect-[4/5] overflow-hidden rounded-sm transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="absolute inset-0 bg-charcoal-light flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-20 h-20 text-gold mx-auto mb-4" />
                  <p className="font-serif text-2xl text-foreground">Justclick Photography</p>
                  <p className="text-muted-foreground">Since 2015</p>
                </div>
              </div>
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-gold/30" />
            </div>

            {/* Content */}
            <div
              className={`space-y-8 transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  About Justclick Photography
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Justclick Photography is a professional photography studio based in Bengaluru,
                  Karnataka. We believe that real stories deserve cinematic frames — whether it's a
                  wedding, a newborn baby, or a celebration of life.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  With creative composition, precision timing, and a passion for authenticity, our
                  team ensures that each photograph becomes a lasting memory.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-charcoal p-8 rounded-sm border border-border">
                <h3 className="font-serif text-xl text-gold mb-4">Our Vision</h3>
                <p className="text-foreground/90 italic font-serif text-lg">
                  "To deliver timeless photography that celebrates emotions, relationships, and
                  moments."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-sans">
              What Drives Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center p-8 bg-background/5 border border-border rounded-sm hover:border-gold/50 transition-all duration-300"
              >
                <value.icon className="w-12 h-12 text-gold mx-auto mb-6" />
                <h3 className="font-serif text-xl text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Happy Clients" },
              { number: "1000+", label: "Events Covered" },
              { number: "50K+", label: "Photos Delivered" },
              { number: "8+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-5xl md:text-6xl text-gold mb-2">{stat.number}</p>
                <p className="text-muted-foreground uppercase tracking-wider text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

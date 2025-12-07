import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import preweddingImg from "@/assets/prewedding.jpg";

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${preweddingImg})` }}
      >
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 container mx-auto px-6 text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-gold uppercase tracking-[0.3em] text-sm mb-6 font-sans">
          Ready to Create Memories?
        </p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 max-w-3xl mx-auto leading-tight">
          Let's Capture Your Special Moments Together
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          From intimate portraits to grand celebrations, we're here to tell your story through
          stunning visuals that last a lifetime.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button variant="hero-gold" size="xl">
              Book Your Shoot
            </Button>
          </Link>
          <Link to="/portfolio">
            <Button variant="gold-outline" size="xl">
              View Portfolio
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import weddingImg from "@/assets/hero-wedding.jpg";
import engagementImg from "@/assets/engagement.jpg";
import babyImg from "@/assets/baby-shoot.jpg";
import portraitImg from "@/assets/portrait.jpg";
import preweddingImg from "@/assets/prewedding.jpg";

const categories = [
  { name: "Weddings", image: weddingImg },
  { name: "Engagements", image: engagementImg },
  { name: "Baby Shoots", image: babyImg },
  { name: "Pre-Wedding", image: preweddingImg },
  { name: "Portraits", image: portraitImg },
];

const CategoriesSection = () => {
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
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-sans">
            What We Capture
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Our Specialties
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to="/portfolio"
              className={`group relative aspect-[3/4] overflow-hidden rounded-sm transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-end justify-center p-6">
                <h3 className="font-serif text-lg md:text-xl text-foreground text-center group-hover:text-gold transition-colors duration-300">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

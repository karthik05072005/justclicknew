import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

// Existing stock images
import weddingImg from "@/assets/hero-wedding.jpg";
import candidImg from "@/assets/candid.jpg";
import engagementImg from "@/assets/engagement.jpg";
import preweddingImg from "@/assets/prewedding.jpg";
import maternityImg from "@/assets/maternity.jpg";
import babyImg from "@/assets/baby-shoot.jpg";
import traditionalImg from "@/assets/traditional.jpg";
import birthdayImg from "@/assets/birthday.jpg";
import productImg from "@/assets/product.jpg";
import corporateImg from "@/assets/corporate.jpg";
import fashionImg from "@/assets/fashion.jpg";
import foodImg from "@/assets/food.jpg";

// Client images
import wedding1Img from "@/assets/client-images/wedding1.jpg";
import wedding2Img from "@/assets/client-images/wedding2.jpg";
import wedding3Img from "@/assets/client-images/wedding3.jpg";
import prewedding1Img from "@/assets/client-images/prewedding1.jpg";
import baby1Img from "@/assets/client-images/baby1.jpg";
import baby2Img from "@/assets/client-images/baby2.jpg";
import maternity1Img from "@/assets/client-images/maternity1.jpg";
import engagement1Img from "@/assets/client-images/engagement1.jpg";
import product1Img from "@/assets/client-images/product1.jpg";
import corporate1Img from "@/assets/client-images/corporate1.jpg";
import fashion1Img from "@/assets/client-images/fashion1.jpg";
import food1Img from "@/assets/client-images/food1.jpg";
import birthday1Img from "@/assets/client-images/birthday1.jpg";
import traditional1Img from "@/assets/client-images/traditional1.jpg";
import candid1Img from "@/assets/client-images/candid1.jpg";

const services = [
  {
    name: "Wedding Photography",
    image: wedding1Img, // Using client image
    description: "Capturing the magic of your special day with cinematic elegance and timeless beauty.",
  },
  {
    name: "Candid Video",
    image: candid1Img, // Using client image
    description: "Natural, unposed moments that tell your authentic story through moving imagery.",
  },
  {
    name: "Engagement",
    image: engagement1Img, // Using client image
    description: "Celebrating the beginning of your journey together with romantic captures.",
  },
  {
    name: "Pre-Wedding",
    image: prewedding1Img, // Using client image
    description: "Stunning location shoots that showcase your love before the big day.",
  },
  {
    name: "Maternity Shoots",
    image: maternity1Img, // Using client image
    description: "Beautiful portraits celebrating the miracle of new life.",
  },
  {
    name: "Baby Shoots",
    image: baby1Img, // Using client image
    description: "Precious moments of your little ones captured with gentle artistry.",
  },
  {
    name: "Traditional Events",
    image: traditional1Img, // Using client image
    description: "Cultural ceremonies and rituals documented with respect and beauty.",
  },
  {
    name: "Birthday Shoots",
    image: birthday1Img, // Using client image
    description: "Fun-filled celebrations captured in vibrant, joyful frames.",
  },
  {
    name: "Product Photography",
    image: product1Img, // Using client image
    description: "Professional imagery that showcases your products at their finest.",
  },
  {
    name: "Corporate Events",
    image: corporate1Img, // Using client image
    description: "Professional documentation of conferences, launches, and business occasions.",
  },
  {
    name: "Fashion & Portfolio",
    image: fashion1Img, // Using client image
    description: "High-fashion editorial shoots for models and aspiring professionals.",
  },
  {
    name: "Food Photography",
    image: food1Img, // Using client image
    description: "Appetizing imagery that brings culinary creations to life.",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-charcoal to-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-sans animate-fade-in">
            What We Offer
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            Our Services
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            From intimate moments to grand celebrations, we capture it all
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.name}
                className="group relative overflow-hidden rounded-sm bg-charcoal animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-90" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="font-serif text-2xl text-foreground group-hover:text-gold transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <Link to="/portfolio">
                    <Button variant="gold-outline" size="sm" className="mt-2">
                      View Gallery
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ready to Book?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Let's discuss your vision and create something extraordinary together.
          </p>
          <Link to="/contact">
            <Button variant="hero-gold" size="xl">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Services;

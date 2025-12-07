import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { X } from "lucide-react";

// Stock images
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
import portraitImg from "@/assets/portrait.jpg";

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
import portrait1Img from "@/assets/client-images/portrait1.jpg";

const portfolioItems = [
  { image: wedding1Img, category: "Weddings", title: "Royal Wedding" },
  { image: prewedding1Img, category: "Pre-Wedding", title: "Sunset Romance" },
  { image: baby1Img, category: "Baby Shoots", title: "Precious Moments" },
  { image: engagement1Img, category: "Weddings", title: "Ring Ceremony" },
  { image: portrait1Img, category: "Portraits", title: "Elegant Portrait" },
  { image: traditional1Img, category: "Weddings", title: "Traditional Ceremony" },
  { image: product1Img, category: "Products", title: "Luxury Products" },
  { image: fashion1Img, category: "Portraits", title: "Fashion Editorial" },
  { image: birthday1Img, category: "Events", title: "Birthday Celebration" },
  { image: corporate1Img, category: "Events", title: "Corporate Event" },
  { image: maternity1Img, category: "Baby Shoots", title: "Maternity Glow" },
  { image: candid1Img, category: "Weddings", title: "Candid Moments" },
  { image: food1Img, category: "Products", title: "Culinary Art" },
  { image: baby2Img, category: "Baby Shoots", title: "Playful Baby" },
  { image: wedding2Img, category: "Weddings", title: "Beach Wedding" },
  { image: wedding3Img, category: "Weddings", title: "Grand Reception" },
];

const filters = ["All", "Weddings", "Pre-Wedding", "Baby Shoots", "Events", "Portraits", "Products"];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof portfolioItems[0] | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-charcoal to-background">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4 font-sans animate-fade-in">
            Our Work
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
            Portfolio
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            A curated collection of our finest work
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background sticky top-[60px] z-40 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 text-sm uppercase tracking-wider font-sans transition-all duration-300 border ${
                  activeFilter === filter
                    ? "bg-gold text-background border-gold"
                    : "border-border text-muted-foreground hover:border-gold hover:text-gold"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-gold text-sm uppercase tracking-wider mb-1">{item.category}</p>
                  <h3 className="font-serif text-xl text-foreground">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-foreground hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl max-h-[90vh] relative animate-scale-in">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[85vh] object-contain rounded-sm"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background to-transparent">
              <p className="text-gold text-sm uppercase tracking-wider mb-1">
                {selectedImage.category}
              </p>
              <h3 className="font-serif text-2xl text-foreground">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Portfolio;

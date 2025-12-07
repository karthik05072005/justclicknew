import { Link } from "react-router-dom";
import { Instagram, Facebook, MessageCircle, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-foreground tracking-wide">
                JUST<span className="text-gold">CLICK</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Because every memory deserves to be captured right.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/919380173329"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {["Home", "Services", "Portfolio", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="text-muted-foreground hover:text-gold transition-colors duration-300 text-sm"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-foreground">Our Services</h4>
            <nav className="flex flex-col gap-3">
              {["Wedding Photography", "Pre-Wedding", "Baby Shoots", "Corporate Events", "Product Photography"].map(
                (item) => (
                  <Link
                    key={item}
                    to="/services"
                    className="text-muted-foreground hover:text-gold transition-colors duration-300 text-sm"
                  >
                    {item}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-foreground">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="tel:+919380173329"
                className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors duration-300 text-sm"
              >
                <Phone size={16} className="text-gold" />
                +91 93801 73329
              </a>
              <div className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <span>
                  74, 17th Cross Rd, Mahadeshwara Nagar, Stage 2, BTM Layout, Bengaluru, Karnataka 560076
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © {currentYear} Justclick Photography. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Made with <span className="text-gold">❤</span> by Justclick Photography
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

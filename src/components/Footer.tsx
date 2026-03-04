import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-semibold mb-4">Tatwa</h3>
            <p className="text-sm opacity-70 leading-relaxed mb-4">
              Every space tells a story — we help you tell yours. Architectural & Interior Design Studio in Nashik.
            </p>
            <a
              href="https://instagram.com/tatwainteriors"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-opacity"
            >
              <Instagram className="w-4 h-4" />
              @tatwainteriors
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] mb-6 opacity-50">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "Contact", path: "/contact" },
                { label: "FAQ", path: "/faq" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] mb-6 opacity-50">
              Services
            </h4>
            <div className="flex flex-col gap-3">
              {[
                "Residential Interiors",
                "Modular Kitchen Design",
                "Office Interiors",
                "Garden & Outdoor",
                "Turnkey Projects",
                "Interior Contracting",
              ].map((s) => (
                <span key={s} className="text-sm opacity-70">{s}</span>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-body text-xs uppercase tracking-[0.2em] mb-6 opacity-50">
              Get In Touch
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 opacity-70 shrink-0" />
                <p className="text-sm opacity-70 leading-relaxed">
                  Dnyaneshwar Nagar, Pathardi Phata, Wadala Pathardi Road, Indira Nagar, Nashik-422009, Maharashtra
                </p>
              </div>
              <a href="tel:+919850879975" className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity">
                <Phone className="w-4 h-4 shrink-0" />
                +91 98508 79975
              </a>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 opacity-70 shrink-0" />
                <span className="text-sm opacity-70">Daily 09:00 AM – 07:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-xs opacity-50">
            © {new Date().getFullYear()} Tatwa Interior Design Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

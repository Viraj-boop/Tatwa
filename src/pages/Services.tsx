import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Home, ChefHat, Building2, TreePine, Wrench, Hammer, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";

const services = [
  {
    icon: Home,
    title: "Residential Interiors",
    desc: "Transform your home into a sanctuary of comfort and style. We design living rooms, bedrooms, dining areas, and more with personalized layouts, premium materials, and a keen eye for aesthetics.",
    image: "/images/portfolio-residential.jpg",
    features: ["Space planning & layout", "Furniture selection", "Lighting design", "Color consultation", "Custom millwork"],
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen Design",
    desc: "Our modular kitchens combine elegant design with smart functionality. We optimize every inch for efficiency, storage, and cooking comfort while ensuring a beautiful finish.",
    image: "/images/portfolio-kitchen.jpg",
    features: ["Ergonomic layouts", "Premium hardware", "Soft-close mechanisms", "Chimney & appliance integration", "Custom storage solutions"],
  },
  {
    icon: Building2,
    title: "Small Office Interiors",
    desc: "Create productive workspaces that reflect your brand identity. From open-plan offices to private cabins, we design environments that boost creativity and employee well-being.",
    image: "/images/portfolio-office.jpg",
    features: ["Workspace planning", "Brand-aligned design", "Acoustic solutions", "Collaborative zones", "IT infrastructure planning"],
  },
  {
    icon: TreePine,
    title: "Garden & Outdoor Design",
    desc: "Extend your living space outdoors with thoughtfully designed gardens, patios, and terraces. We create spaces for relaxation, entertainment, and connection with nature.",
    image: "/images/portfolio-garden.jpg",
    features: ["Landscape design", "Outdoor seating", "Lighting & ambiance", "Plant selection", "Water features"],
  },
  {
    icon: Wrench,
    title: "Full Turnkey Projects",
    desc: "End-to-end project management from concept to handover. We handle design, procurement, construction, and finishing — so you can sit back and watch your dream space come to life.",
    image: "/images/portfolio-bedroom.jpg",
    features: ["Complete project management", "Vendor coordination", "Quality control", "Timeline management", "Budget optimization"],
  },
  {
    icon: Hammer,
    title: "Interior Contracting & Execution",
    desc: "Expert execution services for interior fit-outs. Our skilled team of carpenters, painters, and craftsmen bring designs to life with precision and quality craftsmanship.",
    image: "/images/portfolio-residential.jpg",
    features: ["Civil & structural work", "Carpentry & woodwork", "Electrical & plumbing", "Painting & finishing", "Quality assurance"],
  },
];

const benefits = [
  "Customized solutions tailored to your lifestyle",
  "High-quality materials from trusted brands",
  "Contemporary design with timeless appeal",
  "Transparent pricing with no hidden costs",
  "On-time project delivery",
  "Post-completion support & warranty",
];

const ServicesPage = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 bg-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Our Services</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Design Solutions for Every Space
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              From residential interiors to complete turnkey projects, we offer comprehensive design and execution services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      {services.map((service, i) => (
        <SectionWrapper key={service.title} className={i % 2 === 0 ? "bg-surface" : ""}>
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? "lg:[direction:rtl]" : ""}`}>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:[direction:ltr]"
            >
              <service.icon className="w-10 h-10 text-primary mb-6" />
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
                {service.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
              <ul className="space-y-3 mb-8">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button variant="outline" asChild>
                <Link to="/contact">Get a Quote</Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:[direction:ltr]"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full rounded-sm shadow-lg"
                loading="lazy"
              />
            </motion.div>
          </div>
        </SectionWrapper>
      ))}

      {/* Benefits */}
      <SectionWrapper className="bg-warm-light">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="The Tatwa Advantage"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-3 bg-surface p-4 rounded-sm"
            >
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-foreground">{b}</span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
};

export default ServicesPage;

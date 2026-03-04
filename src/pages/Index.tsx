import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Home, ChefHat, Building2, TreePine, Wrench, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";

const services = [
  { icon: Home, title: "Residential Interiors", desc: "Complete home transformations with personalized design solutions." },
  { icon: ChefHat, title: "Modular Kitchen", desc: "Sleek, functional kitchens tailored to your cooking style." },
  { icon: Building2, title: "Office Interiors", desc: "Productive workspaces that inspire creativity and focus." },
  { icon: TreePine, title: "Garden & Outdoor", desc: "Beautiful outdoor spaces that extend your living area." },
  { icon: Wrench, title: "Turnkey Projects", desc: "End-to-end execution from concept to handover." },
];

const projects = [
  { image: "/images/portfolio-residential.jpg", title: "Modern Villa, Nashik", category: "Residential" },
  { image: "/images/portfolio-kitchen.jpg", title: "Modular Kitchen, Gangapur Road", category: "Kitchen" },
  { image: "/images/portfolio-bedroom.jpg", title: "Master Bedroom Suite", category: "Bedroom" },
  { image: "/images/portfolio-office.jpg", title: "Tech Startup Office", category: "Commercial" },
];

const testimonials = [
  { name: "Priya Sharma", text: "Tatwa transformed our home beyond our imagination. Every detail was thoughtfully crafted.", rating: 5 },
  { name: "Rajesh Patil", text: "Professional team with a great eye for design. Our modular kitchen is the highlight of our home.", rating: 5 },
  { name: "Anita Deshmukh", text: "From concept to execution, Tatwa delivered a stunning office space on time and within budget.", rating: 5 },
];

const HomePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img
            src="/images/hero-living-room.jpg"
            alt="Modern interior design living room by Tatwa Interior Design Studio"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl text-background font-semibold leading-[1.1] mb-6">
              Transforming Spaces.
              <br />
              <span className="italic font-light">Telling Your Story.</span>
            </h1>
            <p className="text-background/80 text-lg md:text-xl max-w-xl mb-10 font-body leading-relaxed">
              Architectural & Interior Design Studio in Nashik — Thoughtful, Functional & Stylish Solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Book a Consultation</Link>
              </Button>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/portfolio">
                  View Portfolio
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <SectionWrapper className="bg-surface">
        <SectionHeader
          eyebrow="What We Do"
          title="Crafting Exceptional Interiors"
          description="From concept to completion, we bring your vision to life with precision, creativity, and care."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to="/services"
                className="group block p-8 bg-background rounded-sm border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-500"
              >
                <service.icon className="w-8 h-8 text-primary mb-6" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link to="/services">
              All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </SectionWrapper>

      {/* Portfolio */}
      <SectionWrapper>
        <SectionHeader
          eyebrow="Our Work"
          title="Latest Projects"
          description="A glimpse into our recent transformations across Nashik and beyond."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to="/portfolio" className="group block relative overflow-hidden rounded-sm">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">{project.category}</span>
                    <h3 className="font-display text-xl text-primary-foreground mt-1">{project.title}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button variant="outline" asChild>
            <Link to="/portfolio">
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="bg-surface">
        <SectionHeader
          eyebrow="Client Stories"
          title="What Our Clients Say"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-background p-8 rounded-sm border border-border"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic leading-relaxed mb-6">"{t.text}"</p>
              <p className="font-display text-lg font-semibold text-foreground">{t.name}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="bg-foreground text-background text-center">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
          Ready to Transform Your Space?
        </h2>
        <p className="text-background/70 text-lg max-w-xl mx-auto mb-10">
          Let's discuss your project. Book a free consultation and let us bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">Book a Consultation</Link>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="https://wa.me/919850879975" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </a>
          </Button>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default HomePage;

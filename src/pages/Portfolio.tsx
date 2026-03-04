import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const categories = ["All", "Residential", "Commercial", "Kitchen", "Bedroom", "Living Room"];

const projects = [
  { image: "/images/portfolio-residential.jpg", title: "Modern Villa Interior", category: "Residential", desc: "Complete interior transformation of a 3BHK villa in Nashik with contemporary design." },
  { image: "/images/portfolio-kitchen.jpg", title: "Modular Kitchen, Gangapur Road", category: "Kitchen", desc: "Sleek modular kitchen with Italian finish and smart storage solutions." },
  { image: "/images/portfolio-bedroom.jpg", title: "Master Bedroom Suite", category: "Bedroom", desc: "Serene master bedroom with custom headboard and ambient lighting." },
  { image: "/images/portfolio-office.jpg", title: "Tech Startup Office", category: "Commercial", desc: "Modern open-plan office designed for collaboration and productivity." },
  { image: "/images/portfolio-garden.jpg", title: "Terrace Garden Design", category: "Residential", desc: "Rooftop garden with seating area, planters, and ambient lighting." },
  { image: "/images/hero-living-room.jpg", title: "Luxury Living Room", category: "Living Room", desc: "Premium living room with designer furniture and cove lighting." },
  { image: "/images/portfolio-residential.jpg", title: "Apartment Renovation", category: "Residential", desc: "Complete renovation of a 2BHK apartment with modern aesthetics." },
  { image: "/images/portfolio-kitchen.jpg", title: "L-Shape Kitchen Design", category: "Kitchen", desc: "Space-efficient L-shape kitchen with breakfast counter." },
];

const PortfolioPage = () => {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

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
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Portfolio</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Our Work Speaks for Itself
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              Browse our collection of completed projects across residential, commercial, and specialty design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Gallery */}
      <SectionWrapper className="bg-surface">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.15em] rounded-sm border transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-sm">
                  <div className="aspect-[4/3]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-primary-foreground/70">
                        {project.category}
                      </span>
                      <h3 className="font-display text-xl text-primary-foreground mt-1">
                        {project.title}
                      </h3>
                      <p className="text-primary-foreground/70 text-sm mt-2">
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </SectionWrapper>
    </main>
  );
};

export default PortfolioPage;

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";
import { Eye, Heart, Leaf, Users } from "lucide-react";

const values = [
  { icon: Eye, title: "Attention to Detail", desc: "Every element is carefully considered to create cohesive, beautiful spaces." },
  { icon: Heart, title: "Client-Centric", desc: "Your vision drives our design process from the first sketch to final reveal." },
  { icon: Leaf, title: "Sustainability", desc: "We source eco-friendly materials and employ sustainable design practices." },
  { icon: Users, title: "Collaborative", desc: "We work alongside you, architects, and contractors for seamless execution." },
];

const AboutPage = () => {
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
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">About Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Every Space Tells a Story
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              We help you tell yours — through thoughtful design, quality craftsmanship, and a deep understanding of how spaces shape the way we live and work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <SectionWrapper className="bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeader
              eyebrow="Our Story"
              title="A Studio Rooted in Nashik"
              align="left"
            />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Tatwa Interior Design Studio was founded with a singular mission — to create interiors that are as functional as they are beautiful. Based in the heart of Nashik, Maharashtra, we bring together a passionate team of designers, architects, and craftsmen.
              </p>
              <p>
                Our name "Tatwa" reflects our philosophy — understanding the essence of each space and its inhabitants, then designing environments that resonate with their lifestyle, aspirations, and personality.
              </p>
              <p>
                From cozy apartments to modern offices, from modular kitchens to expansive gardens, we approach every project with the same dedication to excellence, innovation, and sustainability.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/portfolio-residential.jpg"
              alt="Tatwa Interior Design Studio workspace"
              className="w-full rounded-sm shadow-xl"
              loading="lazy"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* Philosophy */}
      <SectionWrapper>
        <SectionHeader
          eyebrow="Design Philosophy"
          title="Thoughtful. Functional. Stylish."
          description="We believe that great design goes beyond aesthetics. It's about creating spaces that enhance your daily life, reflect your personality, and stand the test of time."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-warm-light flex items-center justify-center">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{value.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Mission */}
      <SectionWrapper className="bg-warm-light">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Our Mission</span>
          <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl italic font-light text-foreground leading-relaxed">
            "Every space tells a story — we help you tell yours."
          </blockquote>
          <p className="mt-8 text-muted-foreground leading-relaxed">
            We are committed to delivering spaces that inspire, comfort, and function beautifully — while staying true to sustainable practices and the highest quality standards.
          </p>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default AboutPage;

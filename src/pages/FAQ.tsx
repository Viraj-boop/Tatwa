import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";

const faqs = [
  { q: "What services does Tatwa Interior Design Studio offer?", a: "We offer a comprehensive range of services including Residential Interiors, Modular Kitchen Design, Small Office Interiors, Garden & Outdoor Design, Full Turnkey Projects, and Interior Contracting & Execution." },
  { q: "How long does a typical interior design project take?", a: "Project timelines vary based on scope and complexity. A single room can take 2-4 weeks, while a full home renovation typically takes 6-12 weeks. We provide a detailed timeline during the initial consultation." },
  { q: "Do you provide 3D visualizations before starting the project?", a: "Yes! We provide detailed 3D visualizations and renders so you can see exactly how your space will look before any work begins. This helps us ensure you're completely satisfied with the design." },
  { q: "What is your pricing structure?", a: "Our pricing depends on the scope, materials, and complexity of the project. We provide transparent, detailed quotes after the initial consultation. There are no hidden costs — what we quote is what you pay." },
  { q: "Do you work only in Nashik?", a: "While we are based in Nashik, we do take up projects in surrounding areas. Please contact us to discuss your project location and we'll let you know if we can accommodate." },
  { q: "What materials and brands do you use?", a: "We work with premium, trusted brands for hardware, laminates, and fixtures. We source materials that offer the best balance of quality, durability, and aesthetics. All materials are discussed and approved by you before procurement." },
  { q: "Can I make changes during the project?", a: "We're flexible and accommodating. Minor changes can be made during execution. However, significant design changes after work has started may affect timeline and budget. We recommend finalizing the design during the visualization phase." },
  { q: "Do you offer post-completion support?", a: "Absolutely. We provide warranty on our workmanship and are always available for any post-completion queries or maintenance needs. Your satisfaction is our priority." },
  { q: "How do I get started?", a: "Simply reach out to us via phone, WhatsApp, or our contact form. We'll schedule an initial consultation to understand your requirements, visit the site, and provide a design proposal and quote." },
];

const FAQItem = ({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) => (
  <div className="border-b border-border">
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-6 text-left gap-4"
    >
      <span className="font-display text-lg font-medium text-foreground">{q}</span>
      <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-muted-foreground leading-relaxed pb-6">{a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">FAQ</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              Everything you need to know about working with Tatwa Interior Design Studio.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper className="bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Questions & Answers"
            title="We're Here to Help"
          />
          <div>
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default FAQPage;

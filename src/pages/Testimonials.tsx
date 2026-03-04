import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeader from "@/components/SectionHeader";

const testimonials = [
  { name: "Priya Sharma", location: "Nashik", text: "Tatwa transformed our 3BHK apartment into a dream home. The attention to detail in every room is remarkable. From the modular kitchen to the master bedroom, everything is perfect.", rating: 5, project: "3BHK Apartment" },
  { name: "Rajesh Patil", location: "Gangapur Road", text: "We hired Tatwa for our modular kitchen and they exceeded all expectations. The design is not only beautiful but incredibly functional. Best decision we made for our home.", rating: 5, project: "Modular Kitchen" },
  { name: "Anita Deshmukh", location: "Indira Nagar", text: "From concept to execution, Tatwa delivered a stunning office space on time and within budget. Our employees love the new workspace. Highly professional team.", rating: 5, project: "Office Interior" },
  { name: "Vikram Joshi", location: "Panchavati", text: "The garden and terrace design by Tatwa has become the centerpiece of our home. The outdoor seating area is perfect for our family gatherings. Truly exceptional work.", rating: 5, project: "Garden Design" },
  { name: "Sneha Kulkarni", location: "College Road", text: "Tatwa handled our complete home renovation as a turnkey project. They managed everything seamlessly — from design to procurement to execution. Zero stress for us.", rating: 5, project: "Turnkey Renovation" },
  { name: "Amit Wagh", location: "Nashik Road", text: "The living room design by Tatwa is elegant and timeless. They understood our style perfectly and created a space that feels luxurious yet welcoming. Thank you, team Tatwa!", rating: 5, project: "Living Room" },
];

const TestimonialsPage = () => {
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
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Testimonials</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Stories From Our Clients
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              Don't just take our word for it — hear what our clients have to say about their experience with Tatwa.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper className="bg-surface">
        <SectionHeader
          eyebrow="Reviews"
          title="Trusted by Homeowners Across Nashik"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background p-8 rounded-sm border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic leading-relaxed mb-6">"{t.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-display text-lg font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.project} • {t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </main>
  );
};

export default TestimonialsPage;

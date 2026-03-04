import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageSquare, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionWrapper from "@/components/SectionWrapper";
import { useToast } from "@/hooks/use-toast";

const projectTypes = [
  "Residential Interior",
  "Modular Kitchen",
  "Office Interior",
  "Garden & Outdoor",
  "Turnkey Project",
  "Interior Contracting",
  "Other",
];

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", projectType: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast({ title: "Please fill in required fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
      setForm({ name: "", email: "", phone: "", projectType: "", message: "" });
      setSubmitting(false);
    }, 1000);
  };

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
            <span className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Contact</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-background font-semibold leading-tight mb-6">
              Let's Start a Conversation
            </h1>
            <p className="text-background/70 text-lg leading-relaxed">
              Ready to transform your space? Reach out and let's discuss your project.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper className="bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold mb-6">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Address</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-1">
                      Dnyaneshwar Nagar, Pathardi Phata, Wadala Pathardi Road, Indira Nagar, Nashik-422009, Maharashtra, India
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Phone / WhatsApp</p>
                    <a href="tel:+919850879975" className="text-muted-foreground text-sm hover:text-primary transition-colors mt-1 block">
                      +91 98508 79975
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Working Hours</p>
                    <p className="text-muted-foreground text-sm mt-1">Daily 09:00 AM – 07:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button variant="default" asChild>
                <a href="tel:+919850879975">
                  <Phone className="w-4 h-4" />
                  Call Us Now
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://wa.me/919850879975?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20interior%20design%20project." target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </Button>
              <Button variant="warm" asChild>
                <a href="mailto:info@tatwainteriors.com">
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-background p-8 rounded-sm border border-border space-y-6">
              <h3 className="font-display text-xl font-semibold mb-2">Send Us a Message</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-2 block">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your full name"
                    maxLength={100}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-2 block">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="your@email.com"
                    maxLength={255}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-2 block">Phone *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                    placeholder="+91 XXXXX XXXXX"
                    maxLength={15}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-2 block">Project Type</label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select a type</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.1em] text-muted-foreground mb-2 block">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border rounded-sm text-sm text-foreground focus:outline-none focus:border-primary transition-colors h-32 resize-none"
                  placeholder="Tell us about your project..."
                  maxLength={1000}
                  required
                />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={submitting} className="w-full">
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
};

export default ContactPage;

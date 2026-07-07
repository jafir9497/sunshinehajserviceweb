import { motion } from 'framer-motion';
import { Map, BookOpen, FileText, Plane } from 'lucide-react';

const services = [
  {
    icon: Map,
    title: "Haj & Umrah Services",
    desc: "Complete end-to-end guidance and arrangements for your sacred pilgrimage with utmost care and spiritual focus.",
  },
  {
    icon: BookOpen,
    title: "Passport Services",
    desc: "Hassle-free passport assistance for new applications, renewals, and corrections to ensure smooth travel.",
  },
  {
    icon: FileText,
    title: "Document Attestation",
    desc: "Reliable document attestation and legalizations from various embassies and government departments.",
  },
  {
    icon: Plane,
    title: "Ticketing & Visa",
    desc: "Quick visa processing and best-in-class airline ticketing customized for your comfort and schedule.",
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Comprehensive Services for a Worry-Free Journey</h2>
          <p className="text-foreground/70 text-lg">We handle the logistics so you can focus entirely on your spiritual devotion.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-card border border-border p-8 rounded-sm hover:border-primary/50 transition-colors group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">{service.title}</h3>
              <p className="text-foreground/70 leading-relaxed text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

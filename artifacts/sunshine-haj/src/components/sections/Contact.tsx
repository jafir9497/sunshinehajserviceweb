import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Begin Your Journey With Us</h2>
            <p className="text-foreground/70 text-lg mb-10">
              Reach out to us to discuss your plans, inquire about packages, or seek guidance. We are here to serve you at every step.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Head Office</h4>
                  <p className="text-foreground/70">No. R/301-3, Vallal Seethakathi Salai (Main Road),<br />Kilakarai, Tamil Nadu, India, 623517</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Phone Numbers</h4>
                  <p className="text-foreground/70">India: +91 73394 60052 / 04567 - 245288</p>
                  <p className="text-foreground/70">Saudi Arabia: +966 5566 91980</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-1">Email Address</h4>
                  <p className="text-foreground/70">info@sunshinehajservice.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card border border-border p-8 md:p-10 rounded-sm shadow-sm"
          >
            <h3 className="text-2xl font-serif font-bold mb-6">Send an Inquiry</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-medium text-foreground/70">Full Name</label>
                  <input type="text" className="w-full bg-transparent border border-border rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-medium text-foreground/70">Phone Number</label>
                  <input type="tel" className="w-full bg-transparent border border-border rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Enter your phone" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-medium text-foreground/70">Email Address</label>
                <input type="email" className="w-full bg-transparent border border-border rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Enter your email" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-medium text-foreground/70">Service of Interest</label>
                <select className="w-full bg-transparent border border-border rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option>Haj Package</option>
                  <option>Umrah Package</option>
                  <option>Passport Service</option>
                  <option>Document Attestation</option>
                  <option>Ticketing & Visa</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-medium text-foreground/70">Message</label>
                <textarea rows={4} className="w-full bg-transparent border border-border rounded-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How can we assist you?"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-primary-foreground py-4 rounded-sm font-medium uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors mt-2">
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

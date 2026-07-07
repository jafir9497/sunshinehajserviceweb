import { motion } from 'framer-motion';
import { CheckCircle2, Home, Utensils, HeartHandshake, MapPin, FastForward, ShieldCheck } from 'lucide-react';

const reasons = [
  { icon: Home, title: "Nearest & Best Accommodation", desc: "Stay in top-tier hotels situated close to the Haram in both Makkah and Madinah for easy access." },
  { icon: Utensils, title: "Authentic Tamilnadu Food", desc: "Enjoy comforting, home-style Tamil food prepared by expert chefs to keep you nourished and healthy." },
  { icon: HeartHandshake, title: "Proper Alim Guidance", desc: "Personalized guidance throughout the journey by our owner Al Haj M.S. Nowsath as your dedicated Alim." },
  { icon: MapPin, title: "Local Ziyarath", desc: "Guided visits to important Islamic historical sites with detailed explanations and historical context." },
  { icon: FastForward, title: "Quick Visa & Best Airlines", desc: "Seamless and expedited visa processing along with premium airline bookings for maximum comfort." },
  { icon: ShieldCheck, title: "Best Curated Packages", desc: "Thoughtfully designed packages that balance comfort, spirituality, and affordability." },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-secondary text-white relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">The Sunshine Difference</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Why Trust Us With Your Pilgrimage?</h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                For over three decades, we have refined our services to ensure that every Haji experiences profound spiritual peace without any logistical worries.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors uppercase tracking-widest text-sm font-medium"
              >
                Inquire Now <CheckCircle2 className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 mt-1">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold mb-2">{reason.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Our Leadership</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-8">Guided by Faith & Experience</h2>
            
            <div className="bg-card border border-border p-10 md:p-14 rounded-sm shadow-sm relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary rounded-full flex items-center justify-center border-4 border-background">
                <span className="text-primary-foreground font-serif text-3xl font-bold translate-y-1">"</span>
              </div>
              
              <p className="text-xl md:text-2xl font-serif text-foreground/80 leading-relaxed italic mb-8">
                "Our mission is not just to organize a trip, but to stand beside you as a companion on the most important spiritual journey of your life. Every detail is handled with reverence, ensuring your complete focus remains on Allah."
              </p>
              
              <div>
                <h3 className="text-xl font-bold font-sans text-foreground">Al Haj M.S. Nowsath</h3>
                <p className="text-primary uppercase tracking-widest text-xs mt-1 font-medium">Proprietor & Chief Guide</p>
              </div>
            </div>
            
            <p className="mt-10 text-foreground/70 leading-relaxed text-lg">
              With over 30 years of deep-rooted experience in Haj and Umrah services, Al Haj M.S. Nowsath personally leads groups as a proper Alim. His hands-on guidance ensures that all rituals are performed authentically and seamlessly, offering immense peace of mind to the pilgrims.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

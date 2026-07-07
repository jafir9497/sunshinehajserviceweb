import { motion } from 'framer-motion';

export function PackagesCTA() {
  return (
    <section id="packages" className="py-24 bg-muted relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="bg-secondary rounded-sm overflow-hidden flex flex-col md:flex-row items-center shadow-xl">
          <div className="p-10 md:p-16 lg:w-1/2 flex flex-col justify-center">
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">Upcoming Departures</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Discover Our Premium Haj & Umrah Packages</h2>
            <p className="text-white/80 leading-relaxed mb-8">
              We offer thoughtfully crafted packages ranging from economy to VIP, tailored to meet your specific needs. Experience supreme comfort, proximity to the Harams, and exquisite Tamil food on your holy journey.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-sm font-medium hover:bg-primary/90 transition-all uppercase tracking-widest text-sm"
              >
                Request Itinerary
              </a>
              <a
                href="tel:+917339460052"
                className="px-8 py-3 border border-white/20 text-white rounded-sm font-medium hover:bg-white/10 transition-all uppercase tracking-widest text-sm"
              >
                Call Us Now
              </a>
            </div>
          </div>
          <div
            className="lg:w-1/2 h-64 md:h-auto min-h-[400px] flex items-center justify-center p-8 relative overflow-hidden"
            style={{ background: 'radial-gradient(ellipse at 60% 40%, hsl(42 90% 28%) 0%, hsl(220 55% 10%) 55%, hsl(0 0% 4%) 100%)' }}
          >
            {/* Decorative golden circles */}
            <div className="absolute w-72 h-72 rounded-full border border-yellow-500/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute w-48 h-48 rounded-full border border-yellow-400/30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10 border border-white/20 p-8 text-center bg-black/40 backdrop-blur-sm rounded-sm">
              <div className="w-2 h-8 bg-primary mx-auto mb-4" />
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Haj & Umrah Bookings Open</h3>
              <p className="text-primary uppercase tracking-widest text-xs font-medium mb-4">Limited Seats Available</p>
              <p className="text-white/60 text-sm">Contact us today for the best packages</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

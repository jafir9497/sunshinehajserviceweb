import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function Counter({ end, suffix = "", title }: { end: number, suffix?: string, title: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number | null = null;
      const duration = 2000;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm uppercase tracking-widest text-foreground/70 font-medium">
        {title}
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <section className="py-20 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          <Counter end={30} suffix="+" title="Years Experience" />
          <Counter end={100} suffix="K+" title="Pilgrims Served" />
          <Counter end={4} suffix="" title="Core Services" />
          <Counter end={100} suffix="%" title="Commitment" />
        </div>
      </div>
    </section>
  );
}

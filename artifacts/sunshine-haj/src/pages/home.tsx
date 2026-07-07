import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { StatsBar } from '@/components/sections/StatsBar';
import { About } from '@/components/sections/About';
import { PackagesCTA } from '@/components/sections/PackagesCTA';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 selection:text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <StatsBar />
        <About />
        <PackagesCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import logo from '@assets/SSLogo_1783449551941.png';

export function Footer() {
  return (
    <footer className="bg-secondary pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6 inline-flex">
              <div className="relative w-12 h-12 bg-white rounded-full overflow-hidden border border-primary/30 flex items-center justify-center shadow">
                <img src={logo} alt="Trichy Sunshine Haj Service Logo" className="w-10 h-10 object-contain" />
              </div>
              <div className="flex flex-col text-white">
                <span className="font-serif font-bold text-lg leading-tight">Trichy Sunshine</span>
                <span className="text-xs text-primary tracking-widest uppercase">Haj Service</span>
              </div>
            </a>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed">
              Your trusted companion for Haj and Umrah. Guided by faith, powered by 30+ years of experience, serving over 100,000 pilgrims across Tamil Nadu.
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Why Us', 'About', 'Packages', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-white/60 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>Haj & Umrah Services</li>
              <li>Passport Services</li>
              <li>Document Attestation</li>
              <li>Ticketing & Visa</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Trichy Sunshine Haj Service. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-white/40 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

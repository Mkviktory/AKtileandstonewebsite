import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Logo from '@/components/Logo';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-basalt/95 backdrop-blur-md shadow-lg shadow-black/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a href="#home" aria-label="AK Tile and Stone home" className="flex items-center gap-2 group">
            <Logo />
          </a>

          <ul className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-fog/80 hover:text-ochre transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-ochre transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+17208393156" className="flex items-center gap-2 text-sm text-fog/80 hover:text-ochre transition-colors">
              <Phone size={15} />
              <span>(720) 839-3156</span>
            </a>
            <a
              href="#quote"
              className="px-5 py-2.5 bg-ochre text-basalt font-semibold text-sm tracking-wide hover:bg-ochre/85 transition-all duration-300"
            >
              Free Estimate
            </a>
          </div>

          <button
            className="lg:hidden text-fog p-1"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </nav>
      </header>

      {/* Slab navigation overlay */}
      <div
        className={`fixed inset-0 z-[70] bg-basalt transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6">
          <Logo />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-fog p-1">
            <X size={30} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 mt-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl sm:text-4xl font-bold text-fog/90 hover:text-ochre transition-colors duration-300 py-3"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-8 px-8 py-4 bg-ochre text-basalt font-display font-bold text-sm tracking-widest uppercase"
          >
            Get a Free Estimate
          </a>
          <a href="tel:+17208393156" className="mt-6 flex items-center gap-2 text-fog/70">
            <Phone size={16} /> (720) 839-3156
          </a>
        </div>
      </div>
    </>
  );
}
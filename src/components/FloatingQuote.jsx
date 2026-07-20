import { useEffect, useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';

export default function FloatingQuote() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating spirit-level style quote button */}
      <a
        href="#quote"
        className={`hidden sm:flex fixed bottom-8 right-8 z-40 items-center justify-center w-14 h-14 bg-ochre text-basalt rounded-full shadow-2xl shadow-ochre/30 transition-all duration-500 hover:scale-110 group ${
          show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
        aria-label="Get a quote"
      >
        <span className="absolute inset-0 rounded-full border-2 border-ochre animate-ping opacity-20" />
        <ArrowRight size={22} className="group-hover:translate-x-0.5 transition-transform" />
      </a>

      {/* Mobile sticky call bar */}
      <div className={`sm:hidden fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-full'}`}>
        <a href="tel:+17208393156" className="flex items-center justify-center gap-2 py-4 bg-basalt text-fog font-display text-xs uppercase tracking-widest">
          <Phone size={16} /> Call Now
        </a>
        <a href="#quote" className="flex items-center justify-center gap-2 py-4 bg-ochre text-basalt font-display text-xs uppercase tracking-widest font-bold">
          Free Estimate <ArrowRight size={15} />
        </a>
      </div>
    </>
  );
}
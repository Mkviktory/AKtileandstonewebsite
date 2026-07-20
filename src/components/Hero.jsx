import { ArrowRight, ChevronDown } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/177233a8f_IMG_3886.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-basalt">
      {/* Background image with parallax-feel fixed attachment */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Book-matched marble feature wall in a modern Colorado mountain home installed by AK Tile and Stone"
          className="w-full h-full object-cover opacity-60"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-basalt via-basalt/70 to-basalt/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-basalt via-transparent to-basalt/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 min-h-screen flex flex-col justify-center pt-24 pb-16">
        <div className="max-w-3xl">
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-ochre mb-6 animate-fade-in">
            Colorado Craftsmen Since 2006
          </p>
          <h1 className="font-display font-bold text-fog leading-[0.98] text-[9.5vw] sm:text-6xl lg:text-[5rem] mb-7 animate-fade-up">
            PREMIUM<br />
            TILE, STONE<br />
            <span className="text-ochre">&amp;</span> COUNTERTOP
          </h1>
          <p className="text-fog/75 text-lg sm:text-xl max-w-2xl leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.15s', animationFillMode: 'both' }}>
            Bathrooms, kitchens, fireplaces, backsplashes, showers, flooring, and custom stone work
            throughout Colorado. Precision craftsmanship that lasts a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <a
              href="#quote"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-ochre text-basalt font-display font-bold text-sm tracking-widest uppercase hover:bg-ochre/85 transition-all duration-300"
            >
              Get a Free Estimate
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-fog/30 text-fog font-display font-bold text-sm tracking-widest uppercase hover:border-ochre hover:text-ochre transition-all duration-300"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-fog/50 hover:text-ochre transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
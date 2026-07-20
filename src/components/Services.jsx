import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { Grid3x3, Bath, ShowerHead, LayoutGrid, Square, Flame, RectangleHorizontal, Mountain } from 'lucide-react';

// Best real photos for each service card
const P = {
  marbleShower:   'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/2773973fe_IMG_3478.jpg',
  tubSubway:      'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/00111603d_IMG_0178.jpg',
  verticalShower: 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/72f05c519_IMG_3412.jpg',
  greenShower:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/ffab7bb94_IMG_0942.jpg',
  darkKitchen:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/5de557e68_IMG_3454.jpg',
  greyFloor:      'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/3df62400c_IMG_3405.jpg',
  fireplace:      'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/ecefbed20_IMG_3481.jpg',
  luxKitchen:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/b93bba844_IMG_1953.jpg',
  blackVanity:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/cf1e74b01_IMG_1241.jpg',
  nicheDetail:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/a2da0946a_IMG_0952.jpg',
  doubleVanity:   'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/dbf3323b8_IMG_1616.jpg',
  laundry:        'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/1f8794918_IMG_4187.jpg',
};

const SERVICES = [
  { name: 'Tile Installation',     desc: 'Precision-laid ceramic, porcelain, and natural stone tile for any surface.', icon: 'Grid3x3',          size: 'lg', img: P.marbleShower },
  { name: 'Bathroom Remodels',     desc: 'Full bathroom transformations from floor to ceiling with flawless finishes.', icon: 'Bath',             size: 'md', img: P.tubSubway },
  { name: 'Custom Showers',        desc: 'Curbless, steam, and walk-in showers with linear drains and built-in niches.', icon: 'ShowerHead',     size: 'md', img: P.greenShower },
  { name: 'Kitchen Backsplashes',  desc: 'Herringbone, subway, and slab backsplashes that elevate your kitchen.', icon: 'LayoutGrid',           size: 'sm', img: P.darkKitchen },
  { name: 'Flooring',              desc: 'Large-format and wide-plank tile flooring installed seamlessly.', icon: 'Square',                     size: 'sm', img: P.laundry },
  { name: 'Countertops',           desc: 'Quartz, granite, and marble countertops with waterfall edges.', icon: 'RectangleHorizontal',          size: 'md', img: P.luxKitchen },
  { name: 'Stone Installation',    desc: 'Natural stone feature walls, veneers, and custom architectural elements.', icon: 'Mountain',           size: 'lg', img: P.blackVanity },
];

const ICONS = { Grid3x3, Bath, ShowerHead, LayoutGrid, Square, Flame, RectangleHorizontal, Mountain };

export default function Services() {
  const { ref, inView } = useReveal();
  return (
    <section id="services" className="relative bg-basalt py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={ref} className={`max-w-2xl mb-14 reveal ${inView ? 'in-view' : ''}`}>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">The Material Matrix</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-5">
            Services Rooted in Precision
          </h2>
          <p className="text-fog/70 text-lg">
            Every project is a study in material, pattern, and permanence. Tap any surface to start your estimate.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[minmax(180px,auto)]">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            const span = service.size === 'lg' ? 'sm:col-span-2 sm:row-span-2' : service.size === 'md' ? 'sm:col-span-2' : '';
            return (
              <a
                href="#quote"
                key={service.name}
                className={`group relative block overflow-hidden border border-white/10 hover:border-ochre/60 transition-colors duration-500 ${span}`}
                aria-label={`${service.name} — request an estimate`}
              >
                <img
                  src={service.img}
                  alt={`${service.name} by AK Tile and Stone`}
                  className="absolute inset-0 w-full h-full object-cover opacity-25 grayscale group-hover:opacity-70 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/85 to-basalt/40" />
                <div className="relative h-full p-5 sm:p-6 flex flex-col justify-between min-h-[180px]">
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm text-ochre ring-1 ring-white/15 group-hover:bg-ochre group-hover:text-basalt group-hover:ring-ochre transition-all duration-500">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <ArrowUpRight size={18} className="text-fog/40 group-hover:text-ochre group-hover:rotate-12 transition-all duration-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-fog text-base sm:text-lg leading-tight mb-2">{service.name}</h3>
                    <p className="text-fog/85 text-sm leading-relaxed mb-3">{service.desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-display uppercase tracking-widest text-ochre">
                      Learn More <ArrowUpRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

// Best real project photos — curated, no stock/generated
const P = {
  blackVanity:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/cf1e74b01_IMG_1241.jpg',
  luxKitchen:      'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/b93bba844_IMG_1953.jpg',
  blackSlab:       'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/0eff763a3_IMG_1955.jpg',
  whiteKitchen:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/177233a8f_IMG_3886.jpg',
  greenMarble:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/c4a7156ae_IMG_3990.jpg',
  fireplace:       'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/ecefbed20_IMG_3481.jpg',
  verticalShower:  'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/72f05c519_IMG_3412.jpg',
  marbleWalkin:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/01e41a4d0_IMG_4242.jpg',
  laundry:         'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/1f8794918_IMG_4187.jpg',
  doubleVanity:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/dbf3323b8_IMG_1616.jpg',
  tubSubway:       'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/00111603d_IMG_0178.jpg',
  greenShower:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/ffab7bb94_IMG_0942.jpg',
  nicheDetail:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/a2da0946a_IMG_0952.jpg',
  greyFloor:       'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/27ccecbeb_IMG_1053.jpg',
  gunmetalVanity:  'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/3df62400c_IMG_3405.jpg',
  darkKitchen:     'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/5de557e68_IMG_3454.jpg',
  herringboneNiche:'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/17503689d_IMG_3470.jpg',
  marbleShower:    'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/2773973fe_IMG_3478.jpg',
};

const PROJECTS = [
  {
    img: P.whiteKitchen, cat: 'Kitchens', title: 'Full White Kitchen Remodel',
    specs: [
      ['Material', 'Marble Slab'],
      ['Layout', 'Continuous Vein-Match'],
      ['Format', 'Full-Height Slab'],
      ['Scope', 'Countertop + Backsplash'],
    ],
  },
  {
    img: P.luxKitchen, cat: 'Kitchens', title: 'Black Marble Waterfall Island',
    specs: [
      ['Material', 'Black Marble'],
      ['Layout', 'Waterfall Edge'],
      ['Format', 'Slab'],
      ['Scope', 'Kitchen Island'],
    ],
  },
  {
    img: P.darkKitchen, cat: 'Kitchens', title: 'Dark 3D Hex Backsplash',
    specs: [
      ['Material', 'Charcoal 3D Tile'],
      ['Layout', 'Geometric Hex'],
      ['Format', 'Mosaic'],
      ['Scope', 'Kitchen Backsplash'],
    ],
  },
  {
    img: P.greenShower, cat: 'Showers', title: 'Green Ceramic Tile Shower',
    specs: [
      ['Material', 'Forest-Green Ceramic Subway'],
      ['Layout', 'Two-Tone Banded'],
      ['Format', 'Subway'],
      ['Scope', 'Shower Surround'],
    ],
  },
  {
    img: P.tubSubway, cat: 'Bathrooms', title: 'Subway Tub Surround',
    specs: [
      ['Material', 'Grey Subway'],
      ['Layout', 'Herringbone Niche'],
      ['Format', 'Subway'],
      ['Scope', 'Tub Surround'],
    ],
  },
  {
    img: P.blackVanity, cat: 'Bathrooms', title: 'Black Soapstone Vanity Top',
    specs: [
      ['Material', 'Black Soapstone'],
      ['Layout', 'Standard'],
      ['Format', 'Slab'],
      ['Scope', 'Vanity Countertop'],
    ],
  },
  {
    img: P.gunmetalVanity, cat: 'Bathrooms', title: 'Herringbone Vanity Surround',
    specs: [
      ['Material', 'Gunmetal Porcelain'],
      ['Layout', 'Herringbone Arc'],
      ['Format', 'Large Format'],
      ['Scope', 'Vanity Feature Wall'],
    ],
  },

];

const CATEGORIES = ['All', 'Kitchens', 'Showers', 'Bathrooms'];

export default function Portfolio() {
  const { ref, inView } = useReveal();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  const close = useCallback(() => setLightbox(null), []);
  const open = useCallback((project) => {
    setLightbox(project);
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'view_project', { project_title: project.title });
    }
  }, []);
  const next = useCallback(() => {
    setLightbox((cur) => {
      if (cur === null) return cur;
      const idx = filtered.findIndex((p) => p.title === cur.title);
      return filtered[(idx + 1) % filtered.length];
    });
  }, [filtered]);
  const prev = useCallback(() => {
    setLightbox((cur) => {
      if (cur === null) return cur;
      const idx = filtered.findIndex((p) => p.title === cur.title);
      return filtered[(idx - 1 + filtered.length) % filtered.length];
    });
  }, [filtered]);

  return (
    <section id="portfolio" className="bg-basalt py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div ref={ref} className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 reveal ${inView ? 'in-view' : ''}`}>
          <div className="max-w-2xl">
            <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">Selected Work</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
              Built in Colorado
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-display uppercase tracking-widest transition-all duration-300 ${
                  filter === cat
                    ? 'bg-ochre text-basalt'
                    : 'border border-white/15 text-fog/60 hover:border-ochre hover:text-ochre'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filtered.map((project, i) => (
            <button
              key={`${project.title}-${i}`}
              onClick={() => open(project)}
              className={`group relative overflow-hidden bg-basalt ${
                i % 5 === 0 ? 'sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto' : 'aspect-square'
              }`}
            >
              <img
                src={project.img}
                alt={`${project.title} — ${project.specs[0][1]} by AK Tile and Stone`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-basalt/90 via-basalt/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-xs font-display uppercase tracking-widest text-ochre mb-1">{project.cat}</p>
                <h3 className="font-display font-bold text-fog text-base sm:text-lg leading-tight">{project.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-basalt/60 text-fog opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ZoomIn size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[80] bg-basalt/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={close}>
          <button className="absolute top-5 right-5 text-fog/70 hover:text-ochre transition-colors p-2" onClick={close} aria-label="Close">
            <X size={28} />
          </button>
          <button className="absolute left-3 sm:left-8 text-fog/70 hover:text-ochre transition-colors p-2" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
            <ChevronLeft size={32} />
          </button>
          <button className="absolute right-3 sm:right-8 text-fog/70 hover:text-ochre transition-colors p-2" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
            <ChevronRight size={32} />
          </button>
          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.title} className="w-full max-h-[75vh] object-contain" />
            <figcaption className="mt-6">
              <p className="text-xs font-display uppercase tracking-widest text-ochre mb-1 text-center">{lightbox.cat}</p>
              <h3 className="font-display font-bold text-fog text-xl text-center">{lightbox.title}</h3>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
import { Check, X } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const MARBLE = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/30c21f055_generated_image.png';
const PORCELAIN = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/cd4a3ce41_generated_image.png';
const QUARTZ = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/d0ba539d2_generated_image.png';
const GRANITE = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/87e9e4ee2_generated_image.png';
const SLATE = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/03f680612_generated_image.png';
const LIMESTONE = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/a562922c5_generated_image.png';

const MATERIALS = [
  {
    name: 'Marble', img: MARBLE,
    pros: ['Timeless elegance', 'Unique natural veining', 'Heat resistant', 'Increases resale value'],
    cons: ['Porous — needs sealing', 'Etches with acids', 'Higher maintenance'],
  },
  {
    name: 'Porcelain', img: PORCELAIN,
    pros: ['Highly durable & dense', 'Low maintenance', 'Water & stain resistant', 'Large-format options'],
    cons: ['Harder to cut on-site', 'Limited natural variation', 'Edges can chip'],
  },
  {
    name: 'Quartz', img: QUARTZ,
    pros: ['Non-porous — no sealing', 'Stain & bacteria resistant', 'Consistent color', 'Wide color range'],
    cons: ['Not heatproof', 'UV sensitive outdoors'],
  },
  {
    name: 'Granite', img: GRANITE,
    pros: ['Natural & one-of-a-kind', 'Heat & scratch resistant', 'Long lifespan', 'Adds resale value'],
    cons: ['Porous — needs sealing', 'Heavy — needs support'],
  },
  {
    name: 'Slate', img: SLATE,
    pros: ['Natural cleft texture', 'Slip resistant', 'Heat tolerant', 'Rich dark tones'],
    cons: ['Can flake & spall', 'Uneven surface', 'Limited color range'],
  },
  {
    name: 'Limestone', img: LIMESTONE,
    pros: ['Warm earthy tones', 'Soft natural look', 'Great for floors', 'Ages beautifully'],
    cons: ['Porous & sensitive', 'Etches with acid', 'Needs regular sealing'],
  },
];

export default function MaterialGuides() {
  const { ref, inView } = useReveal();
  return (
    <section id="materials" className="bg-basalt border-t border-white/5 py-24 sm:py-32">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="max-w-2xl mb-14">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">Material Guides</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-5">
            Choose With Confidence
          </h2>
          <p className="text-fog/70 text-lg">
            Every material has its strengths. Here's an honest look at the options we install — so you can
            choose what fits your space, lifestyle, and budget.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {MATERIALS.map((m) => (
            <div key={m.name} className="bg-surface border border-white/10 overflow-hidden flex flex-col group hover:border-ochre/40 transition-colors duration-500">
              <div className="relative h-28 sm:h-32 overflow-hidden">
                <img
                  src={m.img}
                  alt={`${m.name} — material guide from AK Tile and Stone`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-[10px] font-display uppercase tracking-widest text-ochre mb-1">Material Guide</p>
                  <h3 className="font-display font-bold text-fog text-lg leading-none">{m.name}</h3>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-x divide-white/10 flex-1">
                <div className="p-4">
                  <p className="text-[10px] font-display uppercase tracking-widest text-ochre mb-3">Advantages</p>
                  <ul className="space-y-2.5">
                    {m.pros.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-fog/85 leading-snug">
                        <Check size={15} className="text-ochre shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-display uppercase tracking-widest text-fog/50 mb-3">Considerations</p>
                  <ul className="space-y-2.5">
                    {m.cons.map((c) => (
                      <li key={c} className="flex gap-2 text-sm text-fog/70 leading-snug">
                        <X size={15} className="text-slateStone shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
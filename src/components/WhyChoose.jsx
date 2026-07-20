import { Check } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const REASONS = [
  { title: 'Experienced Craftsmanship', desc: 'Over 15 years honing the art of tile and stone installation.' },
  { title: 'High-Quality Materials', desc: 'We source premium tile, stone, and slab from trusted suppliers.' },
  { title: 'Honest Communication', desc: 'Clear timelines, transparent pricing, and no surprises.' },
  { title: 'Free Estimates', desc: 'Detailed, no-obligation estimates for every project.' },
  { title: 'Attention to Detail', desc: 'Millimeter-precision layouts and flawless grout lines.' },
  { title: 'Reliable Scheduling', desc: 'We show up when we say we will, every time.' },
  { title: 'Customer Satisfaction', desc: 'Our reputation is built on referrals and repeat clients.' },
];

export default function WhyChoose() {
  const { ref, inView } = useReveal();
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">Why Choose Us</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
            The Standard for Colorado Craft
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {REASONS.map((reason) => (
            <div key={reason.title} className="bg-white/5 p-7 group hover:bg-white/10 transition-colors duration-300">
              <div className="w-10 h-10 flex items-center justify-center bg-ochre/15 text-ochre mb-5 group-hover:bg-ochre group-hover:text-basalt transition-all duration-300">
                <Check size={18} strokeWidth={2.5} />
              </div>
              <h3 className="font-display font-bold text-fog text-base mb-2 leading-tight">{reason.title}</h3>
              <p className="text-fog/60 text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
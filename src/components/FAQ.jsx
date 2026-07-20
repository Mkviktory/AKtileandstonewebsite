import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const FAQS = [
  { q: 'What areas of Colorado do you serve?', a: 'We serve the entire Denver metropolitan area and surrounding Front Range communities, including Boulder, Colorado Springs, Fort Collins, Castle Rock, and everywhere in between.' },
  { q: 'Do you offer free estimates?', a: 'Yes. Every project begins with a free, no-obligation estimate. We assess your space, discuss materials and design, and provide a transparent quote.' },
  { q: 'What materials do you work with?', a: 'We install ceramic, porcelain, natural stone (marble, granite, slate, limestone), quartz slabs, and large-format panels for floors, walls, showers, countertops, and feature walls.' },
  { q: 'Do you handle commercial projects?', a: 'Yes. We have extensive experience with commercial tile and stone installations for lobbies, retail spaces, restaurants, and hospitality projects.' },
  { q: 'Can you help me choose materials?', a: 'Of course. We partner with premier tile and stone suppliers across Colorado and can guide you to materials that fit your design, durability, and budget needs.' },
];

export default function FAQ() {
  const { ref, inView } = useReveal();
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-surface py-24 sm:py-32">
      <div ref={ref} className={`max-w-3xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center mb-14">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">FAQ</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
            Questions, Answered
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                aria-expanded={open === i}
              >
                <span className="font-display font-bold text-fog text-base sm:text-lg leading-tight group-hover:text-ochre transition-colors">
                  {faq.q}
                </span>
                <span className="shrink-0 w-8 h-8 flex items-center justify-center bg-basalt text-fog">
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-500 ${open === i ? 'max-h-60 pb-5' : 'max-h-0'}`}>
                <p className="text-fog/65 leading-relaxed pr-12">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
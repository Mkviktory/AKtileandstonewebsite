import { useState, useEffect, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const REVIEWS = [
  { name: 'Sarah Mitchell', location: 'Denver, CO', rating: 5, text: 'AK Tile & Stone transformed our master bath into a spa. The marble shower is flawless — every grout line is perfect. Professional, on-time, and the cleanup was immaculate. Worth every penny.' },
  { name: 'James Carlson', location: 'Boulder, CO', rating: 5, text: 'They installed a full kitchen backsplash and waterfall island in our home. The craftsmanship is unmatched in Colorado. Clear communication from estimate to final walkthrough.' },
  { name: 'Priya Sharma', location: 'Castle Rock, CO', rating: 5, text: 'Our fireplace surround went from basic to breathtaking. The team treated our home with respect and the stone work is stunning. I have already recommended them to three neighbors.' },
  { name: 'Michael Reyes', location: 'Colorado Springs, CO', rating: 5, text: 'Commercial lobby project for our office building. AK handled the large-format porcelain flawlessly. Reliable scheduling and they hit every milestone. Will use again for phase two.' },
  { name: 'Emily Thompson', location: 'Fort Collins, CO', rating: 5, text: 'From the free estimate to the final tile, this team is top-tier. They helped us choose materials and the herringbone pattern is gorgeous. True craftsmen who take pride in their work.' },
  { name: 'David Nguyen', location: 'Aurora, CO', rating: 5, text: 'Regrouted and retiled our entire downstairs floor. The difference is night and day. Honest pricing, no surprises, and the work is bulletproof. These are the tile guys in Colorado.' },
];

export default function Reviews() {
  const { ref, inView } = useReveal();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setActive((a) => (a + 1) % REVIEWS.length), []);
  const prev = useCallback(() => setActive((a) => (a - 1 + REVIEWS.length) % REVIEWS.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next]);

  return (
    <section id="reviews" className="bg-surface py-24 sm:py-32 stone-texture">
      <div ref={ref} className={`max-w-5xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center mb-14">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">Client Voices</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-4">
            Trusted Across Colorado
          </h2>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} className="fill-ochre text-ochre" />
            ))}
            <span className="ml-2 text-fog/70 font-medium">4.9 / 5 · 187+ Reviews</span>
          </div>
        </div>

        <div
          className="relative bg-basalt border border-white/10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote className="absolute top-8 left-8 text-ochre/15" size={64} />
          <div className="p-8 sm:p-14 relative">
            <div className="flex gap-1 mb-6">
              {[...Array(REVIEWS[active].rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-ochre text-ochre" />
              ))}
            </div>
            <p className="text-fog text-lg sm:text-xl leading-relaxed mb-8 min-h-[120px]">
              "{REVIEWS[active].text}"
            </p>
            <div>
              <p className="font-display font-bold text-fog">{REVIEWS[active].name}</p>
              <p className="text-fog/55 text-sm">{REVIEWS[active].location}</p>
            </div>
          </div>
          <button onClick={prev} className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-5 w-11 h-11 flex items-center justify-center bg-white/10 text-fog hover:bg-ochre hover:text-basalt transition-colors" aria-label="Previous review">
            <ChevronLeft size={20} />
          </button>
          <button onClick={next} className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-5 w-11 h-11 flex items-center justify-center bg-white/10 text-fog hover:bg-ochre hover:text-basalt transition-colors" aria-label="Next review">
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-1.5 transition-all duration-300 ${i === active ? 'w-8 bg-ochre' : 'w-4 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
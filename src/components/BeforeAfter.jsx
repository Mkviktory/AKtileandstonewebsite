import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const BEFORE = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/3e1743b92_generated_d0f07487.png';
const AFTER = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/3fb923f66_generated_29b024e3.png';

export default function BeforeAfter() {
  const { ref, inView } = useReveal();
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const handleMove = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <section className="bg-basalt py-24 sm:py-32">
      <div ref={ref} className={`max-w-6xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">The Transformation</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
            Before &amp; After
          </h2>
          <p className="text-fog/60 mt-5">Drag the slider to reveal the craftsmanship.</p>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden select-none cursor-ew-resize"
          onMouseDown={(e) => { dragging.current = true; handleMove(e.clientX); }}
          onMouseMove={(e) => dragging.current && handleMove(e.clientX)}
          onMouseUp={() => { dragging.current = false; }}
          onMouseLeave={() => { dragging.current = false; }}
          onTouchStart={(e) => { dragging.current = true; handleMove(e.touches[0].clientX); }}
          onTouchMove={(e) => dragging.current && handleMove(e.touches[0].clientX)}
          onTouchEnd={() => { dragging.current = false; }}
        >
          <img src={AFTER} alt="After: finished luxury bathroom with marble tile installed by AK Tile and Stone" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={BEFORE} alt="Before: raw construction subfloor before tile installation" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: 'none' }} loading="lazy" />
          </div>

          {/* labels */}
          <span className="absolute top-4 left-4 bg-basalt/80 text-fog text-xs font-display uppercase tracking-widest px-3 py-1.5">Before</span>
          <span className="absolute top-4 right-4 bg-ochre text-basalt text-xs font-display uppercase tracking-widest px-3 py-1.5">After</span>

          {/* divider */}
          <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none" style={{ left: `${pos}%` }}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-white text-basalt flex items-center justify-center rounded-full shadow-xl">
              <MoveHorizontal size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
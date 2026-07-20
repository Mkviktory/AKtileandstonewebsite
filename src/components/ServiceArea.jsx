import { MapPin } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const AREAS = ['Denver', 'Boulder', 'Colorado Springs', 'Fort Collins', 'Aurora', 'Lakewood', 'Thornton', 'Arvada', 'Westminster', 'Centennial', 'Castle Rock', 'Highlands Ranch', 'Parker', 'Littleton', 'Broomfield', 'Longmont'];

export default function ServiceArea() {
  const { ref, inView } = useReveal();
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div ref={ref} className={`max-w-3xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5 text-center">Service Area</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-6 text-center">
          Serving the Denver Metro &amp; Beyond
        </h2>
        <p className="text-fog/70 text-lg leading-relaxed mb-8 text-center">
          Proudly serving homeowners and businesses throughout the Denver metropolitan area and
          surrounding Colorado communities. If you're in the Front Range, we're ready to come to you and craft your project.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {AREAS.map((area) => (
            <span key={area} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/5 text-fog/80 text-sm border border-white/10">
              <MapPin size={13} className="text-ochre" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
import { useReveal } from '@/hooks/useReveal';

const STEPS = [
  { num: '01', title: 'Request a Quote', desc: 'Submit your project details and photos through our intake form or call us directly.' },
  { num: '02', title: 'Consultation', desc: 'We visit your space, discuss materials and design, and assess the scope of work.' },
  { num: '03', title: 'Estimate', desc: 'You receive a detailed, transparent estimate with materials, labor, and timeline.' },
  { num: '04', title: 'Installation', desc: 'Our craftsmen execute the work with precision, keeping you informed throughout.' },
  { num: '05', title: 'Final Walkthrough', desc: 'We walk the project with you to ensure every detail meets our standard.' },
];

export default function Process() {
  const { ref, inView } = useReveal();
  return (
    <section className="bg-basalt py-24 sm:py-32">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">The Process</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
            From Quote to Craft
          </h2>
        </div>

        <div className="relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-white/10">
            <div className="h-full bg-ochre/40 w-full" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {STEPS.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="flex lg:flex-col items-center lg:text-center gap-4 lg:gap-0">
                  <div className="relative z-10 w-24 h-24 flex items-center justify-center bg-basalt border border-ochre/40 group-hover:bg-ochre transition-colors duration-500 shrink-0">
                    <span className="font-display font-bold text-2xl text-ochre">{step.num}</span>
                  </div>
                  <div className="lg:mt-6">
                    <h3 className="font-display font-bold text-fog text-base sm:text-lg mb-2 leading-tight">{step.title}</h3>
                    <p className="text-fog/55 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
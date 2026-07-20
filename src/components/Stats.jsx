import { useReveal, useCountUp } from '@/hooks/useReveal';

const STATS = [
  { value: 850, suffix: '+', label: 'Projects Completed' },
  { value: 20, suffix: '+', label: 'Years of Experience' },
  { value: 99, suffix: '%', label: 'Customer Satisfaction' },
];

function StatItem({ stat, start }) {
  const count = useCountUp(stat.value, 2000, start);
  return (
    <div className="text-center">
      <p className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-ochre">
        {count}{stat.suffix}
      </p>
      <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-fog/60 mt-3">{stat.label}</p>
    </div>
  );
}

export default function Stats() {
  const { ref, inView } = useReveal();
  return (
    <section className="bg-basalt border-y border-white/5 py-20 sm:py-24">
      <div ref={ref} className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
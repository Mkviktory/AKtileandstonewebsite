import { useReveal } from '@/hooks/useReveal';

const ABOUT_IMG = 'https://media.base44.com/images/public/6a5a945e13b18469577b76f8/b93bba844_IMG_1953.jpg';

export default function About() {
  const { ref, inView } = useReveal();
  return (
    <section id="about" className="relative bg-surface py-24 sm:py-32 stone-texture">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={ABOUT_IMG}
                alt="Luxury kitchen with floor-to-ceiling quartz backsplash installed by AK Tile and Stone"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 sm:-right-10 bg-basalt text-fog px-8 py-6 hidden sm:block">
              <p className="font-display text-4xl font-bold text-ochre">20+</p>
              <p className="text-xs uppercase tracking-widest text-fog/70 mt-1">Years of<br />Craftsmanship</p>
            </div>
          </div>

          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">About AK Tile &amp; Stone</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-7">
              Quality work,<br />so you don't<br />pay twice.
            </h2>
            <p className="text-fog/75 text-lg leading-relaxed mb-6">
              AK Tile &amp; Stone specializes in high-quality residential and commercial tile and stone
              installations. We take pride in precision craftsmanship, clear communication, and delivering
              projects that last.
            </p>
            <p className="text-fog/65 leading-relaxed mb-8">
              Whether you're remodeling a bathroom, upgrading a kitchen, or installing custom stone features,
              we focus on exceptional workmanship and customer satisfaction. Every project is treated as a
              reflection of our reputation.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {['Free Estimates', 'Commercial & Residential'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-ochre rounded-full" />
                  <span className="text-sm font-medium text-fog uppercase tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
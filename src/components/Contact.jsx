import { Phone, Mail, Clock, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const TEAM = [
  { name: 'Andrey', role: 'Owner', phone: '(720) 839-3156', phoneHref: 'tel:+17208393156', email: 'andrey@aktileandstonecountertops.com' },
  { name: 'Marcus', role: 'Partner', phone: '(720) 827-7769', phoneHref: 'tel:+17208277769', email: 'marcus@aktileandstonecountertops.com' },
];

const INFO = [
  { icon: Clock, label: 'Business Hours', value: 'Mon–Fri: 7am–6pm · Sat: 8am–2pm' },
  { icon: MapPin, label: 'Service Area', value: 'Denver Metro & Colorado Front Range' },
];

const SOCIAL = [
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com/aktileandstone' },
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/aktileandstone' },
  { icon: MessageCircle, label: 'Houzz', href: 'https://houzz.com/aktileandstone' },
];

export default function Contact() {
  const { ref, inView } = useReveal();
  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="max-w-xl">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5">Contact</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-8">
              Let's Build Something That Lasts
            </h2>

            <div className="space-y-4 mb-10">
              {TEAM.map((person) => (
                <div key={person.name} className="bg-basalt/60 border border-white/10 p-5">
                  <div className="flex items-baseline justify-between mb-3">
                    <p className="font-display font-bold text-fog text-lg">{person.name}</p>
                    <p className="text-xs font-display uppercase tracking-widest text-ochre">{person.role}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={person.phoneHref} className="flex items-center gap-2.5 text-fog group">
                      <span className="w-9 h-9 shrink-0 flex items-center justify-center bg-basalt text-ochre group-hover:bg-ochre group-hover:text-basalt transition-all duration-300">
                        <Phone size={15} />
                      </span>
                      <span className="font-medium">{person.phone}</span>
                    </a>
                    <a href={`mailto:${person.email}`} className="flex items-center gap-2.5 text-fog group min-w-0">
                      <span className="w-9 h-9 shrink-0 flex items-center justify-center bg-basalt text-ochre group-hover:bg-ochre group-hover:text-basalt transition-all duration-300">
                        <Mail size={15} />
                      </span>
                      <span className="font-medium truncate">{person.email}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6 mb-10">
              {INFO.map((c) => (
                <div key={c.label} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 shrink-0 flex items-center justify-center bg-basalt text-ochre group-hover:bg-ochre group-hover:text-basalt transition-all duration-300">
                    <c.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-display uppercase tracking-widest text-fog/50 mb-1">{c.label}</p>
                    <p className="text-fog font-medium">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-11 h-11 flex items-center justify-center border border-white/15 text-fog/60 hover:bg-ochre hover:text-basalt hover:border-ochre transition-all duration-300">
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
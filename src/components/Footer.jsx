import { Phone, Mail, Facebook, Instagram, MessageCircle, ArrowUp } from 'lucide-react';
import Logo from '@/components/Logo';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL = [
  { icon: Facebook, href: 'https://facebook.com/aktileandstone', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/aktileandstone', label: 'Instagram' },
  { icon: MessageCircle, href: 'https://houzz.com/aktileandstone', label: 'Houzz' },
];

export default function Footer() {
  return (
    <footer className="bg-basalt text-fog border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-5">
              <Logo showPhone />
            </div>
            <p className="text-fog/55 max-w-sm leading-relaxed mb-6">
              Premium tile, stone, and countertop installation throughout Colorado. Quality work, so you don't pay twice.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center border border-white/15 text-fog/60 hover:bg-ochre hover:text-basalt hover:border-ochre transition-all duration-300">
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-xs uppercase tracking-widest text-ochre mb-5">Navigate</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-fog/60 hover:text-ochre transition-colors text-sm">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-xs uppercase tracking-widest text-ochre mb-5">Contact</p>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="font-display uppercase tracking-widest text-fog/50 mb-1.5">Andrey · Owner</p>
                <a href="tel:+17208393156" className="flex items-center gap-2 text-fog/60 hover:text-ochre transition-colors"><Phone size={14} /> (720) 839-3156</a>
                <a href="mailto:andrey@aktileandstonecountertops.com" className="flex items-center gap-2 text-fog/60 hover:text-ochre transition-colors mt-1"><Mail size={14} /> andrey@aktileandstonecountertops.com</a>
              </li>
              <li>
                <p className="font-display uppercase tracking-widest text-fog/50 mb-1.5">Marcus · Partner</p>
                <a href="tel:+17208277769" className="flex items-center gap-2 text-fog/60 hover:text-ochre transition-colors"><Phone size={14} /> (720) 827-7769</a>
                <a href="mailto:marcus@aktileandstonecountertops.com" className="flex items-center gap-2 text-fog/60 hover:text-ochre transition-colors mt-1"><Mail size={14} /> marcus@aktileandstonecountertops.com</a>
              </li>
              <li className="text-fog/60 pt-1">Mon–Fri: 7am–6pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-fog/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} AK Tile &amp; Stone. All rights reserved. ·{' '}
            <a href="#" className="hover:text-ochre transition-colors">Privacy Policy</a> ·{' '}
            <a href="#" className="hover:text-ochre transition-colors">Terms</a>
          </p>
          <a href="#home" className="flex items-center gap-2 text-fog/50 hover:text-ochre text-xs font-display uppercase tracking-widest transition-colors">
            Back to Top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
import { Instagram, ExternalLink } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export default function InstagramFeed() {
  const { ref, inView } = useReveal();

  return (
    <section
      id="instagram"
      className="bg-basalt border-t border-white/5 py-24 sm:py-32"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${
          inView ? "in-view" : ""
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5 flex items-center gap-2">
              <Instagram size={14} /> Follow the Work
            </p>

            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog">
              Live from Instagram
            </h2>
          </div>

          <a
            href="https://instagram.com/aktileandstone"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-display uppercase tracking-widest text-fog/70 hover:text-ochre"
          >
            @aktileandstone <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <div className="aspect-square bg-card flex items-center justify-center text-fog/40">
            Instagram Posts
          </div>

          <div className="aspect-square bg-card flex items-center justify-center text-fog/40">
            Add your latest work
          </div>

          <div className="aspect-square bg-card flex items-center justify-center text-fog/40">
            From Instagram
          </div>

        </div>

      </div>
    </section>
  );
}
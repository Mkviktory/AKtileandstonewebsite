import { useEffect } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

export default function InstagramFeed() {
  const { ref, inView } = useReveal();

  useEffect(() => {
    const script = document.createElement("script");

    script.async = true;
    script.charset = "UTF-8";
    script.src =
      "https://cdn.curator.io/published/d87bce02-5b9e-4c4b-9d80-43f9fe13ce49.js";

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
  <h1 className="text-white text-5xl">
  INSTAGRAM TEST
</h1>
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

        {/* Curator Instagram Feed */}
        <div id="curator-feed-default-feed-layout">
          <a
            href="https://curator.io"
            target="_blank"
            rel="noopener noreferrer"
            className="crt-logo crt-tag"
          >
            Powered by Curator.io
          </a>
        </div>

      </div>
    </section>
  );
}
import { useState, useEffect } from 'react';
import { Instagram, ExternalLink, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useReveal } from '@/hooks/useReveal';

export default function InstagramFeed() {
  const { ref, inView } = useReveal();
  const [posts, setPosts] = useState([]);
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await base44.functions.invoke('getInstagramFeed', {});
        if (cancelled) return;
        setPosts(res.data.posts || []);
        setUsername(res.data.username || null);
      } catch {
        if (!cancelled) setFailed(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="instagram" className="bg-basalt border-t border-white/5 py-24 sm:py-32">
      <div ref={ref} className={`max-w-7xl mx-auto px-5 sm:px-8 reveal ${inView ? 'in-view' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-5 flex items-center gap-2">
              <Instagram size={14} /> Follow the Work
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight">
              Live from Instagram
            </h2>
          </div>
          {username && !loading && !failed && (
            <a
              href={`https://instagram.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-display uppercase tracking-widest text-fog/70 hover:text-ochre transition-colors"
            >
              @{username} <ExternalLink size={14} />
            </a>
          )}
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20 text-fog/40">
            <Loader2 size={28} className="animate-spin" />
          </div>
        )}

        {!loading && failed && (
          <p className="text-fog/40 text-center py-12 text-sm">
            Latest posts couldn't load right now.
          </p>
        )}

        {!loading && !failed && posts.length === 0 && (
          <p className="text-fog/40 text-center py-12 text-sm">No posts available.</p>
        )}

        {!loading && !failed && posts.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {posts.map((post) => (
              <a
                key={post.id}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-surface"
                aria-label="View this post on Instagram"
              >
                <img
                  src={post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url}
                  alt={(post.caption || '').slice(0, 140) || 'Instagram post by AK Tile and Stone'}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-basalt/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-basalt/60 text-fog opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Instagram size={15} />
                </div>
                {post.caption && (
                  <p className="absolute bottom-0 left-0 right-0 p-3 text-xs text-fog/85 line-clamp-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {post.caption}
                  </p>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
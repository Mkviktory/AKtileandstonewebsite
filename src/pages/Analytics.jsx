import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { useReveal } from '@/hooks/useReveal';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Loader2, TrendingUp, Users, Eye, MousePointerClick, Clock, ArrowLeft } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
} from 'recharts';

export default function Analytics() {
  const { ref, inView } = useReveal();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [days, setDays] = useState(30);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await base44.functions.invoke('getAnalytics', { mode: 'stats', days });
        if (cancelled) return;
        if (res.data?.error) setError(res.data.error);
        else setData(res.data);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load analytics');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [days]);

  const fmtNum = (n) => Number(n || 0).toLocaleString();
  const fmtSec = (s) => {
    const sec = parseInt(s, 10);
    const m = Math.floor(sec / 60);
    const r = sec % 60;
    return m ? `${m}m ${r}s` : `${r}s`;
  };

  const o = data?.overview || {};

  return (
    <div className="bg-basalt min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
        <div ref={ref} className={`reveal ${inView ? 'in-view' : ''}`}>
          <div className="flex items-center gap-3 mb-3">
            <Link to="/" className="text-fog/50 hover:text-ochre transition-colors flex items-center gap-1 text-sm">
              <ArrowLeft size={14} /> Back to site
            </Link>
          </div>
          <p className="font-display text-xs uppercase tracking-[0.3em] text-ochre mb-4">Google Analytics</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-fog leading-tight mb-3">
            Visitor Insights
          </h1>
          <p className="text-fog/60 text-lg mb-8 max-w-2xl">
            See how many people visit the site and which project galleries they view most.
          </p>

          {!isAdmin && (
            <div className="border border-ochre/30 bg-surface p-6 text-fog/70 max-w-2xl mb-10">
              <p className="font-display text-ochre mb-2">Admin access required</p>
              <p className="text-sm leading-relaxed">
                Only admins can view analytics. Sign in with an admin account, or return to the site.
              </p>
            </div>
          )}

          {isAdmin && (
          <div className="flex gap-2 mb-10">
            {[7, 30, 90].map((d) => (
              <button
                key={d}
                onClick={() => { setDays(d); setLoading(true); }}
                className={`px-4 py-2 text-xs font-display uppercase tracking-widest transition-all ${
                  days === d ? 'bg-ochre text-basalt' : 'border border-white/15 text-fog/60 hover:border-ochre hover:text-ochre'
                }`}
              >
                Last {d} days
              </button>
            ))}
          </div>
          )}

          {isAdmin && loading && (
            <div className="flex items-center justify-center py-24 text-fog/40">
              <Loader2 size={32} className="animate-spin" />
            </div>
          )}

          {isAdmin && !loading && error && (
            <div className="border border-ochre/30 bg-surface p-6 text-fog/70 max-w-2xl">
              <p className="font-display text-ochre mb-2">Analytics not ready yet</p>
              <p className="text-sm leading-relaxed">{error}</p>
            </div>
          )}

          {isAdmin && !loading && !error && data && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
                <StatCard icon={<Users size={18} />} label="Visitors" value={fmtNum(o.users)} />
                <StatCard icon={<TrendingUp size={18} />} label="Sessions" value={fmtNum(o.sessions)} />
                <StatCard icon={<Eye size={18} />} label="Pageviews" value={fmtNum(o.pageviews)} />
                <StatCard icon={<Clock size={18} />} label="Avg. Session" value={fmtSec(o.avgSessionDuration)} />
              </div>

              <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
                <Panel title="Visitors Over Time">
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={data.daily} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="date" tick={{ fill: 'rgba(242,244,245,0.4)', fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={40} />
                      <YAxis tick={{ fill: 'rgba(242,244,245,0.4)', fontSize: 11 }} tickLine={false} axisLine={false} width={32} allowDecimals={false} />
                      <Tooltip contentStyle={{ background: 'hsl(0 0% 9%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, fontSize: 12 }} labelStyle={{ color: 'rgba(242,244,245,0.6)' }} />
                      <Line type="monotone" dataKey="users" name="Visitors" stroke="hsl(36 33% 55%)" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="sessions" name="Sessions" stroke="rgba(242,244,245,0.4)" strokeWidth={1.5} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </Panel>

                <Panel title="Most Viewed Projects">
                  {data.projects.length === 0 ? (
                    <Empty text="No project views tracked yet. They'll appear here as visitors open project galleries." />
                  ) : (
                    <ResponsiveContainer width="100%" height={280}>
                      <BarChart data={data.projects} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                        <XAxis type="number" tick={{ fill: 'rgba(242,244,245,0.4)', fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                        <YAxis type="category" dataKey="title" tick={{ fill: 'rgba(242,244,245,0.6)', fontSize: 10 }} tickLine={false} axisLine={false} width={120} />
                        <Tooltip contentStyle={{ background: 'hsl(0 0% 9%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, fontSize: 12 }} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                        <Bar dataKey="views" name="Views" fill="hsl(36 33% 55%)" radius={[0, 2, 2, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </Panel>
              </div>

              <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
                <Panel title="Top Pages">
                  <Table rows={data.pages.map((p) => [p.path, fmtNum(p.views), fmtNum(p.users)])} headers={['Page', 'Views', 'Visitors']} />
                </Panel>
                <Panel title="Project Views">
                  {data.projects.length === 0 ? (
                    <Empty text="No project views yet." />
                  ) : (
                    <Table rows={data.projects.map((p) => [p.title, fmtNum(p.views), fmtNum(p.users)])} headers={['Project', 'Views', 'Visitors']} />
                  )}
                </Panel>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="border border-white/10 bg-surface p-5 sm:p-6">
      <div className="flex items-center gap-2 text-ochre mb-3">{icon}</div>
      <p className="font-display text-2xl sm:text-3xl font-bold text-fog">{value}</p>
      <p className="text-xs font-display uppercase tracking-widest text-fog/50 mt-1">{label}</p>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <div className="border border-white/10 bg-surface p-5 sm:p-6">
      <h3 className="font-display text-sm uppercase tracking-widest text-fog/70 mb-5">{title}</h3>
      {children}
    </div>
  );
}

function Table({ rows, headers }) {
  return (
    <div className="space-y-1">
      <div className="grid grid-cols-[1fr_auto_auto] gap-4 pb-2 border-b border-white/10 text-xs uppercase tracking-wider text-fog/40 font-display">
        <span>{headers[0]}</span><span className="text-right">{headers[1]}</span><span className="text-right">{headers[2]}</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-4 py-2 text-sm border-b border-white/5">
          <span className="text-fog/80 truncate">{r[0]}</span>
          <span className="text-fog text-right tabular-nums">{r[1]}</span>
          <span className="text-fog/60 text-right tabular-nums">{r[2]}</span>
        </div>
      ))}
    </div>
  );
}

function Empty({ text }) {
  return <p className="text-fog/40 text-sm py-16 text-center">{text}</p>;
}
import { useEffect } from 'react';
import { base44 } from '@/api/base44Client';

// Loads the GA4 measurement ID from the backend (auto-discovered from the
// connected Google Analytics account) and injects the gtag snippet so visits
// and events are tracked on the live site.
export default function AnalyticsTracker() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await base44.functions.invoke('getAnalytics', { mode: 'tracking' });
        const id = res.data?.measurementId;
        if (!id || cancelled) return;

        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag() { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', id, { send_page_view: true });
      } catch {
        // GA4 property not set up yet — tracking silently skipped
      }
    })();
    return () => { cancelled = true; };
  }, []);
  return null;
}
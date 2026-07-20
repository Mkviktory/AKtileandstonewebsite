import { createClientFromRequest } from 'npm:@base44/sdk@0.8.38';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('google_analytics');

    const u = new URL(req.url);
    const mode = u.searchParams.get('mode') || 'tracking';
    const days = Math.min(parseInt(u.searchParams.get('days') || '30', 10) || 30, 365);

    // Discover GA4 properties
    const acctRes = await fetch('https://analyticsadmin.googleapis.com/v1beta/accountSummaries', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!acctRes.ok) {
      const detail = await acctRes.text();
      return Response.json({ error: 'Failed to list Google Analytics accounts', detail }, { status: 502 });
    }
    const acctData = await acctRes.json();
    const properties = [];
    for (const acct of (acctData.accountSummaries || [])) {
      for (const ps of (acct.propertySummaries || [])) {
        properties.push({ property: ps.property, displayName: ps.displayName || acct.displayName });
      }
    }
    if (properties.length === 0) {
      return Response.json({
        error: 'No GA4 properties found. Create a GA4 property in Google Analytics and link a web data stream to this site.',
      }, { status: 404 });
    }
    const property = properties[0].property;

    // Find measurement ID from web data streams
    let measurementId = null;
    const streamsRes = await fetch(`https://analyticsadmin.googleapis.com/v1beta/${property}/dataStreams`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (streamsRes.ok) {
      const sd = await streamsRes.json();
      const web = (sd.dataStreams || []).find((s) => s.webStreamData);
      measurementId = web?.webStreamData?.measurementId || null;
    }

    if (mode === 'tracking') {
      return Response.json({ measurementId, property, properties });
    }

    // --- Stats mode ---
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    const fmt = (d) => d.toISOString().slice(0, 10);
    const dateRange = { startDate: fmt(start), endDate: fmt(end) };
    const authHeaders = { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' };
    const runReport = async (body) => {
      const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/${property}:runReport`, {
        method: 'POST', headers: authHeaders, body: JSON.stringify(body),
      });
      return r.ok ? await r.json() : null;
    };

    const overview = await runReport({
      dateRanges: [dateRange],
      metrics: [
        { name: 'sessions' }, { name: 'totalUsers' },
        { name: 'screenPageViews' }, { name: 'screenPageViewsPerSession' },
        { name: 'averageSessionDuration' },
      ],
    });
    const daily = await runReport({
      dateRanges: [dateRange],
      dimensions: [{ name: 'date' }],
      metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'screenPageViews' }],
      orderBys: [{ dimension: { orderType: 'ALPHANUMERIC' }, desc: false }],
    });
    const projects = await runReport({
      dateRanges: [dateRange],
      dimensions: [{ name: 'customEvent:project_title' }],
      metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
      dimensionFilter: { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'view_project' } } },
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 12,
    });
    const pages = await runReport({
      dateRanges: [dateRange],
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'screenPageViews' }, { name: 'totalUsers' }],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 10,
    });

    const metricVal = (report, idx) => report?.rows?.[0]?.metricValues?.[idx]?.value ?? '0';
    const fmtDate = (s) => `${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`;

    return Response.json({
      measurementId,
      property,
      properties,
      overview: {
        sessions: metricVal(overview, 0),
        users: metricVal(overview, 1),
        pageviews: metricVal(overview, 2),
        pagesPerSession: parseFloat(metricVal(overview, 3)).toFixed(2),
        avgSessionDuration: parseFloat(metricVal(overview, 4)).toFixed(0),
      },
      daily: (daily?.rows || []).map((r) => ({
        date: fmtDate(r.dimensionValues[0].value),
        sessions: parseInt(r.metricValues[0].value, 10),
        users: parseInt(r.metricValues[1].value, 10),
        pageviews: parseInt(r.metricValues[2].value, 10),
      })),
      projects: (projects?.rows || [])
        .filter((r) => r.dimensionValues[0].value && r.dimensionValues[0].value !== '(not set)')
        .map((r) => ({
          title: r.dimensionValues[0].value,
          views: parseInt(r.metricValues[0].value, 10),
          users: parseInt(r.metricValues[1].value, 10),
        })),
      pages: (pages?.rows || []).map((r) => ({
        path: r.dimensionValues[0].value,
        views: parseInt(r.metricValues[0].value, 10),
        users: parseInt(r.metricValues[1].value, 10),
      })),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
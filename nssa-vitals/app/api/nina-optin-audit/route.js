/**
 * GET /api/nina-optin-audit
 * Temporary diagnostic route: opt-in-10-mistakes conversion by device + form_complete check.
 * Created by Nina automation 2026-10-16. Safe to delete after use.
 */
import { NextResponse } from 'next/server';
import { ga4RunReport } from '../../../lib/ga4';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // 1. ALL events (last 7d) — find actual form event names in use
    const allEventsReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }],
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 50,
    });

    const allEvents = (allEventsReport.rows ?? []).map(row => ({
      event: row.dimensionValues[0].value,
      count: parseInt(row.metricValues[0].value, 10),
    }));

    // 2. Form-related events specifically (broader search)
    const formEvents = allEvents.filter(e =>
      e.event.toLowerCase().includes('form') ||
      e.event.toLowerCase().includes('submit') ||
      e.event.toLowerCase().includes('lead') ||
      e.event.toLowerCase().includes('optin') ||
      e.event.toLowerCase().includes('opt_in') ||
      e.event.toLowerCase().includes('signup') ||
      e.event.toLowerCase().includes('sign_up') ||
      e.event.toLowerCase().includes('complete') ||
      e.event.toLowerCase().includes('conversion') ||
      e.event.toLowerCase().includes('download')
    );

    // 3. Top pages — last 7d (find actual opt-in page path)
    const topPagesReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'pagePath' }],
      metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 30,
    });

    const topPages = (topPagesReport.rows ?? []).map(row => ({
      path: row.dimensionValues[0].value,
      sessions: parseInt(row.metricValues[0].value, 10),
      users: parseInt(row.metricValues[1].value, 10),
    }));

    // 4. Pages matching "opt" in last 7d
    const optinPages = topPages.filter(p =>
      p.path.toLowerCase().includes('opt') ||
      p.path.toLowerCase().includes('mistake') ||
      p.path.toLowerCase().includes('thank') ||
      p.path.toLowerCase().includes('download')
    );

    // 5. Opt-in page sessions by device — last 28d (broader window like original analysis)
    const device28dReport = await ga4RunReport({
      dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'deviceCategory' }, { name: 'pagePath' }],
      metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      dimensionFilter: {
        filter: {
          fieldName: 'pagePath',
          stringFilter: { matchType: 'BEGINS_WITH', value: '/opt-in' },
        },
      },
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    });

    const device28d = {};
    for (const row of device28dReport.rows ?? []) {
      const device = row.dimensionValues[0].value;
      const path = row.dimensionValues[1].value;
      const sessions = parseInt(row.metricValues[0].value, 10);
      const users = parseInt(row.metricValues[1].value, 10);
      const key = `${device}|${path}`;
      device28d[key] = { device, path, sessions, users };
    }

    // 6. Sitewide form_complete, generate_lead, and submit events — last 14d by day
    const formCompleteReport = await ga4RunReport({
      dateRanges: [{ startDate: '14daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'eventName' }, { name: 'date' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        orGroup: {
          expressions: [
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'generate_lead' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_submit' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'advisor_download' } } },
          ],
        },
      },
      orderBys: [{ dimension: { dimensionName: 'date' } }],
    });

    const formByDayAndEvent = {};
    for (const row of formCompleteReport.rows ?? []) {
      const event = row.dimensionValues[0].value;
      const date = row.dimensionValues[1].value;
      const count = parseInt(row.metricValues[0].value, 10);
      if (!formByDayAndEvent[event]) formByDayAndEvent[event] = {};
      formByDayAndEvent[event][date] = count;
    }

    // 7. Device split for any form_complete / generate_lead (sitewide, last 7d)
    const deviceConvReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'deviceCategory' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        orGroup: {
          expressions: [
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'generate_lead' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_submit' } } },
            { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'advisor_download' } } },
          ],
        },
      },
    });

    const deviceConv = {};
    for (const row of deviceConvReport.rows ?? []) {
      deviceConv[row.dimensionValues[0].value] = parseInt(row.metricValues[0].value, 10);
    }

    return NextResponse.json({
      ok: true,
      allEvents_top50_7d: allEvents,
      formRelatedEvents_7d: formEvents,
      optinRelatedPages_7d: optinPages,
      topPages_7d: topPages.slice(0, 15),
      device28d_optin: Object.values(device28d),
      formEventsByDayAndName_14d: formByDayAndEvent,
      deviceConversions_7d: deviceConv,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message, stack: err.stack?.slice(0, 500) }, { status: 500 });
  }
}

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
    // 1. form_complete events — last 14 days, by day, to confirm GTM tag firing
    const formCompleteReport = await ga4RunReport({
      dateRanges: [{ startDate: '14daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'eventName' }, { name: 'date' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        filter: {
          fieldName: 'eventName',
          stringFilter: { matchType: 'EXACT', value: 'form_complete' },
        },
      },
      orderBys: [{ dimension: { dimensionName: 'date' } }],
    });

    const formByDay = {};
    for (const row of formCompleteReport.rows ?? []) {
      const date = row.dimensionValues[1].value;
      formByDay[date] = (formByDay[date] || 0) + parseInt(row.metricValues[0].value, 10);
    }
    const formTotal14d = Object.values(formByDay).reduce((a, b) => a + b, 0);

    // 2. /opt-in-10-mistakes — sessions + users by deviceCategory, last 7d
    const deviceReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'deviceCategory' }, { name: 'pagePath' }],
      metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      dimensionFilter: {
        filter: {
          fieldName: 'pagePath',
          stringFilter: { matchType: 'BEGINS_WITH', value: '/opt-in-10-mistakes' },
        },
      },
    });

    const deviceData = {};
    for (const row of deviceReport.rows ?? []) {
      const device = row.dimensionValues[0].value;
      const sessions = parseInt(row.metricValues[0].value, 10);
      const users = parseInt(row.metricValues[1].value, 10);
      if (!deviceData[device]) deviceData[device] = { sessions: 0, users: 0 };
      deviceData[device].sessions += sessions;
      deviceData[device].users += users;
    }

    // 3. form_complete conversions by deviceCategory on /opt-in-10-mistakes, last 7d
    const convReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'deviceCategory' }, { name: 'pagePath' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        andGroup: {
          expressions: [
            {
              filter: {
                fieldName: 'eventName',
                stringFilter: { matchType: 'EXACT', value: 'form_complete' },
              },
            },
            {
              filter: {
                fieldName: 'pagePath',
                stringFilter: { matchType: 'BEGINS_WITH', value: '/opt-in-10-mistakes' },
              },
            },
          ],
        },
      },
    });

    // Note: GA4 page-scoped event counts are best-effort (session-scoped events
    // may not perfectly align with landing page, but form_complete fires on
    // thank-you redirect so the path filter may not apply; include unfiltered too.
    const convByDevice = {};
    for (const row of convReport.rows ?? []) {
      const device = row.dimensionValues[0].value;
      const count = parseInt(row.metricValues[0].value, 10);
      convByDevice[device] = (convByDevice[device] || 0) + count;
    }

    // 4. Unfiltered form_complete by device (last 7d) — catches thank-you page path
    const convUnfilteredReport = await ga4RunReport({
      dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'deviceCategory' }],
      metrics: [{ name: 'eventCount' }],
      dimensionFilter: {
        filter: {
          fieldName: 'eventName',
          stringFilter: { matchType: 'EXACT', value: 'form_complete' },
        },
      },
    });

    const convUnfiltered = {};
    for (const row of convUnfilteredReport.rows ?? []) {
      const device = row.dimensionValues[0].value;
      const count = parseInt(row.metricValues[0].value, 10);
      convUnfiltered[device] = count;
    }

    return NextResponse.json({
      ok: true,
      form_complete_14d: { total: formTotal14d, byDay: formByDay },
      optin_sessions_7d: deviceData,
      form_complete_optin_7d: convByDevice,
      form_complete_sitewide_7d: convUnfiltered,
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message, stack: err.stack?.slice(0, 500) }, { status: 500 });
  }
}

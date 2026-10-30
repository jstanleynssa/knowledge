/**
 * Temporary one-off: opt-in-10-mistakes device-split conversion audit.
 * Nina cron job, 2026-10-30. Remove after use.
 */
import { NextResponse } from 'next/server';
import { ga4RunReport } from '../../../lib/ga4';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get('secret') ?? '';
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const DATE_RANGE = { startDate: '7daysAgo', endDate: 'today' };

  // 1. form_complete by date (confirm tag firing after 6/29 fix)
  const formByDate = await ga4RunReport({
    dateRanges: [DATE_RANGE],
    dimensions: [{ name: 'date' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } }
    },
    orderBys: [{ dimension: { dimensionName: 'date' } }],
  });

  // 2. Sessions+users on /opt-in-10-mistakes by device (last 7d)
  const devSessions = await ga4RunReport({
    dateRanges: [DATE_RANGE],
    dimensions: [{ name: 'deviceCategory' }],
    metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
    dimensionFilter: {
      filter: { fieldName: 'landingPage', stringFilter: { matchType: 'CONTAINS', value: 'opt-in-10-mistakes' } }
    },
  });

  // 3. form_complete by device where pageLocation contains opt-in-10-mistakes
  // (GTM fires form_complete on the thank-you page; thank-you URL still contains slug)
  const convByDevice = await ga4RunReport({
    dateRanges: [DATE_RANGE],
    dimensions: [{ name: 'deviceCategory' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      andGroup: {
        expressions: [
          { filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } } },
          { filter: { fieldName: 'pageLocation', stringFilter: { matchType: 'CONTAINS', value: 'opt-in-10-mistakes' } } },
        ]
      }
    },
  });

  // 4. Fallback: form_complete without page filter — to see if tag fires anywhere
  const convAllPages = await ga4RunReport({
    dateRanges: [DATE_RANGE],
    dimensions: [{ name: 'deviceCategory' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } }
    },
  });

  // 5. Also pull form_complete by pageLocation to see where it fires
  const convByPage = await ga4RunReport({
    dateRanges: [DATE_RANGE],
    dimensions: [{ name: 'pageLocation' }],
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: {
      filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: 'form_complete' } }
    },
    orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
    limit: 20,
  });

  return NextResponse.json({
    dateRange: DATE_RANGE,
    formByDate: formByDate.rows ?? [],
    devSessions: devSessions.rows ?? [],
    convByDevice: convByDevice.rows ?? [],
    convAllPages: convAllPages.rows ?? [],
    convByPage: convByPage.rows ?? [],
  });
}

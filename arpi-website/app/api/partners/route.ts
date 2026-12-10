// app/api/partners/route.ts
// Public GET endpoint: proxies to the Epilogue platform partner directory.
// Epilogue is the source of truth for approved marketplace partners.
// Source: https://epilogue-kohl.vercel.app/api/partners

import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const EPILOGUE_PARTNERS_URL =
  process.env.EPILOGUE_API_URL
    ? `${process.env.EPILOGUE_API_URL}/api/partners`
    : 'https://epilogue-kohl.vercel.app/api/partners'

export async function GET() {
  try {
    const res = await fetch(EPILOGUE_PARTNERS_URL, {
      next: { revalidate: 300 }, // cache for 5 minutes
    })

    if (!res.ok) {
      console.error('[api/partners] Epilogue returned', res.status)
      return NextResponse.json({ error: 'Could not load partners.' }, { status: 500 })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    console.error('[api/partners] unexpected error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}

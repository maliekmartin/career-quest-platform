import { NextRequest, NextResponse } from 'next/server'
import { getCurrentSession } from '@/lib/auth'
import { JobTrackerService } from '@/lib/services/job-tracker-service'

/**
 * GET /api/jobs/stats
 * Get job tracker statistics for current user
 */
export async function GET(req: NextRequest) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const stats = await JobTrackerService.getStats(session.userId)

    return NextResponse.json({
      success: true,
      ...stats,
    })
  } catch (error) {
    console.error('[API] Job stats error:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch job statistics',
        totalJobs: 0,
        jobsByStatus: { green: 0, yellow: 0, red: 0 },
        thisWeekJobs: 0,
        responseRate: 0,
      },
      { status: 500 }
    )
  }
}

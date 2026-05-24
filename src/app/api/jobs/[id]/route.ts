import { NextRequest, NextResponse } from 'next/server'
import { getCurrentSession } from '@/lib/auth'
import { JobTrackerService } from '@/lib/services/job-tracker-service'
import { z } from 'zod'

// GET /api/jobs/[id] - Get a single job
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const job = await JobTrackerService.getJobById(id, session.userId)

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 })
    }

    return NextResponse.json({ job })
  } catch (error) {
    console.error('Error fetching job:', error)
    return NextResponse.json(
      { error: 'Failed to fetch job' },
      { status: 500 }
    )
  }
}

// PUT /api/jobs/[id] - Update a job
const updateJobSchema = z.object({
  company: z.string().min(1).optional(),
  jobTitle: z.string().min(1).optional(),
  jobUrl: z.string().url().optional().or(z.literal('')),
  status: z.enum(['GREEN', 'YELLOW', 'RED']).optional(),
  dateApplied: z.string().optional(),
  salary: z.string().optional(),
  location: z.string().optional(),
  jobDescription: z.string().optional(),
  priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).optional(),
  recruiterName: z.string().optional(),
  recruiterEmail: z.string().email().optional().or(z.literal('')),
  recruiterLinkedIn: z.string().optional(),
  recruiterPhone: z.string().optional(),
  hiringManager: z.string().optional(),
  referralSource: z.string().optional(),
  notes: z.string().optional(),
  nextAction: z.string().optional(),
  nextFollowUpDate: z.string().optional(),
})

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const validated = updateJobSchema.parse(body)

    const updates: any = { ...validated }
    if (validated.dateApplied) {
      updates.dateApplied = new Date(validated.dateApplied)
    }
    if (validated.nextFollowUpDate) {
      updates.nextFollowUpDate = new Date(validated.nextFollowUpDate)
    }

    const job = await JobTrackerService.updateJob(id, session.userId, updates)

    return NextResponse.json({ job })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.issues },
        { status: 400 }
      )
    }

    if (error instanceof Error && error.message === 'Job not found') {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    console.error('Error updating job:', error)
    return NextResponse.json(
      { error: 'Failed to update job' },
      { status: 500 }
    )
  }
}

// DELETE /api/jobs/[id] - Archive a job
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    await JobTrackerService.deleteJob(id, session.userId)

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof Error && error.message === 'Job not found') {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    console.error('Error deleting job:', error)
    return NextResponse.json(
      { error: 'Failed to delete job' },
      { status: 500 }
    )
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { getCurrentSession } from '@/lib/auth'
import { JobTrackerService } from '@/lib/services/job-tracker-service'
import { z } from 'zod'

// GET /api/jobs - List all jobs for current user
export async function GET(req: NextRequest) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)

    // Parse filters from query params
    const statusParam = searchParams.get('status')
    const priorityParam = searchParams.get('priority')
    const searchParam = searchParams.get('search')

    const filters = {
      status: statusParam ? statusParam.split(',') as any[] : undefined,
      priority: priorityParam ? priorityParam.split(',') as any[] : undefined,
      search: searchParam || undefined,
    }

    const jobs = await JobTrackerService.getJobs(session.userId, filters)

    return NextResponse.json({ jobs })
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    )
  }
}

// POST /api/jobs - Create a new job
const createJobSchema = z.object({
  company: z.string().min(1, 'Company name is required'),
  jobTitle: z.string().min(1, 'Job title is required'),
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
  applicationSource: z.string().optional(),
  notes: z.string().optional(),
  platform: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await getCurrentSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const validated = createJobSchema.parse(body)

    const job = await JobTrackerService.createJob(session.userId, {
      ...validated,
      dateApplied: validated.dateApplied ? new Date(validated.dateApplied) : undefined,
    })

    return NextResponse.json({ job }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.issues },
        { status: 400 }
      )
    }

    if (error instanceof Error && error.message.includes('Free tier limit')) {
      return NextResponse.json(
        { error: error.message },
        { status: 403 }
      )
    }

    console.error('Error creating job:', error)
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}

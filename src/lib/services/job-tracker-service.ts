import { prisma } from '@/lib/db'
import { ApplicationStatus, Priority } from '@prisma/client'

export interface CreateJobInput {
  company: string
  jobTitle: string
  jobUrl?: string
  status?: ApplicationStatus
  dateApplied?: Date
  salary?: string
  location?: string
  jobDescription?: string
  priority?: Priority
  recruiterName?: string
  recruiterEmail?: string
  recruiterLinkedIn?: string
  recruiterPhone?: string
  hiringManager?: string
  referralSource?: string
  applicationSource?: string
  notes?: string
  platform?: string
}

export interface JobFilters {
  status?: ApplicationStatus[]
  priority?: Priority[]
  search?: string
}

export class JobTrackerService {
  /**
   * Get all jobs for a user with optional filters
   */
  static async getJobs(userId: string, filters?: JobFilters) {
    const where: any = { userId, isArchived: false }

    if (filters?.status && filters.status.length > 0) {
      where.status = { in: filters.status }
    }

    if (filters?.priority && filters.priority.length > 0) {
      where.priority = { in: filters.priority }
    }

    if (filters?.search) {
      where.OR = [
        { company: { contains: filters.search, mode: 'insensitive' } },
        { jobTitle: { contains: filters.search, mode: 'insensitive' } },
      ]
    }

    return prisma.jobApplication.findMany({
      where,
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { dateSaved: 'desc' },
    })
  }

  /**
   * Get a single job by ID
   */
  static async getJobById(jobId: string, userId: string) {
    return prisma.jobApplication.findFirst({
      where: {
        id: jobId,
        userId,
      },
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
        },
      },
    })
  }

  /**
   * Create a new job application
   */
  static async createJob(userId: string, input: CreateJobInput) {
    // Check job limit for free tier
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { subscriptionTier: true },
    })

    if (user?.subscriptionTier === 'FREE') {
      const jobCount = await prisma.jobApplication.count({
        where: { userId, isArchived: false },
      })

      if (jobCount >= 25) {
        throw new Error('Free tier limit reached (25 jobs). Upgrade to Premium for unlimited jobs.')
      }
    }

    const job = await prisma.jobApplication.create({
      data: {
        userId,
        company: input.company,
        jobTitle: input.jobTitle,
        jobUrl: input.jobUrl,
        status: input.status || 'GREEN',
        dateApplied: input.dateApplied,
        dateSaved: new Date(),
        salary: input.salary,
        location: input.location,
        jobDescription: input.jobDescription,
        priority: input.priority || 'MEDIUM',
        recruiterName: input.recruiterName,
        recruiterEmail: input.recruiterEmail,
        recruiterLinkedIn: input.recruiterLinkedIn,
        recruiterPhone: input.recruiterPhone,
        hiringManager: input.hiringManager,
        referralSource: input.referralSource,
        applicationSource: input.applicationSource || 'MANUAL',
        notes: input.notes,
        platform: input.platform as any,
      },
    })

    // Auto-create activity log entry
    await this.logActivity(job.id, 'SYSTEM', 'JOB_CREATED', `Job added: ${input.company} - ${input.jobTitle}`)

    return job
  }

  /**
   * Update a job
   */
  static async updateJob(jobId: string, userId: string, updates: Partial<CreateJobInput>) {
    // Verify ownership
    const existing = await prisma.jobApplication.findFirst({
      where: { id: jobId, userId },
    })

    if (!existing) {
      throw new Error('Job not found')
    }

    const job = await prisma.jobApplication.update({
      where: { id: jobId },
      data: {
        ...updates,
        platform: updates.platform as any,
      },
    })

    // Log status changes
    if (updates.status && updates.status !== existing.status) {
      await this.logActivity(
        jobId,
        userId,
        'STATUS_CHANGE',
        `Status changed from ${existing.status} to ${updates.status}`
      )
    }

    return job
  }

  /**
   * Delete (archive) a job
   */
  static async deleteJob(jobId: string, userId: string) {
    const existing = await prisma.jobApplication.findFirst({
      where: { id: jobId, userId },
    })

    if (!existing) {
      throw new Error('Job not found')
    }

    return prisma.jobApplication.update({
      where: { id: jobId },
      data: { isArchived: true },
    })
  }

  /**
   * Add note to job
   */
  static async addNote(jobId: string, userId: string, note: string) {
    const job = await prisma.jobApplication.update({
      where: { id: jobId },
      data: {
        notes: note,
        updatedAt: new Date(),
      },
    })

    await this.logActivity(jobId, userId, 'NOTE_ADDED', 'Note added')

    return job
  }

  /**
   * Log activity to timeline
   */
  static async logActivity(
    jobId: string,
    createdBy: string,
    type: string,
    description: string,
    metadata?: any
  ) {
    return prisma.jobActivity.create({
      data: {
        jobId,
        createdBy,
        type,
        description,
        metadata,
      },
    })
  }

  /**
   * Get job statistics for user
   */
  static async getStats(userId: string) {
    const jobs = await prisma.jobApplication.findMany({
      where: { userId, isArchived: false },
    })

    const totalJobs = jobs.length
    const jobsByStatus = {
      green: jobs.filter(j => j.status === 'GREEN').length,
      yellow: jobs.filter(j => j.status === 'YELLOW').length,
      red: jobs.filter(j => j.status === 'RED').length,
    }

    // Calculate response rate (jobs with interviews / total applied)
    const appliedJobs = jobs.filter(j => j.dateApplied)
    const jobsWithInterviews = jobs.filter(j => {
      const interviews = j.interviewDates as any
      return interviews && Array.isArray(interviews) && interviews.length > 0
    })
    const responseRate = appliedJobs.length > 0
      ? Math.round((jobsWithInterviews.length / appliedJobs.length) * 100)
      : 0

    // This week's applications
    const weekStart = new Date()
    weekStart.setDate(weekStart.getDate() - weekStart.getDay())
    weekStart.setHours(0, 0, 0, 0)

    const thisWeekJobs = jobs.filter(j =>
      j.dateApplied && j.dateApplied >= weekStart
    ).length

    return {
      totalJobs,
      jobsByStatus,
      responseRate,
      thisWeekJobs,
      appliedJobs: appliedJobs.length,
      interviewsScheduled: jobsWithInterviews.length,
    }
  }
}

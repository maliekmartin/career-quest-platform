# Career Forward Dashboard - Technical Implementation Plan

## Overview
This document outlines the step-by-step technical approach to refactor Career Forward from a full-featured workforce platform into a focused **Job Seeker CRM** with extension integration.

**Key Documents:**
- `REFACTOR_PLAN.md` - What stays/goes, feature breakdown, business strategy
- `UX_RESEARCH_REPORT.md` - Competitive analysis, UX best practices, design recommendations

---

## Phase 1: Database Cleanup & Backend Simplification

### Step 1.1: Backup Production Database
**Priority:** CRITICAL - Do this first!

```bash
# Create timestamped backup
pg_dump $DATABASE_URL > backups/career-forward-backup-$(date +%Y%m%d-%H%M%S).sql

# Verify backup
wc -l backups/career-forward-backup-*.sql
```

**Deliverable:** Confirmed database backup stored safely

---

### Step 1.2: Update Prisma Schema

**File:** `/prisma/schema.prisma`

**Models to REMOVE:**
```prisma
// Resume & Documents (entire resume builder removal)
model Resume { }
model ResumeVersion { }
model TailoredResume { }
model CoverLetter { }
model ResumeTemplate { }
model Document { }

// Scoring System (Career Forward Score removal)
model JobSeekerScore { }

// Job Board (aggregation removal)
model JobListing { }

// Training & Resources (removing these modules)
model TrainingTopic { }
model TrainingVideo { }
model TrainingResource { }
model VideoProgress { }

// Assessments (removing module)
model Assessment { }
model AssessmentCompletion { }

// Achievements (gamification removal)
model UserAchievement { }

// Coach Portal (B2B removal)
model CoachClient { }
model CoachNote { }

// Other
model UserProgress { } // 5-stage pathway tracking (replacing with simpler approach)
model Notification { } // if messaging-only; keep if used for job reminders
```

**Models to KEEP:**
```prisma
// Core Authentication & Users
model User { }
model Profile { }
model Session { }
model VerificationToken { }
model AuditLog { }

// Job Tracking (PRIMARY FEATURE)
model JobApplication { }

// Success & Marketing
model SuccessStory { }
model WaitlistEntry { } // optional, remove if product is live

// Settings
model UserSessionState { } // for draft saves
```

**Models to ENHANCE:**
```prisma
model JobApplication {
  id                String   @id @default(cuid())
  userId            String
  user              User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Core Fields
  company           String
  jobTitle          String
  jobUrl            String?
  status            ApplicationStatus // GREEN, YELLOW, RED
  dateApplied       DateTime?
  dateSaved         DateTime @default(now())

  // NEW: Additional tracking fields
  salary            String? // e.g., "$80k-$100k" or "$95,000"
  location          String?
  jobDescription    String? @db.Text // CRITICAL: Auto-save before listings disappear
  priority          String? @default("MEDIUM") // HIGH, MEDIUM, LOW

  // NEW: Contact tracking
  recruiterName     String?
  recruiterEmail    String?
  recruiterLinkedIn String?
  hiringManager     String?
  referralSource    String? // e.g., "LinkedIn", "Referral from John", "Company Website"
  lastContactDate   DateTime?

  // NEW: Interview & follow-up tracking
  interviewDates    Json? // Array of { date, type, notes }
  nextFollowUpDate  DateTime?
  nextAction        String? // e.g., "Follow up via email", "Prepare for phone screen"

  // NEW: Application metadata
  applicationSource String? @default("MANUAL") // MANUAL, EXTENSION, IMPORT
  coverLetterUsed   String?
  thankYouNoteSent  Boolean @default(false)

  // Existing fields to keep
  industry          String?
  platform          ApplicationPlatform? // Enum: WORKSOURCEWA, LINKEDIN, INDEED, etc.
  notes             String? @db.Text

  // NEW: Activity tracking
  activities        JobActivity[] @relation("JobActivities")

  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@index([userId])
  @@index([status])
  @@index([dateApplied])
}

// NEW: Activity timeline for job applications
model JobActivity {
  id             String   @id @default(cuid())
  jobId          String
  job            JobApplication @relation("JobActivities", fields: [jobId], references: [id], onDelete: Cascade)

  type           String // STATUS_CHANGE, NOTE_ADDED, INTERVIEW_SCHEDULED, FOLLOW_UP_SENT, etc.
  description    String
  metadata       Json? // Flexible field for additional data

  createdBy      String // userId (job seeker) or "SYSTEM" for auto-logged
  createdAt      DateTime @default(now())

  @@index([jobId])
  @@index([createdAt])
}

// Keep User model but simplify
model User {
  // Keep existing auth fields
  // Remove coach-related fields if present

  jobApplications   JobApplication[]
  // Remove: resumes, scores, achievements, coachClients, etc.
}

model Profile {
  // Keep existing profile fields
  // Add: jobSearchStartDate, weeklyApplicationGoal

  userId                String   @id
  user                  User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  // Existing fields...
  firstName             String?
  lastName              String?
  careerGoal            CareerGoal?
  industry              String?

  // NEW: Job search context
  jobSearchStartDate    DateTime? // When they started searching
  currentEmploymentStatus String? // EMPLOYED, UNEMPLOYED, UNDEREMPLOYED
  weeklyApplicationGoal Int? @default(10) // Weekly application target

  // Dashboard preferences
  preferredJobView      String? @default("KANBAN") // KANBAN, LIST, CALENDAR
  dashboardLayout       Json? // Store widget preferences
}
```

**Enums to UPDATE:**
```prisma
enum ApplicationStatus {
  GREEN  // Active, on track
  YELLOW // Needs attention, follow-up required
  RED    // Rejected, closed, not pursuing
}

// Add new enum for Kanban stages (maps to ApplicationStatus)
enum JobStage {
  SAVED       // Jobs to apply to (GREEN)
  APPLIED     // Application submitted (GREEN or YELLOW)
  INTERVIEW   // Active interviews (GREEN)
  OFFER       // Offer received (GREEN)
  REJECTED    // Closed opportunities (RED)
}

enum ApplicationPlatform {
  WORKSOURCEWA
  LINKEDIN
  INDEED
  USAJOBS
  COMPANY_WEBSITE
  REFERRAL
  NETWORKING_EVENT
  OTHER
}

// Remove enums for deleted features
// Remove: TemplateCategory, AssessmentCategory, DocumentType, etc.
```

---

### Step 1.3: Create Migration

```bash
cd /Users/maliekmartin/career-quest-platform

# Generate migration
npx prisma migrate dev --name strip-unused-features-and-enhance-job-tracker --create-only

# Review generated SQL before applying!
# Make sure it's backing up data if needed

# Apply migration
npx prisma migrate dev

# Regenerate Prisma client
npx prisma generate
```

**IMPORTANT:** Review the migration SQL before applying. If you need to preserve any data (e.g., user job applications), write a custom migration script.

---

### Step 1.4: Delete Unused API Routes

**Routes to DELETE:**

```bash
# Resume routes (6 files)
rm -rf src/app/api/resume

# AI resume tools (6 files)
rm src/app/api/ai/generate-summary
rm src/app/api/ai/generate-bullets
rm src/app/api/ai/enhance-bullet
rm src/app/api/ai/ats-scan
rm src/app/api/ai/match-job
rm src/app/api/ai/suggest-skills

# Scoring
rm -rf src/app/api/scores

# Job board aggregation
rm src/app/api/jobs/search
rm src/app/api/jobs/sync

# Optional: Remove debug routes if not needed
rm src/app/api/debug-login
rm src/app/api/full-login-test
rm src/app/api/test-db
rm src/app/api/test-session
```

**Routes to KEEP:**
- `/api/auth/*` - All authentication routes
- `/api/ai-coach/chat` - AI Coach chat
- `/api/jobs/stats` - Job statistics (will enhance)
- `/api/profile` - User profile management
- `/api/subscription/*` - Stripe subscriptions
- `/api/dashboard/preferences` - Dashboard customization
- `/api/session-state` - Session state
- `/api/user` - Current user
- `/api/success-stories` - Success stories
- `/api/admin/*` - Admin routes (if keeping admin panel)

**Routes to CREATE (new):**

```bash
# Job tracking enhancements
touch src/app/api/jobs/track/route.ts         # POST - Add job from extension
touch src/app/api/jobs/list/route.ts          # GET - List tracked jobs with filters
touch src/app/api/jobs/[id]/route.ts          # GET/PUT/DELETE - Individual job
touch src/app/api/jobs/[id]/activity/route.ts # POST - Add activity to job
touch src/app/api/jobs/bulk/route.ts          # POST - Bulk operations
```

---

### Step 1.5: Delete Unused Service Files

```bash
# Remove services
rm src/lib/services/resume-parser.ts
rm src/lib/services/scoring-service.ts
rm -rf src/lib/services/job-aggregation
rm -rf src/lib/services/job-sync

# Remove contexts
rm src/lib/job-seeker-messages-context.tsx

# Remove demo data (if not needed)
rm src/lib/demo-data.ts
```

**Services to KEEP:**
- `src/lib/services/email-service.ts` - Email notifications
- `src/lib/auth/*` - Authentication
- `src/lib/db/*` - Database client

**Services to CREATE (new):**

```bash
touch src/lib/services/job-tracker-service.ts  # Business logic for job tracking
touch src/lib/services/analytics-service.ts    # Job search analytics calculations
```

---

## Phase 2: Frontend Cleanup

### Step 2.1: Delete Unused Pages

```bash
# Remove entire feature pages
rm -rf src/app/demo
rm -rf src/app/careers
rm -rf src/app/pricing
rm -rf src/app/(app)/resume-builder
rm -rf src/app/(app)/assessments
rm -rf src/app/(app)/interview-prep
rm -rf src/app/(app)/resources
rm -rf src/app/(app)/achievements
rm -rf src/app/(app)/messages
rm -rf src/app/(app)/job-board
rm -rf src/app/(app)/coach

# Optional: Keep /waitlist if still in beta, remove if live
# rm -rf src/app/waitlist
```

**Pages to KEEP:**
- `/src/app/(auth)/*` - All auth pages (login, register, etc.)
- `/src/app/(app)/dashboard` - Main dashboard (will refactor)
- `/src/app/(app)/job-tracker` - Job tracker (will refactor heavily)
- `/src/app/(app)/ai-coach` - AI Coach chat
- `/src/app/(app)/settings` - User settings
- `/src/app/onboarding` - Onboarding flow (will simplify)
- `/src/app/(landing)/*` - Public pages (home, about, contact, faq)

---

### Step 2.2: Delete Unused Components

```bash
# Remove component folders
rm -rf src/components/resume-builder
rm -rf src/components/interview-prep
rm -rf src/components/assessments

# Remove specific components (if they exist)
rm -rf src/components/dashboard/score-card.tsx
rm -rf src/components/achievements
rm -rf src/components/coach

# Keep job-board components folder but repurpose for job tracker
# These will be refactored for tracked jobs display
```

**Components to KEEP:**
- `src/components/ui/*` - shadcn/ui primitives
- `src/components/app/*` - App layouts (sidebar, headers)
- `src/components/dashboard/*` - Dashboard widgets (will refactor)
- `src/components/job-board/*` - Repurpose for job tracker
- `src/components/profile/*` - Profile management
- `src/components/landing/*` - Landing page components
- `src/components/forms/*` - Form components

**Components to CREATE (new):**

```bash
mkdir -p src/components/job-tracker

# Job Tracker Components
touch src/components/job-tracker/kanban-board.tsx
touch src/components/job-tracker/job-card.tsx
touch src/components/job-tracker/job-detail-modal.tsx
touch src/components/job-tracker/job-list-view.tsx
touch src/components/job-tracker/quick-add-modal.tsx
touch src/components/job-tracker/activity-timeline.tsx
touch src/components/job-tracker/view-toggle.tsx
touch src/components/job-tracker/filters-panel.tsx

# Analytics Components
touch src/components/analytics/metric-card.tsx
touch src/components/analytics/goal-tracker.tsx
touch src/components/analytics/pipeline-chart.tsx
touch src/components/analytics/next-actions-list.tsx
```

---

### Step 2.3: Update Navigation

**File:** `src/components/app/sidebar.tsx` (or wherever nav is defined)

**Old navigation items to REMOVE:**
- Resume Builder
- Job Board (aggregation)
- Interview Prep
- Assessments
- Resources
- Achievements
- Messages
- Coach Dashboard

**New simplified navigation:**
```tsx
const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Job Tracker', href: '/job-tracker', icon: BriefcaseIcon },
  { name: 'AI Coach', href: '/ai-coach', icon: ChatBubbleLeftRightIcon },
  { name: 'Settings', href: '/settings', icon: CogIcon },
]
```

**Mobile navigation (bottom tabs for mobile):**
```tsx
const mobileNavigation = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  { name: 'Jobs', href: '/job-tracker', icon: BriefcaseIcon },
  { name: 'AI Coach', href: '/ai-coach', icon: ChatBubbleLeftRightIcon },
  { name: 'Profile', href: '/settings', icon: UserIcon },
]
```

---

### Step 2.4: Simplify Onboarding Flow

**File:** `src/app/onboarding/page.tsx`

**Current onboarding (to simplify):**
- Likely asks about resumes, career assessments, training interests, etc.

**New streamlined onboarding (2 steps max):**

**Step 1: Profile Basics**
- First name, last name
- Career goal (dropdown)
- Industry (dropdown)
- Current employment status (Employed, Unemployed, Underemployed)

**Step 2: Job Search Context**
- How long have you been job searching?
- Weekly application goal (default: 10)
- What type of roles are you targeting?

**Remove from onboarding:**
- Resume upload/creation
- Assessment prompts
- Training preferences
- Coach assignment

---

## Phase 3: Job Tracker Refactor

### Step 3.1: Design Database Service Layer

**File:** `src/lib/services/job-tracker-service.ts`

```typescript
import { prisma } from '@/lib/db'
import { JobApplication, ApplicationStatus, JobStage } from '@prisma/client'

export interface CreateJobInput {
  company: string
  jobTitle: string
  jobUrl?: string
  status?: ApplicationStatus
  dateApplied?: Date
  salary?: string
  location?: string
  jobDescription?: string
  priority?: string
  recruiterName?: string
  recruiterEmail?: string
  recruiterLinkedIn?: string
  hiringManager?: string
  referralSource?: string
  applicationSource?: string
  notes?: string
}

export interface JobFilters {
  status?: ApplicationStatus[]
  stage?: JobStage[]
  priority?: string[]
  dateRange?: { start: Date; end: Date }
  search?: string // Search company, job title
}

export class JobTrackerService {
  /**
   * Get all jobs for a user with optional filters
   */
  static async getJobs(userId: string, filters?: JobFilters) {
    const where: any = { userId }

    if (filters?.status) {
      where.status = { in: filters.status }
    }

    if (filters?.search) {
      where.OR = [
        { company: { contains: filters.search, mode: 'insensitive' } },
        { jobTitle: { contains: filters.search, mode: 'insensitive' } },
      ]
    }

    // Add more filter logic...

    return prisma.jobApplication.findMany({
      where,
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 5, // Latest 5 activities
        },
      },
      orderBy: { dateApplied: 'desc' },
    })
  }

  /**
   * Create a new job application
   */
  static async createJob(userId: string, input: CreateJobInput) {
    const job = await prisma.jobApplication.create({
      data: {
        userId,
        ...input,
        status: input.status || 'GREEN',
        dateSaved: new Date(),
      },
    })

    // Auto-create activity log entry
    await this.logActivity(job.id, 'SYSTEM', 'JOB_CREATED', 'Job added to tracker')

    return job
  }

  /**
   * Update job status (and log activity)
   */
  static async updateJobStatus(jobId: string, newStatus: ApplicationStatus, userId: string) {
    const job = await prisma.jobApplication.update({
      where: { id: jobId },
      data: { status: newStatus },
    })

    await this.logActivity(
      jobId,
      userId,
      'STATUS_CHANGE',
      `Status changed to ${newStatus}`
    )

    return job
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
      where: { userId },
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
      // Check if interviewDates JSON has any entries
      const interviews = j.interviewDates as any
      return interviews && Array.isArray(interviews) && interviews.length > 0
    })
    const responseRate = appliedJobs.length > 0
      ? Math.round((jobsWithInterviews.length / appliedJobs.length) * 100)
      : 0

    // This week's applications
    const weekStart = new Date()
    weekStart.setDate(weekStart.getDate() - weekStart.getDay()) // Start of week (Sunday)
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
```

---

### Step 3.2: Create New API Routes

**File:** `src/app/api/jobs/list/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { JobTrackerService } from '@/lib/services/job-tracker-service'

export async function GET(req: NextRequest) {
  try {
    const session = await getSession(req)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)

    // Parse filters from query params
    const filters = {
      status: searchParams.get('status')?.split(','),
      search: searchParams.get('search') || undefined,
      // Add more filters...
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
```

**File:** `src/app/api/jobs/track/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { JobTrackerService } from '@/lib/services/job-tracker-service'
import { z } from 'zod'

const createJobSchema = z.object({
  company: z.string().min(1),
  jobTitle: z.string().min(1),
  jobUrl: z.string().url().optional(),
  status: z.enum(['GREEN', 'YELLOW', 'RED']).optional(),
  dateApplied: z.string().datetime().optional(),
  salary: z.string().optional(),
  location: z.string().optional(),
  jobDescription: z.string().optional(),
  priority: z.enum(['HIGH', 'MEDIUM', 'LOW']).optional(),
  recruiterName: z.string().optional(),
  recruiterEmail: z.string().email().optional(),
  applicationSource: z.string().optional(),
  notes: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await getSession(req)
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
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating job:', error)
    return NextResponse.json(
      { error: 'Failed to create job' },
      { status: 500 }
    )
  }
}
```

**File:** `src/app/api/jobs/[id]/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession(req)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const job = await prisma.jobApplication.findFirst({
      where: {
        id: params.id,
        userId: session.userId,
      },
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
        },
      },
    })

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

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Update job logic...
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Delete job logic...
}
```

---

### Step 3.3: Build Kanban Board Component

**File:** `src/components/job-tracker/kanban-board.tsx`

```tsx
'use client'

import { useState } from 'react'
import { DndContext, DragEndEvent } from '@dnd-kit/core'
import { JobCard } from './job-card'
import { JobDetailModal } from './job-detail-modal'

interface Job {
  id: string
  company: string
  jobTitle: string
  status: 'GREEN' | 'YELLOW' | 'RED'
  dateApplied: Date | null
  priority: string
  // ... other fields
}

const STAGES = [
  { id: 'SAVED', label: 'Saved', color: 'blue' },
  { id: 'APPLIED', label: 'Applied', color: 'yellow' },
  { id: 'INTERVIEW', label: 'Interview', color: 'green' },
  { id: 'OFFER', label: 'Offer', color: 'emerald' },
  { id: 'REJECTED', label: 'Rejected', color: 'red' },
]

export function KanbanBoard({ jobs }: { jobs: Job[] }) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)

  // Group jobs by stage (derive from status + other fields)
  const jobsByStage = STAGES.reduce((acc, stage) => {
    acc[stage.id] = jobs.filter(job => deriveStage(job) === stage.id)
    return acc
  }, {} as Record<string, Job[]>)

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const jobId = active.id as string
    const newStage = over.id as string

    // Update job status via API
    await fetch(`/api/jobs/${jobId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage: newStage }),
    })

    // Refresh jobs list...
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map(stage => (
          <div key={stage.id} className="flex-shrink-0 w-80">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full bg-${stage.color}-500`} />
                {stage.label}
                <span className="ml-auto text-sm text-gray-500">
                  {jobsByStage[stage.id].length}
                </span>
              </h3>

              <div className="space-y-3">
                {jobsByStage[stage.id].map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onClick={() => setSelectedJob(job)}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </DndContext>
  )
}

function deriveStage(job: Job): string {
  // Logic to map job fields to stage
  // This is simplified; real logic would be more complex
  if (!job.dateApplied) return 'SAVED'
  if (job.status === 'RED') return 'REJECTED'
  // ... more logic
  return 'APPLIED'
}
```

**Install dependencies:**
```bash
npm install @dnd-kit/core @dnd-kit/sortable
```

---

### Step 3.4: Build Job Card Component

**File:** `src/components/job-tracker/job-card.tsx`

```tsx
'use client'

import { useDraggable } from '@dnd-kit/core'
import { BriefcaseIcon, CalendarIcon } from '@heroicons/react/24/outline'

interface JobCardProps {
  job: {
    id: string
    company: string
    jobTitle: string
    status: 'GREEN' | 'YELLOW' | 'RED'
    dateApplied: Date | null
    priority?: string
    nextAction?: string
  }
  onClick: () => void
}

export function JobCard({ job, onClick }: JobCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: job.id,
  })

  const daysInStage = job.dateApplied
    ? Math.floor((Date.now() - job.dateApplied.getTime()) / (1000 * 60 * 60 * 24))
    : 0

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={onClick}
      className={`
        bg-white border border-gray-200 rounded-lg p-4 cursor-pointer
        hover:shadow-md transition-shadow
        ${isDragging ? 'opacity-50' : ''}
      `}
    >
      {/* Status badge */}
      <div className="flex items-start justify-between mb-2">
        <div className={`
          w-2 h-2 rounded-full
          ${job.status === 'GREEN' ? 'bg-green-500' : ''}
          ${job.status === 'YELLOW' ? 'bg-yellow-500' : ''}
          ${job.status === 'RED' ? 'bg-red-500' : ''}
        `} />

        {/* Priority stars */}
        {job.priority && (
          <div className="text-yellow-500 text-sm">
            {'★'.repeat(job.priority === 'HIGH' ? 3 : job.priority === 'MEDIUM' ? 2 : 1)}
          </div>
        )}
      </div>

      {/* Job info */}
      <h4 className="font-semibold text-gray-900 mb-1 line-clamp-1">
        {job.jobTitle}
      </h4>
      <p className="text-sm text-gray-600 mb-3 line-clamp-1">
        {job.company}
      </p>

      {/* Metadata */}
      {job.dateApplied && (
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <CalendarIcon className="w-3 h-3" />
          <span>{daysInStage} days in stage</span>
        </div>
      )}

      {/* Next action */}
      {job.nextAction && (
        <div className="text-xs text-blue-600 bg-blue-50 rounded px-2 py-1">
          {job.nextAction}
        </div>
      )}
    </div>
  )
}
```

---

### Step 3.5: Build Job Detail Modal

**File:** `src/components/job-tracker/job-detail-modal.tsx`

```tsx
'use client'

import { Dialog } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { ActivityTimeline } from './activity-timeline'

interface JobDetailModalProps {
  job: {
    id: string
    company: string
    jobTitle: string
    status: string
    jobUrl?: string
    salary?: string
    location?: string
    jobDescription?: string
    recruiterName?: string
    recruiterEmail?: string
    notes?: string
    activities?: any[]
  }
  onClose: () => void
}

export function JobDetailModal({ job, onClose }: JobDetailModalProps) {
  return (
    <Dialog open={true} onClose={onClose} className="relative z-50">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-4xl w-full bg-white rounded-xl shadow-xl max-h-[90vh] overflow-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-start justify-between">
            <div>
              <Dialog.Title className="text-2xl font-semibold">
                {job.jobTitle}
              </Dialog.Title>
              <p className="text-gray-600">{job.company}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-6 space-y-6">
            {/* Key details */}
            <div className="grid grid-cols-2 gap-4">
              {job.salary && (
                <div>
                  <label className="text-sm text-gray-600">Salary</label>
                  <p className="font-medium">{job.salary}</p>
                </div>
              )}

              {job.location && (
                <div>
                  <label className="text-sm text-gray-600">Location</label>
                  <p className="font-medium">{job.location}</p>
                </div>
              )}
            </div>

            {/* Contacts */}
            {(job.recruiterName || job.recruiterEmail) && (
              <div>
                <h3 className="font-semibold mb-2">Contact</h3>
                <div className="bg-gray-50 rounded p-3">
                  {job.recruiterName && <p>{job.recruiterName}</p>}
                  {job.recruiterEmail && (
                    <a href={`mailto:${job.recruiterEmail}`} className="text-blue-600">
                      {job.recruiterEmail}
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Job description */}
            {job.jobDescription && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <div className="bg-gray-50 rounded p-4 max-h-60 overflow-auto">
                  <p className="text-sm whitespace-pre-wrap">{job.jobDescription}</p>
                </div>
              </div>
            )}

            {/* Notes */}
            {job.notes && (
              <div>
                <h3 className="font-semibold mb-2">Notes</h3>
                <p className="text-sm">{job.notes}</p>
              </div>
            )}

            {/* Activity timeline */}
            <div>
              <h3 className="font-semibold mb-2">Activity</h3>
              <ActivityTimeline activities={job.activities || []} />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t">
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Edit Job
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
                Add Note
              </button>
              {job.jobUrl && (
                <a
                  href={job.jobUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  View Posting →
                </a>
              )}
            </div>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  )
}
```

---

## Phase 4: Dashboard Refactor

### Step 4.1: Rebuild Dashboard Page

**File:** `src/app/(app)/dashboard/page.tsx`

```tsx
import { MetricCard } from '@/components/analytics/metric-card'
import { GoalTracker } from '@/components/analytics/goal-tracker'
import { NextActionsList } from '@/components/analytics/next-actions-list'
import { PipelineChart } from '@/components/analytics/pipeline-chart'
import { JobTrackerService } from '@/lib/services/job-tracker-service'
import { getSession } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect('/signin')

  const stats = await JobTrackerService.getStats(session.userId)
  const profile = await prisma.profile.findUnique({
    where: { userId: session.userId },
  })

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          title="Jobs Tracked"
          value={stats.totalJobs}
          icon="briefcase"
        />
        <MetricCard
          title="This Week"
          value={stats.thisWeekJobs}
          subtitle={`Goal: ${profile?.weeklyApplicationGoal || 10}`}
          icon="calendar"
        />
        <MetricCard
          title="Response Rate"
          value={`${stats.responseRate}%`}
          subtitle={`${stats.interviewsScheduled} interviews`}
          icon="chart"
        />
        <MetricCard
          title="Active"
          value={stats.jobsByStatus.green}
          subtitle={`${stats.jobsByStatus.yellow} need attention`}
          icon="check"
        />
      </div>

      {/* Goal tracker */}
      <GoalTracker
        current={stats.thisWeekJobs}
        goal={profile?.weeklyApplicationGoal || 10}
      />

      {/* Pipeline visualization */}
      <PipelineChart jobs={stats.jobsByStatus} />

      {/* Next actions */}
      <NextActionsList userId={session.userId} />

      {/* Quick actions */}
      <div className="flex gap-3">
        <a
          href="/job-tracker?action=add"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Add Job
        </a>
        <a
          href="/job-tracker"
          className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
        >
          View All Jobs
        </a>
        <a
          href="/ai-coach"
          className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
        >
          Ask AI Coach
        </a>
      </div>
    </div>
  )
}
```

---

## Phase 5: Testing & Deployment

### Step 5.1: Testing Checklist

**Database:**
- [ ] Migration ran successfully without data loss
- [ ] All new fields (contacts, activities) working
- [ ] Old models fully removed from schema

**API Routes:**
- [ ] GET /api/jobs/list returns jobs with filters
- [ ] POST /api/jobs/track creates job + activity log
- [ ] PUT /api/jobs/[id] updates job
- [ ] GET /api/jobs/stats returns correct analytics

**UI Components:**
- [ ] Kanban board displays jobs correctly
- [ ] Drag-and-drop updates job status
- [ ] Job detail modal shows all fields
- [ ] Quick add modal creates jobs
- [ ] Activity timeline displays chronologically

**Dashboard:**
- [ ] Metrics display correctly
- [ ] Goal tracker shows progress
- [ ] Next actions list prioritizes correctly

**Responsive Design:**
- [ ] Mobile view works (test on iPhone/Android)
- [ ] Tablet view works
- [ ] Desktop view works
- [ ] All touch targets >= 44x44px on mobile

**Accessibility:**
- [ ] Keyboard navigation works (Tab, Enter, Esc)
- [ ] Screen reader compatible (test with VoiceOver/NVDA)
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)
- [ ] Focus indicators visible

---

### Step 5.2: Deployment

```bash
# 1. Commit all changes
git add .
git commit -m "Refactor: Strip unused features, rebuild job tracker dashboard"

# 2. Push to GitHub
git push origin main

# 3. Vercel auto-deploys (if connected)
# Check deployment logs for errors

# 4. Run migration on production database
# (If using Vercel Postgres or Neon, use Prisma Migrate)
npx prisma migrate deploy

# 5. Monitor for errors in Vercel logs
vercel logs
```

---

## Phase 6: Chrome Extension (Future)

**Note:** This is Phase 2, separate from dashboard refactor. Can start in parallel once dashboard is stable.

### Extension Architecture Overview

**Files structure:**
```
career-forward-extension/
├── manifest.json
├── background.js (service worker)
├── content/
│   ├── linkedin.js
│   ├── indeed.js
│   ├── usajobs.js
│   └── generic.js
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
└── assets/
    └── icons/
```

**Key features:**
1. Detect "Apply" buttons on LinkedIn, Indeed, USAJobs
2. Show floating popup: "Add to Career Forward?"
3. Auto-populate company, title, URL from page
4. Sync to Career Forward API (POST /api/jobs/track)
5. Show success notification

**Implementation plan saved for Phase 2.**

---

## Summary

**Completed in this plan:**
1. ✅ Database cleanup (remove 15+ unused models)
2. ✅ Enhanced JobApplication model (contacts, activities, metadata)
3. ✅ API routes (list, track, individual job CRUD)
4. ✅ Service layer (JobTrackerService with analytics)
5. ✅ UI components (Kanban, job cards, detail modal, timeline)
6. ✅ Dashboard redesign (metrics, goals, next actions)
7. ✅ Testing checklist
8. ✅ Deployment steps

**Next steps:**
1. Execute Phase 1-5 sequentially
2. Test thoroughly with real users (AJC clients)
3. Gather feedback and iterate
4. Begin Phase 6 (Chrome extension) if approved

**Timeline estimate:**
- Phase 1 (Database): 1-2 days
- Phase 2 (Frontend cleanup): 1-2 days
- Phase 3 (Job tracker rebuild): 1-2 weeks
- Phase 4 (Dashboard): 3-5 days
- Phase 5 (Testing & deployment): 2-3 days

**Total: 3-4 weeks for complete refactor**

---

## Open Questions for User

1. **Waitlist feature:** Keep or remove? (Is product already live?)

2. **Success stories:** Keep admin management, or simplify to static testimonials?

3. **Free tier job limit:** Should there be a limit? (e.g., 25 jobs for free, unlimited for premium)

4. **Premium price point:** Confirm $4.99/mo for job seekers, or keep free with coach subscriptions?

5. **Email notifications:** What events should trigger emails?
   - Daily digest?
   - Follow-up reminders?
   - Weekly summary?

6. **Public marketing pages:** Keep /about, /contact, /faq? Or strip to just landing page?

7. **Notifications model:** Remove entirely or keep for job reminders?

---

**Ready to begin implementation? Review this plan and let me know what to start with!**

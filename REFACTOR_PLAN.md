# Career Forward Dashboard Refactoring Plan

## Executive Summary
Transform Career Forward from full-featured workforce platform into focused **Job Seeker CRM** with Chrome extension integration.

**Core Vision:**
- Dashboard = "Home Base" (manage tracked jobs, get AI guidance)
- Extension = "Field Gear" (add jobs while browsing LinkedIn/Indeed/USAJobs)

---

## ✅ KEEP - Core Dashboard Features

### 1. Job Tracker (PRIMARY FEATURE)
**Keep these components:**
- `/src/app/(app)/job-tracker/page.tsx` - Main job tracker page
- `/src/components/job-board/` - Job listing components (repurpose for tracked jobs)
- Job application context (`/src/lib/job-applications-context.tsx`)

**Database models to keep:**
- `JobApplication` - Core tracking with status (GREEN/YELLOW/RED)
- Store: company, title, status, notes, dates, industry, platform

**API routes to keep:**
- `GET /api/jobs/stats` - Dashboard statistics
- New route needed: `POST /api/jobs/track` - Add job from extension
- New route needed: `GET /api/jobs/list` - Get tracked jobs with filters

**Refactor needed:**
- Simplify UI to focus on CRM-style job management
- Kanban view by status (Applied → Interviewing → Offer → Rejected)
- Timeline view of application history
- Quick note-taking on each job
- Status transitions with date tracking

### 2. AI Coach (PREMIUM FEATURE)
**Keep these components:**
- `/src/app/(app)/ai-coach/page.tsx` - Chat interface
- `/src/app/api/ai-coach/chat/route.ts` - Claude API integration
- Chat widget component

**Database models to keep:**
- AI message tracking for rate limiting
- User subscription tier checks

**Refactor needed:**
- Context-aware coaching based on tracked jobs
- Suggestions based on job status (e.g., "3 jobs in Yellow status - want help following up?")
- Integration with job tracker data

### 3. Onboarding & User Profile
**Keep these components:**
- `/src/app/onboarding/page.tsx` - Initial user setup
- `/src/app/(app)/settings/page.tsx` - User settings
- Profile management components

**Database models to keep:**
- `User` - Core authentication
- `Profile` - Name, career goal, industry, experience level
- `Session` - JWT session management

**Questions to ask during onboarding:**
- Name, email, password
- Career goal / target role
- Industry preference
- Current employment status
- How long have you been job searching?
- Experience level (entry/mid/senior)

**Refactor needed:**
- Streamline onboarding to 1-2 pages max
- Focus on job search context questions
- Remove resume-related onboarding steps

### 4. Dashboard Home
**Keep these components:**
- `/src/app/(app)/dashboard/page.tsx` - Main dashboard
- Dashboard widgets system

**Refactor needed:**
- **Key Metrics Widget:**
  - Total jobs tracked
  - Jobs by status (Applied/Interviewing/Offer/Rejected)
  - Response rate (%)
  - Average time to response
  - This week's activity

- **Recent Activity Widget:**
  - Last 5 jobs added
  - Status changes
  - Notes added

- **AI Insights Widget (Premium):**
  - Jobs needing follow-up
  - Suggested next actions
  - Application quality score

- **Quick Actions:**
  - Add job manually
  - View all tracked jobs
  - Chat with AI Coach

### 5. Authentication System
**Keep entire auth system:**
- All `/src/app/(auth)/*` pages (login, register, password reset)
- `/src/lib/auth/` - Session management, password hashing
- All auth API routes

**No changes needed** - authentication is solid

---

## ❌ REMOVE - Features to Strip Out

### 1. Resume Builder (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/resume-builder/` - Entire folder
- `/src/components/resume-builder/` - All components
- `/src/lib/services/resume-parser.ts` - Resume parsing service
- All resume-related API routes:
  - `/api/resume/*` (6 routes)
  - `/api/ai/generate-summary`
  - `/api/ai/generate-bullets`
  - `/api/ai/enhance-bullet`
  - `/api/ai/ats-scan`
  - `/api/ai/match-job`
  - `/api/ai/suggest-skills`

**Database models to remove:**
- `Resume`
- `ResumeVersion`
- `TailoredResume`
- `CoverLetter`
- `ResumeTemplate`
- `Document`

**Justification:** Users can use external resume tools (Google Docs, Resume.io, etc.). We're focusing on job tracking, not resume creation.

### 2. Career Forward Score (COMPLETE REMOVAL)
**Delete these:**
- `/src/lib/services/scoring-service.ts` - Entire 100-point algorithm
- Score display components (ScoreCard, etc.)
- `/api/scores/calculate` - Scoring endpoint
- BLS API integration for market data

**Database models to remove:**
- `JobSeekerScore` - All scoring data

**Justification:** User explicitly requested to "completely scrap" the Career Forward Score. Focus shifts to simple job tracking CRM.

### 3. Job Board Aggregation (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/job-board/page.tsx` - Job board search
- `/src/lib/services/job-aggregation/` - JSearch & USAJobs integrations
- `/src/lib/services/job-sync/` - Job syncing service
- `/api/jobs/search` - Job search API
- `/api/jobs/sync` - Job sync API

**Database models to remove:**
- `JobListing` - Job board listings

**Justification:** Users will browse jobs on LinkedIn/Indeed/USAJobs directly. Extension will capture jobs they want to track. No need for in-app job board.

### 4. Interview Prep Module (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/interview-prep/page.tsx` - Interview prep page
- `/src/components/interview-prep/` - Components (if any)

**Database models to remove:**
- `TrainingTopic` - If used only for interview content
- `TrainingVideo` - If used only for interview content
- `TrainingResource` - If used only for interview content
- `VideoProgress` - Video watch tracking

**Justification:** Simplifying to core job tracking. Interview prep can be handled by AI Coach or external resources.

### 5. Assessments Module (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/assessments/page.tsx` - Career assessments page
- Assessment components

**Database models to remove:**
- `Assessment`
- `AssessmentCompletion`

**Justification:** Not core to job tracking CRM functionality.

### 6. Resources/Training (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/resources/page.tsx` - Training resources page
- Resource components

**Database models to keep or remove:**
- Review `TrainingTopic`, `TrainingVideo`, `TrainingResource` - remove if only used for removed features

**Justification:** Simplifying scope. AI Coach can provide guidance instead.

### 7. Achievements/Badges (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/achievements/page.tsx` - Achievements page
- Achievement components

**Database models to remove:**
- `UserAchievement`

**Justification:** Gamification not needed for professional job tracking tool.

### 8. Coach Portal (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/coach/*` - All coach pages (already blocked)
- Coach-specific components
- `/src/middleware.ts` - Coach route blocking (no longer needed)

**Database models to remove:**
- `CoachClient` - Coach-client relationships
- `CoachNote` - Coach notes

**Justification:** Pivoting away from B2B coach model. Focus on individual job seekers.

### 9. Messages Module (COMPLETE REMOVAL)
**Delete these:**
- `/src/app/(app)/messages/page.tsx` - Messaging page
- `/src/lib/job-seeker-messages-context.tsx` - Messages context

**Database models to remove:**
- `Notification` (if only used for messaging)

**Justification:** Not needed for job tracking. AI Coach replaces need for internal messaging.

### 10. Other Pages to Remove
**Delete these:**
- `/src/app/demo/page.tsx` - Demo mode (not needed)
- `/src/app/careers/page.tsx` - Careers listings (ironic for job search tool)
- `/src/app/pricing/page.tsx` - Pricing page (already redirects to coach)

---

## 🔄 REFACTOR - Keep but Simplify

### 1. Success Stories
**Current:** `/api/success-stories`, `/api/admin/success-stories`
**Refactor to:** Simple testimonials display on landing page
**Justification:** Good for marketing, but simplify admin workflow

### 2. Waitlist
**Current:** Waitlist with referral codes, admin export
**Decision:** Keep or remove?
**Recommendation:** Remove if product is launching. Keep if still in beta.

### 3. Dashboard Preferences
**Current:** Premium feature for customizable widgets
**Refactor to:** Simple layout preference (Kanban vs List vs Calendar view)
**Justification:** Simplified dashboard doesn't need complex customization

### 4. User Progress Tracking
**Database model:** `UserProgress` - 5-stage career quest tracking
**Decision:** Remove - no longer using 5-stage pathway model

---

## 📊 DATABASE MIGRATION PLAN

### Phase 1: Backup Current Database
```bash
# Export current production database
pg_dump $DATABASE_URL > career-forward-backup-$(date +%Y%m%d).sql
```

### Phase 2: Create Migration Script
**Remove these tables:**
- Resume-related: `Resume`, `ResumeVersion`, `TailoredResume`, `CoverLetter`, `ResumeTemplate`, `Document`
- Scoring: `JobSeekerScore`
- Job board: `JobListing`
- Training: `TrainingTopic`, `TrainingVideo`, `TrainingResource`, `VideoProgress`, `Assessment`, `AssessmentCompletion`
- Achievements: `UserAchievement`
- Coach: `CoachClient`, `CoachNote`
- Other: `UserProgress`, `Notification` (if messaging-only)

**Keep these tables:**
- User & Auth: `User`, `Profile`, `Session`, `VerificationToken`, `AuditLog`
- Job Tracking: `JobApplication`
- Success: `SuccessStory`
- Waitlist: `WaitlistEntry` (optional)
- Settings: `UserSessionState` (for draft saves)

**New columns to add to JobApplication:**
- `source` - Where job was added from (extension, manual, etc.)
- `applicationDate` - When they applied (might already exist)
- `lastFollowUpDate` - Last time they followed up
- `nextFollowUpDate` - Scheduled follow-up reminder
- `interviewDates` - JSON array of interview dates/types
- `salary` - Salary range or offer amount
- `jobUrl` - Link to original job posting
- `contactName` - Recruiter/hiring manager name
- `contactEmail` - Contact email

### Phase 3: Update Prisma Schema
1. Remove unused models from `/prisma/schema.prisma`
2. Update enums (remove unused values)
3. Run `npx prisma migrate dev --name strip-unused-features`
4. Run `npx prisma generate`

---

## 🎨 UI/UX REFACTORING PRIORITIES

### 1. Job Tracker Dashboard
**Current state:** Basic table view with stoplight colors
**Refactor to:**
- **Kanban Board View** (default)
  - Columns: Applied → Phone Screen → Interview → Offer → Rejected
  - Drag-and-drop status updates
  - Card shows: Company, Role, Days since applied, Last activity

- **List View** (alternative)
  - Sortable/filterable table
  - Quick actions (add note, change status, view details)

- **Calendar View** (alternative)
  - Show applications by date applied
  - Show interview dates
  - Show follow-up reminders

**Inspiration:**
- Trello/Linear (Kanban)
- Notion databases (List/Gallery/Calendar views)
- Pipedrive CRM (sales pipeline views)

### 2. Job Detail Modal/Page
**Show:**
- Company & role
- Status with status history timeline
- Application date
- Job description (if saved)
- Salary range
- Link to original posting
- Contact information
- Notes (chronological)
- Interview dates
- Follow-up reminders
- AI Coach suggestions for this job

**Actions:**
- Edit job details
- Add note
- Change status
- Set follow-up reminder
- Archive/delete
- Ask AI Coach about this job

### 3. AI Coach Integration
**Enhance with job context:**
- "I see you have 5 jobs in Applied status with no response after 7+ days. Want help crafting follow-up emails?"
- "You have an interview tomorrow for [Company] - [Role]. Want to practice common questions?"
- "You've been applying to 10+ jobs/week but low response rate. Want to review your approach?"

**Premium feature ideas:**
- Unlimited AI messages (free tier: 10/month)
- Job-specific coaching
- Application review/optimization
- Mock interview practice
- Salary negotiation guidance

### 4. Simplified Settings
**User preferences:**
- Name, email, password
- Career goal / target role
- Industry preference
- Notification preferences (email/push)
- Subscription management (upgrade/cancel)
- Account deletion

---

## 💰 PREMIUM MODEL DEFINITION

### Free Tier (Always Free)
**What's included:**
- ✅ Track up to 25 jobs
- ✅ Browser extension (LinkedIn, Indeed, USAJobs)
- ✅ Basic job tracking (status, notes, dates)
- ✅ Dashboard with basic stats
- ✅ 10 AI Coach messages per month

**Limitations:**
- ⚠️ 25 job limit
- ⚠️ Limited AI Coach usage
- ⚠️ No advanced analytics
- ⚠️ No follow-up reminders

### Premium Tier ($4.99/month)
**What's unlocked:**
- ✅ Unlimited job tracking
- ✅ Unlimited AI Coach messages
- ✅ Advanced analytics (response rates, time-to-interview, etc.)
- ✅ Automated follow-up reminders
- ✅ Email notifications for milestones
- ✅ Export jobs to CSV/PDF
- ✅ Priority support

**Value proposition:**
- "Track every opportunity without limits"
- "Your personal AI career coach, always available"
- "Never miss a follow-up again"

---

## 🚀 IMPLEMENTATION PHASES

### Phase 1: Database & Backend Cleanup (Week 1)
1. ✅ Create backup of production database
2. ✅ Update Prisma schema (remove unused models)
3. ✅ Create & run migration
4. ✅ Delete unused API routes
5. ✅ Delete unused service files
6. ✅ Update environment variables (remove BLS_API_KEY, etc.)

### Phase 2: Frontend Cleanup (Week 1-2)
1. ✅ Delete unused pages (/resume-builder, /assessments, /interview-prep, etc.)
2. ✅ Delete unused components
3. ✅ Update navigation (sidebar, header)
4. ✅ Update landing page copy/features
5. ✅ Simplify onboarding flow

### Phase 3: Job Tracker Refactor (Week 2-3)
1. ✅ Design new job tracker UI (Kanban/List/Calendar views)
2. ✅ Add new fields to JobApplication model
3. ✅ Build job detail modal
4. ✅ Implement status transitions
5. ✅ Add note-taking functionality
6. ✅ Add filtering/sorting

### Phase 4: Dashboard Refactor (Week 3-4)
1. ✅ Rebuild dashboard with new widgets
2. ✅ Key metrics display
3. ✅ Recent activity feed
4. ✅ Quick actions
5. ✅ AI insights widget (premium)

### Phase 5: AI Coach Enhancement (Week 4)
1. ✅ Add job context to AI Coach
2. ✅ Implement message rate limiting
3. ✅ Build premium upsell flow
4. ✅ Add job-specific coaching prompts

### Phase 6: Chrome Extension (Week 5-8)
*Separate from dashboard refactor - can start in parallel*
1. Build extension architecture
2. Implement job detection (LinkedIn/Indeed/USAJobs)
3. Build quick-add popup
4. Sync to Career Forward API
5. Test & refine

### Phase 7: Premium Features & Polish (Week 8-10)
1. Implement Stripe subscription flow
2. Add premium-only features (analytics, reminders, exports)
3. Build upgrade prompts
4. Polish UI/UX
5. User testing & feedback

---

## 📁 FILES TO DELETE (Complete List)

### Pages (21 files)
```
/src/app/demo/
/src/app/careers/
/src/app/pricing/
/src/app/(app)/resume-builder/
/src/app/(app)/assessments/
/src/app/(app)/interview-prep/
/src/app/(app)/resources/
/src/app/(app)/achievements/
/src/app/(app)/messages/
/src/app/(app)/job-board/
/src/app/(app)/coach/
```

### Components (estimate: 30+ files)
```
/src/components/resume-builder/
/src/components/interview-prep/ (if exists)
/src/components/assessments/ (if exists)
All coach-related components
Achievement components
Message components
```

### API Routes (18+ routes)
```
/src/app/api/resume/ (6 routes)
/src/app/api/ai/generate-summary/
/src/app/api/ai/generate-bullets/
/src/app/api/ai/enhance-bullet/
/src/app/api/ai/ats-scan/
/src/app/api/ai/match-job/
/src/app/api/ai/suggest-skills/
/src/app/api/scores/
/src/app/api/jobs/search/
/src/app/api/jobs/sync/
/src/app/api/debug-login/ (if not needed)
/src/app/api/full-login-test/ (if not needed)
/src/app/api/test-db/ (if not needed)
/src/app/api/test-session/ (if not needed)
```

### Services & Libraries (8+ files)
```
/src/lib/services/resume-parser.ts
/src/lib/services/scoring-service.ts
/src/lib/services/job-aggregation/
/src/lib/services/job-sync/
/src/lib/job-seeker-messages-context.tsx
/src/lib/demo-data.ts (if not needed)
Coach-related utilities
Achievement utilities
```

### Database Models (Prisma schema updates)
```
Remove from /prisma/schema.prisma:
- Resume, ResumeVersion, TailoredResume, CoverLetter
- ResumeTemplate, Document
- JobSeekerScore
- JobListing
- TrainingTopic, TrainingVideo, TrainingResource, VideoProgress
- Assessment, AssessmentCompletion
- UserAchievement
- CoachClient, CoachNote
- UserProgress
- Notification (if messaging-only)
```

### Middleware
```
/src/middleware.ts - Simplify (remove coach route blocking)
```

---

## 🔍 RESEARCH TASKS (Next Steps)

### 1. Job Seeker CRM UX Research
**Competitors to study:**
- **Huntr** - Job search tracker with Kanban boards
- **Teal** - Career growth platform with job tracker
- **JibberJobber** - CRM for job seekers
- **Careerflow** - LinkedIn job search toolkit
- **Notion Job Tracker templates** - Community-built solutions

**What to analyze:**
- How do they visualize job pipeline?
- What data do they track per job?
- How do they handle notes/activity?
- What analytics do they show?
- How do they price free vs premium?

### 2. Chrome Extension UX Research
**Competitors to study:**
- **Simplify** - Autofill job applications
- **Teal Job Tracker Extension** - Save jobs from LinkedIn
- **Careerflow LinkedIn Optimization** - LinkedIn analytics + job tracking
- **Job Search Tracker** - Simple job saving extension

**What to analyze:**
- How do they detect "Apply" buttons?
- What's the quick-add flow?
- How do they sync to dashboard?
- How do they handle different job sites?

### 3. Visual Design System Research
**Inspiration sources:**
- **Linear** - Clean, modern project management UI
- **Notion** - Flexible database views
- **Stripe Dashboard** - Data visualization
- **Pipedrive** - Sales CRM pipeline views

**What to analyze:**
- Color schemes for professional tools
- Typography choices
- Dashboard layouts
- Data visualization patterns
- Empty states & onboarding

---

## ✅ SUCCESS METRICS

### Product Metrics
- **Job tracking adoption:** % of users who track 5+ jobs
- **Retention:** 30-day active user rate
- **Premium conversion:** % free → premium in 30 days
- **Extension usage:** % of jobs added via extension vs manual

### User Experience Metrics
- **Time to first job tracked:** < 2 minutes
- **Jobs tracked per user:** Target 15-20 average
- **AI Coach engagement:** Messages per premium user
- **Response rate improvement:** Track user-reported interview/response rates

### Business Metrics
- **MRR growth:** Monthly recurring revenue
- **Churn rate:** % premium users who cancel
- **LTV:CAC ratio:** Lifetime value vs customer acquisition cost

---

## 📝 OPEN QUESTIONS FOR USER

1. **Waitlist feature:** Keep or remove? (Product already live?)

2. **Success stories:** Keep admin management? Or simplify to static testimonials?

3. **Dashboard preferences:** Keep customizable widgets, or force simple standard layout?

4. **Free tier job limit:** Is 25 jobs the right limit? (Too generous? Too restrictive?)

5. **Premium features:** Beyond unlimited jobs & AI, what else should premium include?
   - Resume review/critique?
   - Salary insights?
   - Company research summaries?
   - Interview prep materials?

6. **Email notifications:** What events should trigger emails?
   - Daily digest of activity?
   - Follow-up reminders?
   - Status milestones (e.g., "You got to interview stage!")?

7. **Public marketing pages:** Keep /about, /contact, /faq? Or strip to just landing page?

---

**Next Step:** Review this plan, answer open questions, then proceed with Phase 1 (Database & Backend Cleanup).

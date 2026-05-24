# Career Quest Platform - Route Audit Report
## Pre-Launch Lockdown Security Audit

**Generated:** 2026-05-23
**Project:** Career Quest Platform (Career Forward)
**Scope:** Next.js 16 application - All pages, API routes, and middleware

---

## Executive Summary

This audit identifies all routes that should be **KEPT** for public pre-launch MVP and routes that must be **DELETED** before launch. The platform currently has extensive auth/dashboard functionality that should not be accessible during the waitlist phase.

**Current Status:**
- Total Pages: 17 (mix of public and protected)
- Total API Routes: 26+ endpoints
- Middleware: 1 file (basic redirects)
- **HIGH RISK:** Multiple protected routes are accessible if authentication is bypassed

---

## 1. KEEP - Public Marketing Pages & Essential APIs

### Public Pages (Safe to Keep)
These pages have no authentication requirements and serve the public-facing product:

#### Root & Navigation
- **`/` (Landing Page)** → `/src/app/page.tsx`
  - Hero section, features showcase, pricing overview
  - CTAs link to `/waitlist`
  - No authentication checks
  - ✅ SAFE TO KEEP

- **`/waitlist` (Waitlist Signup)** → `/src/app/waitlist/page.tsx`
  - Waitlist registration form
  - Shows referral code generation
  - No auth required
  - ✅ SAFE TO KEEP

#### Static Marketing Pages
- **`/about`** → `/src/app/about/page.tsx`
  - Company/product information
  - No auth required
  - ✅ SAFE TO KEEP

- **`/contact`** → `/src/app/contact/page.tsx`
  - Contact form page
  - No auth required
  - ✅ SAFE TO KEEP

- **`/privacy`** → `/src/app/privacy/page.tsx`
  - Privacy policy
  - No auth required
  - ✅ SAFE TO KEEP

- **`/terms`** → `/src/app/terms/page.tsx`
  - Terms of service
  - No auth required
  - ✅ SAFE TO KEEP

- **`/faq`** → `/src/app/faq/page.tsx`
  - Frequently asked questions
  - No auth required
  - ✅ SAFE TO KEEP

- **`/careers`** → `/src/app/careers/page.tsx`
  - Career opportunities page
  - No auth required
  - ✅ SAFE TO KEEP

### Public API Endpoints (Safe to Keep)

#### Waitlist Management
- **`POST /api/waitlist`** → `/src/app/api/waitlist/route.ts`
  - Creates waitlist entries
  - No authentication required
  - Validates input with `waitlistSchema`
  - Sends confirmation email
  - Generates unique referral codes
  - **Line 19-230:** POST handler for signup
  - **Line 236-263:** GET handler returns public social proof (first name + region only)
  - ✅ SAFE TO KEEP - Core to MVP

- **`GET /api/waitlist`** → `/src/app/api/waitlist/route.ts` (GET branch)
  - Retrieves waitlist count and recent signups
  - Used for social proof display
  - No sensitive data exposed (only firstName, region, joinedAt)
  - ✅ SAFE TO KEEP

#### Contact Form
- **`POST /api/contact`** → `/src/app/api/contact/route.ts`
  - Handles contact form submissions
  - No authentication required
  - Validates with `contactSchema`
  - Saves to database
  - Sends email notification
  - ✅ SAFE TO KEEP

#### Stripe Webhook (Payment Processing)
- **`POST /api/subscription/webhook`** → `/src/app/api/subscription/webhook/route.ts`
  - Handles Stripe webhook events
  - No session authentication (uses Stripe signature verification instead)
  - **IMPORTANT:** Verify webhook secret is in environment variables
  - ✅ SAFE TO KEEP - Required for payment processing

### Middleware Configuration
- **`/src/middleware.ts`**
  - Blocks `/coach/*` routes → redirects to `/register/coach`
  - Blocks `/pricing` → redirects to `/register/coach`
  - Does NOT protect auth pages or dashboard
  - ⚠️ NEEDS ENHANCEMENT (see Security Risks section)

---

## 2. DELETE - Protected Routes & App-Specific Functionality

### Auth Pages (Immediately Accessible - VULNERABLE)
These should be deleted or completely hidden from the landing page:

#### Authentication & Registration
- **`/(auth)/signin`** → `/src/app/(auth)/signin/page.tsx`
  - Login page for existing users
  - Accessible at `/signin`
  - Should NOT exist during pre-launch
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/register`** → `/src/app/(auth)/register/page.tsx`
  - Generic registration page
  - Should NOT exist during pre-launch
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/register/seeker`** → `/src/app/(auth)/register/seeker/page.tsx`
  - Job seeker registration
  - Accessible at `/register/seeker`
  - Creates user accounts before launch
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/register/coach`** → `/src/app/(auth)/register/coach/page.tsx`
  - Coach (B2B) registration
  - Accessible at `/register/coach`
  - B2B side not launching Q2 2027
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/forgot-password`** → `/src/app/(auth)/forgot-password/page.tsx`
  - Password recovery flow
  - Accessible at `/forgot-password`
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/reset-password`** → `/src/app/(auth)/reset-password/page.tsx`
  - Password reset handler
  - 🔴 DELETE BEFORE LAUNCH

- **`/(auth)/verify-email`** → `/src/app/(auth)/verify-email/page.tsx`
  - Email verification flow
  - 🔴 DELETE BEFORE LAUNCH

#### Auth API Routes (All Require Deletion)
- **`POST /api/auth/login`** → `/src/app/api/auth/login/route.ts`
  - Session creation endpoint
  - Has rate limiting (5 attempts per 15 min, 30 min lockout)
  - **Lines 56-80:** Rate limiting logic
  - Creates session cookies
  - 🔴 DELETE - No user accounts exist yet

- **`POST /api/auth/register`** → `/src/app/api/auth/register/route.ts`
  - User account creation
  - Email verification token generation
  - Hashes passwords
  - **Line 8-40:** Validation and user checks
  - 🔴 DELETE - No registration should happen yet

- **`POST /api/auth/logout`** → `/src/app/api/auth/logout/route.ts`
  - Session cleanup
  - 🔴 DELETE

- **`POST /api/auth/verify-email`** → `/src/app/api/auth/verify-email/route.ts`
  - Email verification handler
  - 🔴 DELETE

- **`POST /api/auth/forgot-password`** → `/src/app/api/auth/forgot-password/route.ts`
  - Password reset request
  - 🔴 DELETE

- **`POST /api/auth/reset-password`** → `/src/app/api/auth/reset-password/route.ts`
  - Password reset completion
  - 🔴 DELETE

- **`POST /api/auth/change-password`** → `/src/app/api/auth/change-password/route.ts`
  - Authenticated password change
  - 🔴 DELETE

- **`POST /api/auth/delete-account`** → `/src/app/api/auth/delete-account/route.ts`
  - Account deletion
  - 🔴 DELETE

### App/Dashboard Pages (Protected - VULNERABLE if auth is bypassed)
These require authentication and should be completely removed:

#### Main App Routes
- **`/(app)/dashboard`** → `/src/app/(app)/dashboard/page.tsx`
  - Main user dashboard
  - Requires session
  - Shows job tracker, metrics
  - 🔴 DELETE BEFORE LAUNCH

- **`/(app)/job-tracker`** → `/src/app/(app)/job-tracker/page.tsx`
  - Job application tracking interface
  - Protected by `/(app)` layout
  - 🔴 DELETE BEFORE LAUNCH

- **`/(app)/ai-coach`** → `/src/app/(app)/ai-coach/page.tsx`
  - AI coaching interface
  - Protected by `/(app)` layout
  - 🔴 DELETE BEFORE LAUNCH

- **`/(app)/settings`** → `/src/app/(app)/settings/page.tsx`
  - User settings/preferences
  - Protected by `/(app)` layout
  - 🔴 DELETE BEFORE LAUNCH

- **`/(app)/admin`** → `/src/app/(app)/admin/page.tsx`
  - Admin dashboard for waitlist management
  - Shows: waitlist stats, recent entries, export buttons
  - **Lines 27-40:** Fetches from `/api/admin/waitlist`
  - Checks admin role: `if (user?.role !== "ADMIN")`
  - ⚠️ Currently protected by role check, but `/register/coach` could be entry point
  - 🔴 DELETE BEFORE LAUNCH

#### Onboarding
- **`/onboarding`** → `/src/app/onboarding/page.tsx`
  - Multi-step profile setup
  - Accessible to authenticated users
  - Resume upload, work history, career goals
  - 🔴 DELETE BEFORE LAUNCH

### Admin API Routes (All Require Deletion)
- **`GET /api/admin/waitlist`** → `/src/app/api/admin/waitlist/route.ts`
  - Admin-only waitlist data endpoint
  - Requires admin role check
  - **Lines 8-26:** Role validation (`user?.role !== "ADMIN"`)
  - Exposes PII (email addresses of waitlist members)
  - 🔴 DELETE - Admin features launch later

- **`GET /api/admin/waitlist/export`** → `/src/app/api/admin/waitlist/export/route.ts`
  - CSV export of waitlist
  - Admin-only
  - Exposes all waitlist data
  - 🔴 DELETE

- **`POST /api/admin/success-stories`** → `/src/app/api/admin/success-stories/route.ts`
  - Admin-only success story management
  - 🔴 DELETE

### User/Profile API Routes (All Require Deletion)
- **`GET /api/user`** → `/src/app/api/user/route.ts`
  - Returns authenticated user profile
  - Requires session
  - Shows subscription info, role, dates
  - 🔴 DELETE - No users exist yet

- **`POST /api/profile`** → `/src/app/api/profile/route.ts`
  - Update user profile
  - Protected by `getCurrentSession()`
  - 🔴 DELETE

- **`POST /api/profile/picture`** → `/src/app/api/profile/picture/route.ts`
  - Upload profile picture
  - Protected by `getCurrentSession()`
  - 🔴 DELETE

### Dashboard/Session APIs (All Require Deletion)
- **`GET/POST /api/session-state`** → `/src/app/api/session-state/route.ts`
  - Tracks user's last page visited
  - Stores draft data
  - **Lines 6-10:** Requires session
  - **Lines 45-82:** Updates session state
  - Used for resuming workflows
  - 🔴 DELETE - No sessions during pre-launch

- **`POST /api/dashboard/preferences`** → `/src/app/api/dashboard/preferences/route.ts`
  - User theme/preference settings
  - Protected by `getCurrentSession()`
  - 🔴 DELETE

### AI Coach API (Requires Authentication)
- **`POST /api/ai-coach/chat`** → `/src/app/api/ai-coach/chat/route.ts`
  - AI conversation endpoint
  - **Lines 15-20:** Requires `getCurrentSession()`
  - Has daily limits (5 free, unlimited for premium)
  - Uses OpenAI API
  - 🔴 DELETE - No authenticated users yet

### Subscription/Payment APIs
- **`POST /api/subscription/checkout`** → `/src/app/api/subscription/checkout/route.ts`
  - Stripe checkout session creation
  - Requires authenticated user
  - 🔴 DELETE - No subscriptions during pre-launch

- **`GET /api/subscription/status`** → `/src/app/api/subscription/status/route.ts`
  - Check subscription status
  - Protected by session check
  - 🔴 DELETE

### Job Board APIs (App-specific)
- **`GET /api/jobs`** → `/src/app/api/jobs/route.ts`
  - List user's tracked jobs
  - **Lines 7-12:** Requires session: `if (!session) return 401`
  - Supports filtering by status, priority
  - 🔴 DELETE - No users to track jobs

- **`GET /api/jobs/[id]`** → `/src/app/api/jobs/[id]/route.ts`
  - Single job detail
  - Protected by session
  - 🔴 DELETE

- **`GET /api/jobs/stats`** → `/src/app/api/jobs/stats/route.ts`
  - Job tracking statistics
  - Protected by session
  - 🔴 DELETE

### Lead Capture APIs
- **`POST /api/pricing-lead`** → `/src/app/api/pricing-lead/route.ts`
  - Captures user interest in pricing
  - May or may not require auth (needs verification)
  - 🔴 REVIEW & DELETE - Clarify scope

- **`GET /api/success-stories`** → `/src/app/api/success-stories/route.ts`
  - Public success story display
  - May be safe for public marketing
  - 🟡 CLARIFY - Is this public or admin-only?

---

## 3. SECURITY RISKS - Routes That Can Bypass Landing Page

### Critical Vulnerabilities

#### 1. Auth Pages Directly Accessible
**Risk Level:** 🔴 CRITICAL
- Users can navigate directly to `/signin`, `/register`, `/register/seeker`
- No middleware preventing access
- Even though no accounts can be created (requires valid auth), the pages shouldn't be accessible
- **Fix:** Delete auth pages entirely OR add middleware to redirect to `/waitlist`

**Affected Routes:**
```
/(auth)/signin       → /src/app/(auth)/signin/page.tsx
/(auth)/register     → /src/app/(auth)/register/page.tsx
/(auth)/register/seeker → /src/app/(auth)/register/seeker/page.tsx
/(auth)/register/coach  → /src/app/(auth)/register/coach/page.tsx
/(auth)/forgot-password → /src/app/(auth)/forgot-password/page.tsx
/(auth)/reset-password  → /src/app/(auth)/reset-password/page.tsx
/(auth)/verify-email    → /src/app/(auth)/verify-email/page.tsx
```

#### 2. App Pages Require Session But No Public Redirect
**Risk Level:** 🔴 CRITICAL
- Routes like `/dashboard`, `/job-tracker`, `/ai-coach`, `/settings` require authentication
- If accessed without session, they may break or show error
- Should have middleware redirect to `/waitlist`

**Affected Routes:**
```
/(app)/dashboard    → Protected by getCurrentSession() internally
/(app)/job-tracker  → Protected by getCurrentSession() internally
/(app)/ai-coach     → Protected by getCurrentSession() internally
/(app)/settings     → Protected by getCurrentSession() internally
```

#### 3. Onboarding Route Not Protected by Middleware
**Risk Level:** 🟡 HIGH
- `/onboarding` is directly accessible
- Requires auth, but no middleware prevents direct navigation
- **Fix:** Add middleware redirect for `/onboarding*`

#### 4. Admin Dashboard Accessible if Role Bypass Exists
**Risk Level:** 🟡 HIGH
- `/admin` relies on role-based access control in `getCurrentSession()`
- If session validation is bypassed, admin data could be exposed
- **Fix:** Add middleware to block all `/admin` routes

#### 5. API Endpoints Exposed
**Risk Level:** 🟡 MEDIUM-HIGH
- Many API endpoints require auth but can be called directly if session token is obtained
- Example: `/api/user`, `/api/user/route.ts` returns user data
- Attackers could enumerate endpoints
- **Fix:** All protected APIs should return 401 Unauthorized consistently

#### 6. Stripe Webhook Callable with Invalid Signature
**Risk Level:** 🟡 MEDIUM
- `/api/subscription/webhook` validates Stripe signature
- If webhook secret is missing, it returns 500
- **Fix:** Verify `STRIPE_WEBHOOK_SECRET` is set in environment

### Middleware Audit

**Current Middleware:** `/src/middleware.ts`

```typescript
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block /coach/* → redirects to /register/coach (CREATES LOOP!)
  if (pathname.startsWith('/coach')) {
    return NextResponse.redirect(new URL('/register/coach', request.url));
  }

  // Block /pricing → redirects to /register/coach
  if (pathname === '/pricing') {
    return NextResponse.redirect(new URL('/register/coach', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/coach/:path*', '/pricing'],
};
```

**Problems:**
1. ⚠️ **Redirect Loop Risk:** `/coach` redirects to `/register/coach` but `/register/coach` still exists and is accessible
2. ❌ **Missing Protections:**
   - Does NOT block `/signin`, `/register`, `/register/seeker`
   - Does NOT block `/(auth)/*` routes
   - Does NOT block `/(app)/*` routes
   - Does NOT block `/onboarding`
   - Does NOT block protected API endpoints

**Recommended Middleware Config:**
```typescript
export const config = {
  matcher: [
    // Auth pages
    '/signin',
    '/register/:path*',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    // App pages (protected dashboard)
    '/dashboard',
    '/job-tracker',
    '/ai-coach',
    '/settings',
    '/onboarding',
    '/admin/:path*',
    // Coach routes (B2B - not launching yet)
    '/coach/:path*',
    '/pricing',
  ],
};
```

---

## 4. Comprehensive Deletion Checklist

### Pages to Delete (17 total)
```
DELETE: /src/app/(auth)/signin/page.tsx
DELETE: /src/app/(auth)/register/page.tsx
DELETE: /src/app/(auth)/register/seeker/page.tsx
DELETE: /src/app/(auth)/register/coach/page.tsx
DELETE: /src/app/(auth)/forgot-password/page.tsx
DELETE: /src/app/(auth)/reset-password/page.tsx
DELETE: /src/app/(auth)/verify-email/page.tsx
DELETE: /src/app/(app)/dashboard/page.tsx
DELETE: /src/app/(app)/job-tracker/page.tsx
DELETE: /src/app/(app)/ai-coach/page.tsx
DELETE: /src/app/(app)/settings/page.tsx
DELETE: /src/app/(app)/admin/page.tsx
DELETE: /src/app/onboarding/page.tsx
DELETE: /src/app/(dashboard)/* (entire directory if it exists)
DELETE: /src/app/(public)/* (entire directory if it exists)
```

### API Routes to Delete (26 total)
```
DELETE: /src/app/api/auth/login/route.ts
DELETE: /src/app/api/auth/register/route.ts
DELETE: /src/app/api/auth/logout/route.ts
DELETE: /src/app/api/auth/verify-email/route.ts
DELETE: /src/app/api/auth/forgot-password/route.ts
DELETE: /src/app/api/auth/reset-password/route.ts
DELETE: /src/app/api/auth/change-password/route.ts
DELETE: /src/app/api/auth/delete-account/route.ts
DELETE: /src/app/api/admin/waitlist/route.ts
DELETE: /src/app/api/admin/waitlist/export/route.ts
DELETE: /src/app/api/admin/success-stories/route.ts
DELETE: /src/app/api/user/route.ts
DELETE: /src/app/api/subscription/status/route.ts
DELETE: /src/app/api/subscription/checkout/route.ts
DELETE: /src/app/api/dashboard/preferences/route.ts
DELETE: /src/app/api/profile/picture/route.ts
DELETE: /src/app/api/profile/route.ts
DELETE: /src/app/api/session-state/route.ts
DELETE: /src/app/api/ai-coach/chat/route.ts
DELETE: /src/app/api/jobs/route.ts
DELETE: /src/app/api/jobs/[id]/route.ts
DELETE: /src/app/api/jobs/stats/route.ts
DELETE: /src/app/api/pricing-lead/route.ts
DELETE: /src/app/api/success-stories/route.ts (CLARIFY first)
```

### Directories to Delete (if empty after file deletions)
```
DELETE: /src/app/(auth)
DELETE: /src/app/(app)
DELETE: /src/app/(dashboard)
DELETE: /src/app/(public)
DELETE: /src/app/api/auth
DELETE: /src/app/api/admin
DELETE: /src/app/api/subscription
DELETE: /src/app/api/profile
DELETE: /src/app/api/dashboard
DELETE: /src/app/api/user
DELETE: /src/app/api/session-state
DELETE: /src/app/api/ai-coach
DELETE: /src/app/api/jobs
```

### Layouts to Delete
```
DELETE: /src/app/(app)/layout.tsx
DELETE: /src/app/(app)/admin/layout.tsx
DELETE: /src/app/waitlist/layout.tsx (if it doesn't contain essential styling)
```

---

## 5. Files to KEEP

### Pages (7 total)
```
KEEP: /src/app/page.tsx (Landing page)
KEEP: /src/app/waitlist/page.tsx (Waitlist signup)
KEEP: /src/app/about/page.tsx
KEEP: /src/app/contact/page.tsx
KEEP: /src/app/privacy/page.tsx
KEEP: /src/app/terms/page.tsx
KEEP: /src/app/faq/page.tsx
KEEP: /src/app/careers/page.tsx
```

### API Routes (3 total)
```
KEEP: /src/app/api/waitlist/route.ts (POST & GET)
KEEP: /src/app/api/contact/route.ts
KEEP: /src/app/api/subscription/webhook/route.ts
```

### Layouts
```
KEEP: /src/app/layout.tsx (Root layout)
```

### Middleware
```
KEEP: /src/middleware.ts (but needs enhancement)
```

---

## 6. Recommended Pre-Launch Actions

### Phase 1: Immediate Deletion (Before any public access)
1. Delete all `/(auth)/*` pages
2. Delete all `/(app)/*` pages
3. Delete all `/(dashboard)/*` pages (if exists)
4. Delete all `/(public)/*` pages (if exists)
5. Delete `/onboarding` page
6. Delete all auth API routes

### Phase 2: Update Middleware
Replace `/src/middleware.ts` with enhanced protection:
- Redirect `/signin`, `/register/*`, `/(auth)/*` to `/waitlist`
- Redirect `/dashboard`, `/job-tracker`, `/ai-coach`, `/settings`, `/admin`, `/onboarding` to `/`
- Remove redirect loop for `/coach` → consider 404 instead

### Phase 3: Verify API Security
1. Audit all remaining API routes for proper authentication checks
2. Test that unauthenticated requests return 401
3. Test that Stripe webhook is properly signed
4. Verify environment variables for secrets

### Phase 4: Component Cleanup
1. Search for references to deleted routes in components
2. Remove navigation links to `/signin`, `/register`, `/dashboard`, etc.
3. Update header/footer navigation to only show: Home, About, Contact, Privacy, Terms, FAQ, Waitlist

### Phase 5: Testing
1. Verify all 7 public pages load correctly
2. Test that direct navigation to deleted routes results in 404 or redirect
3. Test that waitlist signup works end-to-end
4. Test that contact form works end-to-end
5. Test that Stripe webhook can be triggered (with test mode)

---

## 7. Component File Audit

### Components Referencing Protected Routes

Search for these patterns in `/src/components/`:
- `href="/signin"` → Remove or redirect to `/waitlist`
- `href="/register"` → Remove or redirect to `/waitlist`
- `href="/dashboard"` → Remove
- `href="/job-tracker"` → Remove
- `href="/admin"` → Remove
- `href="/onboarding"` → Remove
- `useRouter().push('/dashboard')` → Remove or update
- `useRouter().push('/signin')` → Remove or update

**Files to Review:**
```
/src/components/app/* (entire app component folder - may be unused)
/src/components/landing/* (verify all links point to public pages)
/src/lib/* (check for auth-dependent utilities)
```

---

## Summary Table

| Category | Count | Status |
|----------|-------|--------|
| **PUBLIC PAGES** | 8 | ✅ KEEP |
| **PROTECTED PAGES** | 9 | 🔴 DELETE |
| **PUBLIC APIs** | 3 | ✅ KEEP |
| **PROTECTED APIs** | 23 | 🔴 DELETE |
| **SECURITY RISKS FOUND** | 6 | ⚠️ FIX |

**Total Routes:** 43
**Routes to Keep:** 11
**Routes to Delete:** 32
**Risk Score:** 🔴 CRITICAL (Multiple unprotected entry points)

---

## Appendix: Route Protection Status

### Public Routes (No Auth Required)
- ✅ `GET /` - Landing page
- ✅ `GET /waitlist` - Waitlist signup page
- ✅ `POST /api/waitlist` - Waitlist submission
- ✅ `GET /api/waitlist` - Waitlist social proof
- ✅ `POST /api/contact` - Contact form
- ✅ `GET /about` - About page
- ✅ `GET /contact` - Contact page
- ✅ `GET /privacy` - Privacy page
- ✅ `GET /terms` - Terms page
- ✅ `GET /faq` - FAQ page
- ✅ `GET /careers` - Careers page
- ✅ `POST /api/subscription/webhook` - Stripe webhook (signature verified)

### Protected Routes (Auth Required - DELETE)
- ❌ `GET /signin` - Login page
- ❌ `POST /api/auth/login` - Login endpoint
- ❌ `GET /register*` - Registration pages
- ❌ `POST /api/auth/register` - Registration endpoint
- ❌ `GET /dashboard` - User dashboard
- ❌ `GET /job-tracker` - Job tracker
- ❌ `GET /ai-coach` - AI coach
- ❌ `GET /settings` - User settings
- ❌ `GET /admin` - Admin dashboard
- ❌ `GET /api/user` - User profile API
- ❌ `GET /api/jobs` - Jobs API
- ❌ `POST /api/session-state` - Session tracking
- ❌ `*` 15+ additional protected endpoints

---

**Report Prepared For:** Pre-Launch Security Lockdown
**Recommendation:** Proceed with Phase 1-2 immediately before any public access


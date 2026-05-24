# Career Quest - Pre-Launch Route Deletion Checklist

**Status:** Ready for immediate execution
**Target:** Remove all non-public routes before launch

---

## Quick Reference: What to Delete

### Step 1: Delete All Auth Pages
```bash
# From /src/app/(auth)/
rm -rf /src/app/\(auth\)
```

**Files Deleted:**
- `(auth)/signin/page.tsx`
- `(auth)/signin/layout.tsx` (if exists)
- `(auth)/register/page.tsx`
- `(auth)/register/seeker/page.tsx`
- `(auth)/register/coach/page.tsx`
- `(auth)/register/layout.tsx` (if exists)
- `(auth)/forgot-password/page.tsx`
- `(auth)/forgot-password/layout.tsx` (if exists)
- `(auth)/reset-password/page.tsx`
- `(auth)/reset-password/layout.tsx` (if exists)
- `(auth)/verify-email/page.tsx`
- `(auth)/verify-email/layout.tsx` (if exists)
- Entire `(auth)` group directory

### Step 2: Delete All App/Dashboard Pages
```bash
# From /src/app/(app)/
rm -rf /src/app/\(app\)
```

**Files Deleted:**
- `(app)/dashboard/page.tsx`
- `(app)/dashboard/layout.tsx` (if exists)
- `(app)/job-tracker/page.tsx`
- `(app)/job-tracker/layout.tsx` (if exists)
- `(app)/ai-coach/page.tsx`
- `(app)/ai-coach/layout.tsx` (if exists)
- `(app)/settings/page.tsx`
- `(app)/settings/layout.tsx` (if exists)
- `(app)/admin/page.tsx`
- `(app)/admin/layout.tsx`
- `(app)/layout.tsx`
- Entire `(app)` group directory

### Step 3: Delete Dashboard & Public Groups (If Empty)
```bash
# Check if these exist and are empty
rm -rf /src/app/\(dashboard\)
rm -rf /src/app/\(public\)
```

### Step 4: Delete Onboarding Page
```bash
# From /src/app/
rm -rf /src/app/onboarding
```

### Step 5: Delete Auth API Routes
```bash
# From /src/app/api/
rm -rf /src/app/api/auth
```

**Files Deleted:**
- `api/auth/login/route.ts`
- `api/auth/register/route.ts`
- `api/auth/logout/route.ts`
- `api/auth/verify-email/route.ts`
- `api/auth/forgot-password/route.ts`
- `api/auth/reset-password/route.ts`
- `api/auth/change-password/route.ts`
- `api/auth/delete-account/route.ts`
- Entire `api/auth` directory

### Step 6: Delete Admin API Routes
```bash
# From /src/app/api/
rm -rf /src/app/api/admin
```

**Files Deleted:**
- `api/admin/waitlist/route.ts`
- `api/admin/waitlist/export/route.ts`
- `api/admin/success-stories/route.ts`
- Entire `api/admin` directory

### Step 7: Delete User/Profile APIs
```bash
# Individual deletions
rm -rf /src/app/api/user
rm -rf /src/app/api/profile
rm -rf /src/app/api/dashboard
```

**Files Deleted:**
- `api/user/route.ts`
- `api/profile/route.ts`
- `api/profile/picture/route.ts`
- `api/dashboard/preferences/route.ts`

### Step 8: Delete Session/AI Coach/Jobs APIs
```bash
# Individual deletions
rm -rf /src/app/api/session-state
rm -rf /src/app/api/ai-coach
rm -rf /src/app/api/jobs
rm -f /src/app/api/pricing-lead/route.ts
rm -f /src/app/api/success-stories/route.ts
```

**Files Deleted:**
- `api/session-state/route.ts`
- `api/ai-coach/chat/route.ts`
- `api/jobs/route.ts`
- `api/jobs/[id]/route.ts`
- `api/jobs/stats/route.ts`
- `api/pricing-lead/route.ts`
- `api/success-stories/route.ts` (CLARIFY IF PUBLIC FIRST)

### Step 9: Delete Subscription Checkout API
```bash
# Keep webhook, delete checkout & status
rm -f /src/app/api/subscription/checkout/route.ts
rm -f /src/app/api/subscription/status/route.ts

# If nothing else in subscription, delete the whole directory
# rm -rf /src/app/api/subscription
```

**BUT KEEP:**
- `api/subscription/webhook/route.ts`

---

## Step 10: Update Middleware

**File:** `/src/middleware.ts`

**Current Content (Remove this):**
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Block all /coach/* routes
  if (pathname.startsWith('/coach')) {
    return NextResponse.redirect(new URL('/register/coach', request.url));
  }

  // Block /pricing page
  if (pathname === '/pricing') {
    return NextResponse.redirect(new URL('/register/coach', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/coach/:path*',
    '/pricing',
  ],
};
```

**Replace With:**
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect protected routes to home (landing page)
  const protectedRoutes = [
    '/signin',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/dashboard',
    '/job-tracker',
    '/ai-coach',
    '/settings',
    '/onboarding',
    '/admin',
    '/coach',
    '/pricing',
  ];

  for (const route of protectedRoutes) {
    if (pathname === route || pathname.startsWith(route + '/')) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/signin',
    '/register/:path*',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/dashboard',
    '/job-tracker',
    '/ai-coach',
    '/settings',
    '/onboarding',
    '/admin/:path*',
    '/coach/:path*',
    '/pricing',
  ],
};
```

---

## Step 11: Search & Update Component Links

Search in `/src/components/` and remove/update these:

```bash
# Find all references to deleted routes
grep -r "href=\"/signin\"" /src/components/
grep -r "href=\"/register" /src/components/
grep -r "href=\"/dashboard" /src/components/
grep -r "href=\"/job-tracker" /src/components/
grep -r "href=\"/admin" /src/components/
grep -r "href=\"/onboarding" /src/components/
grep -r "push('/signin')" /src/components/
grep -r "push('/register" /src/components/
grep -r "push('/dashboard" /src/components/
```

**Common Files to Check:**
- `/src/components/app/sidebar.tsx` - Remove navigation items
- `/src/components/app/job-seeker-header.tsx` - Remove profile/logout buttons
- `/src/components/landing/navigation.tsx` - Remove links to protected pages
- `/src/components/landing/*.tsx` - Verify all CTAs point to `/waitlist`
- `/src/app/page.tsx` - Verify all CTAs point to `/waitlist`

---

## Step 12: Verify Remaining Routes

After deletion, verify only these routes exist:

### Pages (7)
```
✅ /src/app/page.tsx (Landing)
✅ /src/app/waitlist/page.tsx (Waitlist signup)
✅ /src/app/about/page.tsx
✅ /src/app/contact/page.tsx
✅ /src/app/privacy/page.tsx
✅ /src/app/terms/page.tsx
✅ /src/app/faq/page.tsx
✅ /src/app/careers/page.tsx
```

### API Routes (3)
```
✅ /src/app/api/waitlist/route.ts (POST & GET)
✅ /src/app/api/contact/route.ts
✅ /src/app/api/subscription/webhook/route.ts
```

### Layouts
```
✅ /src/app/layout.tsx
✅ /src/app/waitlist/layout.tsx (if it has essential styling)
```

### Middleware
```
✅ /src/middleware.ts (updated version)
```

---

## Step 13: Test Pre-Launch Site

### Run Build
```bash
npm run build
# Verify no build errors
# Check for unused imports from deleted files
```

### Test Routes
```bash
# Start dev server
npm run dev

# ✅ Public pages should load
curl http://localhost:3000/ → 200 OK
curl http://localhost:3000/waitlist → 200 OK
curl http://localhost:3000/about → 200 OK
curl http://localhost:3000/contact → 200 OK
curl http://localhost:3000/privacy → 200 OK
curl http://localhost:3000/terms → 200 OK
curl http://localhost:3000/faq → 200 OK
curl http://localhost:3000/careers → 200 OK

# ❌ Protected routes should redirect
curl http://localhost:3000/signin → 307 redirect to /
curl http://localhost:3000/register → 307 redirect to /
curl http://localhost:3000/dashboard → 307 redirect to /
curl http://localhost:3000/admin → 307 redirect to /
curl http://localhost:3000/onboarding → 307 redirect to /
curl http://localhost:3000/job-tracker → 307 redirect to /

# ✅ API endpoints
curl -X POST http://localhost:3000/api/waitlist -H "Content-Type: application/json" → 201 OK or 400 (validation)
curl -X POST http://localhost:3000/api/contact -H "Content-Type: application/json" → 201 OK or 400 (validation)

# ❌ Protected APIs should return 401
curl http://localhost:3000/api/user → 401 Unauthorized
curl http://localhost:3000/api/jobs → 401 Unauthorized
curl http://localhost:3000/api/admin/waitlist → 401 Unauthorized
```

### Manual Testing
1. Browse to landing page `/` - should load fully
2. Click "Get Started Free" - should go to `/waitlist`
3. Fill out waitlist form - should submit successfully
4. Click links in navigation (About, Contact, Privacy, Terms, FAQ)
5. Try typing `/dashboard` in address bar - should redirect to `/`
6. Try typing `/signin` in address bar - should redirect to `/`
7. Verify header/footer only show public links

---

## Step 14: Deploy

### Before Deploying
1. All tests pass
2. No 404s on public pages
3. Protected routes redirect correctly
4. API endpoints working
5. No console errors in browser

### Deploy Command
```bash
git add .
git commit -m "Pre-launch lockdown: Remove auth, dashboard, and admin routes"
git push origin main
# Vercel should auto-deploy
```

### Post-Deploy Verification
1. Visit production URL in browser
2. Test all public pages load
3. Verify redirects work (e.g., try `/signin` in prod)
4. Test waitlist signup in production
5. Monitor error logs for any 404s or 500s

---

## Rollback Plan

If issues occur:

1. Create a backup branch of current code
2. Identify which deletion caused the issue
3. Restore that specific file/directory from git history
4. Re-test
5. Push fix

```bash
# Restore a deleted file
git checkout HEAD~1 -- src/app/path/to/file.tsx
git commit -m "Restore: file needed for X functionality"
git push
```

---

## File-by-File Deletion Order (Conservative Approach)

If you prefer deleting individually:

### Phase 1: Auth Pages (7 deletions)
```bash
rm /src/app/\(auth\)/signin/page.tsx
rm /src/app/\(auth\)/forgot-password/page.tsx
rm /src/app/\(auth\)/reset-password/page.tsx
rm /src/app/\(auth\)/verify-email/page.tsx
rm /src/app/\(auth\)/register/page.tsx
rm /src/app/\(auth\)/register/seeker/page.tsx
rm /src/app/\(auth\)/register/coach/page.tsx
```

### Phase 2: App Pages (5 deletions)
```bash
rm /src/app/\(app\)/dashboard/page.tsx
rm /src/app/\(app\)/job-tracker/page.tsx
rm /src/app/\(app\)/ai-coach/page.tsx
rm /src/app/\(app\)/settings/page.tsx
rm /src/app/\(app\)/admin/page.tsx
```

### Phase 3: Layouts (3 deletions)
```bash
rm /src/app/\(app\)/layout.tsx
rm /src/app/\(app\)/admin/layout.tsx
rm /src/app/\(auth\)/layout.tsx
```

### Phase 4: Onboarding
```bash
rm /src/app/onboarding/page.tsx
```

### Phase 5: Delete Empty Directories
```bash
rmdir /src/app/\(auth\)
rmdir /src/app/\(app\)/admin
rmdir /src/app/\(app\)
rmdir /src/app/onboarding
rmdir /src/app/\(dashboard\)
rmdir /src/app/\(public\)
```

### Phase 6: Auth APIs (8 deletions)
```bash
rm /src/app/api/auth/login/route.ts
rm /src/app/api/auth/register/route.ts
rm /src/app/api/auth/logout/route.ts
rm /src/app/api/auth/verify-email/route.ts
rm /src/app/api/auth/forgot-password/route.ts
rm /src/app/api/auth/reset-password/route.ts
rm /src/app/api/auth/change-password/route.ts
rm /src/app/api/auth/delete-account/route.ts
rmdir /src/app/api/auth
```

### Phase 7: Other Protected APIs
```bash
rm -rf /src/app/api/admin
rm -rf /src/app/api/user
rm -rf /src/app/api/profile
rm -rf /src/app/api/dashboard
rm -rf /src/app/api/session-state
rm -rf /src/app/api/ai-coach
rm /src/app/api/jobs/route.ts
rm /src/app/api/jobs/[id]/route.ts
rm /src/app/api/jobs/stats/route.ts
rmdir /src/app/api/jobs
rm /src/app/api/pricing-lead/route.ts
rm /src/app/api/success-stories/route.ts
rm /src/app/api/subscription/checkout/route.ts
rm /src/app/api/subscription/status/route.ts
# Keep: /src/app/api/subscription/webhook/route.ts
```

---

## Completion Checklist

- [ ] Step 1: Delete `/(auth)` directory
- [ ] Step 2: Delete `/(app)` directory
- [ ] Step 3: Delete `/(dashboard)` and `/(public)` if they exist
- [ ] Step 4: Delete `/onboarding` directory
- [ ] Step 5: Delete `/api/auth` directory
- [ ] Step 6: Delete `/api/admin` directory
- [ ] Step 7: Delete `/api/user`, `/api/profile`, `/api/dashboard` directories
- [ ] Step 8: Delete `/api/session-state`, `/api/ai-coach`, `/api/jobs` directories
- [ ] Step 9: Delete `/api/pricing-lead`, `/api/success-stories`, and subscription checkout
- [ ] Step 10: Update middleware.ts with new protection logic
- [ ] Step 11: Search and remove deleted route references in components
- [ ] Step 12: Verify remaining routes are correct
- [ ] Step 13: Run `npm run build` - no errors
- [ ] Step 14: Test all routes locally
- [ ] Step 15: Deploy to production
- [ ] Step 16: Post-deploy verification

---

**Estimated Time:** 30-45 minutes
**Risk Level:** Low (all changes are removals, not modifications)
**Rollback Time:** 5 minutes (git revert if needed)


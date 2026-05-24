# Career Quest - Pre-Launch Route Audit: Quick Reference Card

**Print this page or save to phone for implementation day**

---

## TL;DR - The Situation

- 🔴 **6 critical security vulnerabilities found**
- 🚀 **Must fix before public launch**
- ✅ **Solution: Delete 32 non-essential routes**
- ⏱️ **Time to fix: ~1.5 hours**
- 📋 **All changes tracked in git (easily reversible)**

---

## The Three Numbers You Need to Know

| Metric | Value |
|--------|-------|
| Routes to DELETE | 32 (74% of total) |
| Routes to KEEP | 11 (26% of total) |
| Time to implement | ~1.5 hours |

---

## Routes to KEEP (11 total)

### Pages (8)
```
✅ /                (Landing)
✅ /waitlist        (Signup)
✅ /about
✅ /contact
✅ /privacy
✅ /terms
✅ /faq
✅ /careers
```

### APIs (3)
```
✅ POST /api/waitlist        (Core MVP)
✅ GET /api/waitlist         (Social proof)
✅ POST /api/contact         (Contact form)
✅ POST /api/subscription/webhook  (Stripe)
```

---

## Routes to DELETE (32 total)

### Pages (13)
```
🔴 /(auth)/signin
🔴 /(auth)/register
🔴 /(auth)/register/seeker
🔴 /(auth)/register/coach
🔴 /(auth)/forgot-password
🔴 /(auth)/reset-password
🔴 /(auth)/verify-email
🔴 /(app)/dashboard
🔴 /(app)/job-tracker
🔴 /(app)/ai-coach
🔴 /(app)/settings
🔴 /(app)/admin
🔴 /onboarding
```

### APIs (19)
```
🔴 /api/auth/*         (8 endpoints)
🔴 /api/admin/*        (3 endpoints + PII risk)
🔴 /api/user/*         (4 endpoints)
🔴 /api/profile/*
🔴 /api/dashboard/*
🔴 /api/session-state/*
🔴 /api/ai-coach/chat
🔴 /api/jobs/*
🔴 /api/pricing-lead
🔴 /api/success-stories
🔴 /api/subscription/checkout
🔴 /api/subscription/status
```

---

## The 6 Critical Vulnerabilities

1. **Auth pages accessible** - Users can navigate to `/signin`, `/register`
2. **Dashboard pages unprotected by middleware** - `/dashboard` directly reachable
3. **Admin relying on role checks only** - No middleware-level protection
4. **Onboarding route exposed** - `/onboarding` directly accessible
5. **Admin APIs expose PII** - Email addresses of waitlist members visible
6. **Middleware has gaps** - Doesn't protect /signin, /register, /dashboard, etc.

---

## Implementation Steps (Quick Version)

### Step 1: Delete Auth Pages (2 min)
```bash
rm -rf /src/app/\(auth\)
```

### Step 2: Delete App Pages (2 min)
```bash
rm -rf /src/app/\(app\)
```

### Step 3: Delete Onboarding (1 min)
```bash
rm -rf /src/app/onboarding
```

### Step 4: Delete Protected APIs (3 min)
```bash
rm -rf /src/app/api/auth
rm -rf /src/app/api/admin
rm -rf /src/app/api/user
rm -rf /src/app/api/profile
rm -rf /src/app/api/dashboard
rm -rf /src/app/api/session-state
rm -rf /src/app/api/ai-coach
rm -rf /src/app/api/jobs
rm -f /src/app/api/pricing-lead/route.ts
rm -f /src/app/api/success-stories/route.ts
rm -f /src/app/api/subscription/checkout/route.ts
rm -f /src/app/api/subscription/status/route.ts
```

### Step 5: Update Middleware (2 min)
Replace entire `/src/middleware.ts` with:
```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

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

### Step 6: Remove Component Links (5 min)
Search & remove:
```
href="/signin"
href="/register"
href="/dashboard"
href="/job-tracker"
href="/admin"
href="/onboarding"
```

### Step 7: Build & Test (10 min)
```bash
npm run build
npm run dev

# Test in browser:
# ✅ Visit / (should load)
# ✅ Visit /waitlist (should load)
# ❌ Visit /signin (should redirect to /)
# ❌ Visit /dashboard (should redirect to /)
```

### Step 8: Deploy (5 min)
```bash
git add .
git commit -m "Pre-launch: Remove auth, dashboard, admin routes"
git push origin main
```

---

## What to Verify AFTER Deletion

### Public Pages Should Load ✅
```
http://localhost:3000/              ✅ OK
http://localhost:3000/waitlist      ✅ OK
http://localhost:3000/about         ✅ OK
http://localhost:3000/contact       ✅ OK
http://localhost:3000/privacy       ✅ OK
http://localhost:3000/terms         ✅ OK
http://localhost:3000/faq           ✅ OK
http://localhost:3000/careers       ✅ OK
```

### Protected Routes Should Redirect ❌
```
http://localhost:3000/signin        → 307 redirect to /
http://localhost:3000/register      → 307 redirect to /
http://localhost:3000/dashboard     → 307 redirect to /
http://localhost:3000/admin         → 307 redirect to /
http://localhost:3000/onboarding    → 307 redirect to /
http://localhost:3000/job-tracker   → 307 redirect to /
```

### APIs Should Work ✅
```
POST /api/waitlist                  ✅ 201 or 400 (validation)
POST /api/contact                   ✅ 201 or 400 (validation)
GET /api/user                       ❌ 401 Unauthorized
GET /api/admin/waitlist             ❌ 401 Unauthorized
```

---

## If Something Breaks

### Rollback (Undo everything)
```bash
# See recent commits
git log --oneline

# Undo your commit
git revert HEAD

# Or restore specific file
git checkout HEAD~1 -- src/app/something/page.tsx
```

### Get Help
1. Check ROUTE_AUDIT_REPORT.md for route details
2. Check DELETION_CHECKLIST.md for step details
3. Check error message in console/logs

---

## Risk Assessment

### Before Deletion
```
Risk Level: 🔴 CRITICAL
- Auth pages accessible
- Dashboard pages unprotected
- Admin data exposed
- Multiple unintended access points
```

### After Deletion
```
Risk Level: 🟢 LOW
- Only public pages accessible
- Protected APIs return 401
- Middleware redirects all protected routes
- No account creation possible
```

---

## Timeline

```
Phase 1: Deletion        0:00 - 0:15  (15 min)
Phase 2: Middleware      0:15 - 0:18  (3 min)
Phase 3: Component links 0:18 - 0:23  (5 min)
Phase 4: Build & test    0:23 - 0:33  (10 min)
Phase 5: Deploy          0:33 - 0:38  (5 min)
Phase 6: Verify          0:38 - 0:48  (10 min)
─────────────────────────────────────────
TOTAL TIME              ~50 minutes
```

Add 20-30 min buffer for unexpected issues = ~1.5 hours total

---

## Key Files Modified

```
Files DELETED: 32
Files CREATED: 0
Files MODIFIED: 2
├─ src/middleware.ts (completely replaced)
└─ Component files (links removed)
```

---

## Checklist for Day-Of

- [ ] Read SECURITY_AUDIT_SUMMARY.txt (10 min)
- [ ] Backup: `git checkout -b pre-launch-backup`
- [ ] Follow DELETION_CHECKLIST.md steps 1-9
- [ ] Update middleware.ts
- [ ] Remove component links
- [ ] Run `npm run build`
- [ ] Test public pages in browser
- [ ] Test protected routes redirect
- [ ] `git add . && git commit && git push`
- [ ] Monitor production for errors (24 hours)

---

## Before You Start

✅ Confirm:
- [ ] Git repo clean (no uncommitted changes)
- [ ] You have write access
- [ ] You can deploy to production
- [ ] Team knows you're doing this
- [ ] Rollback plan understood

---

## Files You Need

Located in `/Users/maliekmartin/career-quest-platform/`:

1. **AUDIT_INDEX.md** - Navigation guide
2. **SECURITY_AUDIT_SUMMARY.txt** - Executive summary
3. **ROUTE_AUDIT_REPORT.md** - Detailed analysis
4. **DELETION_CHECKLIST.md** - Step-by-step guide ← USE THIS
5. **ROUTES_VISUAL_MAP.txt** - Visual diagrams
6. **QUICK_REFERENCE.md** - This file

---

## Questions?

**Q: Is this reversible?**
A: Yes. All changes tracked in git. Can rollback anytime.

**Q: Will this break production?**
A: No. You're removing code. Protected routes redirect cleanly.

**Q: What if we need auth later?**
A: Files are in git history. Can restore or use as reference.

**Q: How do we know it worked?**
A: Follow verification checklist above.

---

## Success Criteria

After implementation:
- [ ] npm build succeeds
- [ ] All 8 public pages load
- [ ] All protected routes redirect to /
- [ ] Waitlist API works
- [ ] Contact form API works
- [ ] No 404s on public pages
- [ ] No console errors
- [ ] Production error logs clean

✅ All checked? You're done!

---

**Estimated Time:** 1.5 hours
**Difficulty:** Low-Medium
**Safety:** Very High (git-tracked, easily reversible)
**Importance:** CRITICAL (must do before launch)

---

**Questions? See:** DELETION_CHECKLIST.md (detailed instructions)
**Need more info? See:** ROUTE_AUDIT_REPORT.md (technical analysis)
**Need visuals? See:** ROUTES_VISUAL_MAP.txt (diagrams)


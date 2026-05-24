# Career Forward Chrome Extension - UI Design Spec

## Brand Consistency
Match landing page aesthetic:
- **Primary**: Gray-900 (#111827)
- **Accent**: Purple-600 (#9333EA)
- **Background**: #FAFAF9
- **Border**: Gray-200 (#E5E7EB)
- **Text**: Gray-900 (primary), Gray-600 (secondary)

## Popup Dimensions
- Width: 380px
- Height: 600px (scrollable)

---

## Popup UI Components

### 1. Header (Fixed)
```
┌──────────────────────────────────────┐
│  [Logo]  Career Forward      [⚙️]   │
│                                      │
│  ┌────────────────────────────────┐ │
│  │  🎯  12 Active Applications    │ │
│  └────────────────────────────────┘ │
└──────────────────────────────────────┘
```

**Specs:**
- Height: 80px
- Logo: 120px width (logo-full.png)
- Stats card: Purple-600 background, white text
- Settings icon: Opens options page

### 2. Quick Action Button (Conditional)
**Shows only when on a job posting page:**
```
┌──────────────────────────────────────┐
│  ✨ Job detected on this page        │
│                                      │
│  [Add to Tracker]                    │
│  ↳ Gray-900 button, full width       │
└──────────────────────────────────────┘
```

**When not on job page:**
```
┌──────────────────────────────────────┐
│  💡 Browse jobs to start tracking    │
└──────────────────────────────────────┘
```

### 3. Recent Jobs List
```
┌──────────────────────────────────────┐
│  Recent Applications                  │
│  ─────────────────────────────────   │
│                                      │
│  🟢  Senior Product Manager          │
│      TechCorp • Seattle, WA          │
│      Applied 2d ago                  │
│  ───────────────────────────────────│
│                                      │
│  🟡  UX Designer                     │
│      Innovate Labs • Remote          │
│      Applied 5d ago                  │
│  ───────────────────────────────────│
│                                      │
│  🟢  Marketing Manager               │
│      StartUp Inc • Portland, OR     │
│      Applied 1w ago                  │
│  ───────────────────────────────────│
│                                      │
│  [View All Applications →]           │
└──────────────────────────────────────┘
```

**Job Card Specs:**
- Height: 72px
- Padding: 12px
- Border-bottom: 1px solid gray-100
- Stoplight: 8px circle (green/yellow/red)
- Title: 14px font-weight-600 gray-900
- Company/Location: 12px gray-600
- Time: 11px gray-500

### 4. Footer CTA (Fixed)
```
┌──────────────────────────────────────┐
│  [Open Full Tracker]                 │
│  ↳ Purple-600 button, full width     │
└──────────────────────────────────────┘
```

---

## Interaction States

### Empty State (No jobs tracked)
```
┌──────────────────────────────────────┐
│         [Briefcase Icon]              │
│                                      │
│    Start tracking your job search    │
│                                      │
│  Visit any job posting and click     │
│  "Add to Tracker" to get started.    │
│                                      │
│  [Browse Jobs on Career Forward]     │
└──────────────────────────────────────┘
```

### Loading State
```
┌──────────────────────────────────────┐
│         [Spinner Animation]           │
│                                      │
│      Loading your applications...    │
└──────────────────────────────────────┘
```

### Error State
```
┌──────────────────────────────────────┐
│         [Alert Icon]                  │
│                                      │
│    Couldn't sync your applications   │
│                                      │
│  [Try Again]    [View Cached Jobs]   │
└──────────────────────────────────────┘
```

---

## Toast Notifications

### Success (After adding job)
```
┌─────────────────────────────┐
│  ✓ Added to Career Forward  │
│  Senior PM at TechCorp      │
└─────────────────────────────┘
```
- Position: Top-right of page
- Duration: 3 seconds
- Background: Green-500
- Animation: Slide in from right

### Duplicate Detection
```
┌─────────────────────────────┐
│  ⚠️ Already tracking this job │
│  Applied on May 15, 2026    │
│  [View in Tracker]          │
└─────────────────────────────┘
```

### Authentication Required
```
┌─────────────────────────────┐
│  🔐 Sign in to sync jobs     │
│  [Sign In]  [Track Locally] │
└─────────────────────────────┘
```

---

## Settings/Options Page

### Authentication
```
┌──────────────────────────────────────┐
│  Account                              │
│  ─────────────────────────────────   │
│                                      │
│  ● Signed in as john@email.com       │
│  [Sign Out]                          │
│                                      │
│  OR                                  │
│                                      │
│  ○ Not signed in                     │
│  [Sign In to Sync]                   │
│  [Continue Tracking Locally]         │
└──────────────────────────────────────┘
```

### Auto-Tracking Preferences
```
┌──────────────────────────────────────┐
│  Auto-Track Settings                  │
│  ─────────────────────────────────   │
│                                      │
│  ☑ Auto-detect job postings          │
│  ☑ Show floating "Add" button        │
│  ☑ Track when I click "Apply"        │
│  ☐ Auto-add without confirmation     │
│                                      │
│  Supported Sites:                    │
│  ✓ LinkedIn  ✓ Indeed  ✓ Glassdoor  │
│  ✓ ZipRecruiter  ✓ Monster           │
└──────────────────────────────────────┘
```

### Data Management
```
┌──────────────────────────────────────┐
│  Data & Privacy                       │
│  ─────────────────────────────────   │
│                                      │
│  Jobs stored locally: 12              │
│  Last synced: 2 minutes ago          │
│                                      │
│  [Export to CSV]                     │
│  [Clear Local Data]                  │
│  [View Privacy Policy]               │
└──────────────────────────────────────┘
```

---

## Floating Action Button (On Job Pages)

**When extension detects you're viewing a job:**
```
┌─────────────────────────┐
│  🎯 Track this job      │
│  [Add to Tracker]       │
└─────────────────────────┘
```

**Position:** Bottom-right of page (fixed)
**Size:** 180px × 64px
**Background:** White with shadow
**Border:** 1px solid gray-200
**Z-index:** 999999

**After adding:**
```
┌─────────────────────────┐
│  ✓ Tracked              │
│  [View in Tracker]      │
└─────────────────────────┘
```
- Background changes to green-50
- Border changes to green-500

---

## Technical Notes

### Popup Manifest
```json
{
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  }
}
```

### Icons Needed
- icon16.png (toolbar)
- icon48.png (extensions page)
- icon128.png (Chrome Web Store)
- All should use the Career Forward logo-icon.png

### Fonts
- Same as web app: Geist Sans (or system fallback)

### Animations
- All transitions: 200ms ease-in-out
- Hover states: Scale 1.02 on buttons
- Toast notifications: Slide + fade

---

## Accessibility

- All buttons have aria-labels
- Keyboard navigation support (Tab, Enter, Esc)
- Screen reader announcements for toast notifications
- Minimum touch target: 44×44px
- WCAG AA contrast ratios

---

## Next Steps
1. ✅ Design spec complete
2. ⏳ Build popup.html with this design
3. ⏳ Create content scripts for job detection
4. ⏳ Build background service worker
5. ⏳ Package and test


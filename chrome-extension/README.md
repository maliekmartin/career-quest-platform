# Career Forward Quiver - Chrome Extension

One-click job tracking extension for Career Forward. Load your Quiver while you hunt—never lose another opportunity.

## Features

- 🎯 **One-Click Job Tracking** - Add jobs to your tracker with a single click
- 🔍 **Auto-Detection** - Automatically detects jobs on LinkedIn, Indeed, Glassdoor, and ZipRecruiter
- 📊 **Quick Stats** - See your active application count at a glance
- 🚀 **Floating Button** - "Add to Quiver" button appears on job pages
- ✅ **Duplicate Prevention** - Won't add the same job twice within 30 days
- 🔐 **Secure Authentication** - Uses JWT tokens with session management

## Supported Job Sites

- **LinkedIn** - `/jobs/view/*`
- **Indeed** - `/viewjob*`, `/jobs*`
- **Glassdoor** - `/job-listing/*`, `/Job/*`
- **ZipRecruiter** - `/c/*`

## Installation

### For Development

1. **Clone the repository**
   ```bash
   cd ~/career-quest-platform/chrome-extension
   ```

2. **Load extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `chrome-extension` folder

3. **Configure API endpoint** (if testing locally)
   - Edit `popup/popup.js` line 4: Change `API_BASE` to `http://localhost:3000/api`
   - Edit `scripts/background.js` line 49: Change API URL to localhost
   - Edit `options/options.js` line 3: Change `API_BASE` to localhost

### For Production

Users will install from the Chrome Web Store once published.

## Usage

### First Time Setup

1. Click the Career Forward Quiver extension icon in your Chrome toolbar
2. Click the settings/gear icon
3. Sign in with your Career Forward account
   - Don't have an account? Join the waitlist at careerforward.io/waitlist

### Adding Jobs

**Method 1: Floating Button**
1. Navigate to a job posting on LinkedIn, Indeed, Glassdoor, or ZipRecruiter
2. A purple "Add to Quiver" button will appear in the bottom-right corner
3. Click the button to instantly add the job to your tracker

**Method 2: Extension Popup**
1. Navigate to a job posting
2. Click the Career Forward extension icon
3. Click "Add to Quiver" in the popup

**Method 3: Right-Click Menu**
1. Navigate to a job posting
2. Right-click anywhere on the page
3. Select "Add to Quiver" from the context menu

### Viewing Your Jobs

- **Extension Popup**: Click the extension icon to see your 5 most recent jobs
- **Full Dashboard**: Click "Open Full Tracker" to view all jobs in the web app

## Architecture

### Files Structure

```
chrome-extension/
├── manifest.json           # Extension configuration (Manifest V3)
├── icons/                  # Extension icons (16, 48, 128, logo)
├── popup/                  # Extension popup (380×600px)
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── options/                # Settings page (authentication)
│   ├── options.html
│   ├── options.css
│   └── options.js
├── scripts/                # Background and content scripts
│   ├── background.js       # Service worker
│   ├── content-linkedin.js
│   ├── content-indeed.js
│   ├── content-glassdoor.js
│   └── content-ziprecruiter.js
├── styles/
│   └── content.css         # Styles for floating button and toasts
└── README.md
```

### How It Works

1. **Content Scripts** inject into job site pages and detect job postings
2. **Floating Button** is dynamically inserted when a job is detected
3. **Job Extraction** uses site-specific selectors to scrape job data
4. **Background Service Worker** handles communication and badge updates
5. **API Integration** sends job data to `/api/jobs/quick-add` endpoint
6. **Session Management** uses JWT tokens stored in `chrome.storage.local`

### API Endpoints Used

- `POST /api/auth/login` - Authenticate and get session token
- `GET /api/user` - Verify authentication status
- `GET /api/jobs?limit=5&sort=recent` - Fetch recent jobs
- `GET /api/jobs/stats` - Get job statistics for badge
- `POST /api/jobs/quick-add` - Add new job to tracker

## Development

### Prerequisites

- Node.js 18+ (for main app development)
- Chrome browser
- Career Forward backend running (localhost:3000 or production)

### Local Development Workflow

1. **Start the main app** (in separate terminal)
   ```bash
   cd ~/career-quest-platform
   npm run dev
   ```

2. **Update API endpoints** in extension files (see Installation section)

3. **Load extension** in Chrome (see Installation section)

4. **Make changes** to extension files

5. **Reload extension** after changes
   - Go to `chrome://extensions/`
   - Click the refresh icon on the Career Forward Quiver extension
   - Or use `Ctrl+R` while on the extensions page

### Debugging

- **Popup**: Right-click popup → Inspect
- **Background Script**: Go to `chrome://extensions/` → Click "service worker" link
- **Content Scripts**: Open DevTools on job page → Check console for `[Career Forward Quiver]` logs
- **Storage**: DevTools → Application → Storage → Local Storage / Chrome Storage

### Testing Checklist

Before deploying, test each scenario:

- [ ] Login works from options page
- [ ] Logout clears token and shows login screen
- [ ] Popup shows recent jobs when authenticated
- [ ] Popup shows login prompt when not authenticated
- [ ] Floating button appears on LinkedIn job pages
- [ ] Floating button appears on Indeed job pages
- [ ] Floating button appears on Glassdoor job pages
- [ ] Floating button appears on ZipRecruiter job pages
- [ ] Adding job shows success message
- [ ] Duplicate jobs show appropriate error
- [ ] Badge shows active job count
- [ ] Badge updates every 5 minutes
- [ ] Right-click context menu works
- [ ] "Open Full Tracker" button works
- [ ] Extension works after browser restart

## Packaging for Chrome Web Store

### Step 1: Prepare Production Build

1. **Update API endpoints** to production
   ```javascript
   // popup/popup.js
   const API_BASE = 'https://careerforward.io/api';
   const DASHBOARD_URL = 'https://careerforward.io/dashboard';

   // options/options.js
   const API_BASE = 'https://careerforward.io/api';
   const DASHBOARD_URL = 'https://careerforward.io/dashboard';

   // scripts/background.js
   // Line 49: Update fetch URL to production
   ```

2. **Update version** in `manifest.json`
   ```json
   {
     "version": "1.0.0"
   }
   ```

3. **Review permissions** in `manifest.json`
   - Only request necessary permissions
   - Current: `storage`, `activeTab`, `scripting`

### Step 2: Create ZIP Package

```bash
cd ~/career-quest-platform
zip -r career-forward-quiver-v1.0.0.zip chrome-extension/ \
  -x "*.DS_Store" \
  -x "chrome-extension/.git/*" \
  -x "chrome-extension/node_modules/*" \
  -x "chrome-extension/README.md" \
  -x "chrome-extension/CHROME_EXTENSION_DESIGN.md"
```

### Step 3: Chrome Web Store Submission

1. **Create Developer Account**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Pay one-time $5 registration fee

2. **Upload Package**
   - Click "New Item"
   - Upload ZIP file
   - Fill out store listing details

3. **Store Listing Requirements**
   - **Name**: Career Forward Quiver
   - **Summary**: One-click job tracking for your Career Forward account
   - **Description**: See `store-description.txt` below
   - **Category**: Productivity
   - **Language**: English
   - **Icons**: Use icons from `/icons` folder
   - **Screenshots**: Capture 1280×800 or 640×400 images
   - **Privacy Policy URL**: https://careerforward.io/privacy

4. **Submit for Review**
   - Review can take 1-3 business days
   - Address any feedback from Google reviewers

### Store Description Template

```
Career Forward Quiver - Job Tracker Extension

Track your job applications effortlessly while browsing job boards. Never lose track of an opportunity again.

🎯 ONE-CLICK JOB TRACKING
Add jobs to your Career Forward tracker with a single click—no copy-pasting required.

📊 INSTANT STATS
See your active application count at a glance with the extension badge.

✅ SMART DUPLICATE DETECTION
Won't add the same job twice, keeping your tracker clean and organized.

🌐 WORKS ON POPULAR JOB SITES
• LinkedIn
• Indeed
• Glassdoor
• ZipRecruiter

🔐 SECURE & PRIVATE
Your data is encrypted and only accessible with your Career Forward account.

---

REQUIREMENTS
You need a Career Forward account to use this extension.
Don't have one? Join the waitlist at careerforward.io/waitlist

SUPPORT
Questions? Contact us at support@martinbuiltstrategies.com
```

## Privacy & Security

- **Authentication**: JWT tokens stored in `chrome.storage.local` (encrypted by Chrome)
- **Data Transmission**: All API calls use HTTPS
- **Permissions**: Extension only reads job page data when explicitly triggered
- **No Tracking**: Extension does not track browsing history or personal data
- **CORS**: Proper CORS headers configured on API endpoints

## Troubleshooting

### "Not authenticated" error
- Sign in again through the extension settings
- Clear extension storage: DevTools → Application → Storage → Clear

### Floating button not appearing
- Refresh the job page
- Check you're on a supported job site URL pattern
- Check browser console for errors

### Jobs not saving
- Verify you're signed in (check extension settings)
- Check network tab for API errors
- Verify Career Forward backend is running

### Badge not updating
- Extension updates badge every 5 minutes
- Manually trigger by opening the popup

## Version History

### v1.0.0 (2026-05-24)
- Initial release
- Support for LinkedIn, Indeed, Glassdoor, ZipRecruiter
- Authentication via options page
- Floating button injection
- Badge with active job count
- Duplicate detection

## Support

- **Bug Reports**: https://github.com/yourorg/career-forward/issues
- **Email**: support@martinbuiltstrategies.com
- **Website**: https://careerforward.io

## License

Proprietary - © 2027 Career Forward by Martin Built Strategies

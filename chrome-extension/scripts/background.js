// Career Forward Quiver - Background Service Worker
// Handles extension lifecycle, storage, and cross-tab communication

// Extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // First time install - open onboarding
    chrome.tabs.create({
      url: 'https://careerforward.io/waitlist?ref=extension'
    });
  } else if (details.reason === 'update') {
    // Extension updated - show what's new (optional)
    console.log('Career Forward Quiver updated to', chrome.runtime.getManifest().version);
  }
});

// Listen for messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'addJob') {
    handleAddJob(request.jobData)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep channel open for async response
  }

  if (request.action === 'checkAuth') {
    checkAuthStatus()
      .then(isAuth => sendResponse({ authenticated: isAuth }))
      .catch(() => sendResponse({ authenticated: false }));
    return true;
  }

  if (request.action === 'getStats') {
    getJobStats()
      .then(stats => sendResponse({ success: true, stats }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }
});

// Handle adding job to tracker
async function handleAddJob(jobData) {
  const { authToken } = await chrome.storage.local.get('authToken');

  if (!authToken) {
    throw new Error('Not authenticated. Please sign in first.');
  }

  const response = await fetch('https://careerforward.io/api/jobs/quick-add', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${authToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jobData)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to add job');
  }

  return await response.json();
}

// Check authentication status
async function checkAuthStatus() {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    if (!authToken) return false;

    const response = await fetch('https://careerforward.io/api/user', {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    return response.ok;
  } catch (error) {
    console.error('Auth check failed:', error);
    return false;
  }
}

// Get job stats
async function getJobStats() {
  const { authToken } = await chrome.storage.local.get('authToken');

  if (!authToken) {
    throw new Error('Not authenticated');
  }

  const response = await fetch('https://careerforward.io/api/jobs/stats', {
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch stats');
  }

  return await response.json();
}

// Context menu (right-click) integration
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'addToQuiver',
    title: 'Add to Quiver',
    contexts: ['page', 'selection'],
    documentUrlPatterns: [
      'https://www.linkedin.com/jobs/*',
      'https://linkedin.com/jobs/*',
      'https://www.indeed.com/*',
      'https://indeed.com/*',
      'https://www.glassdoor.com/*',
      'https://glassdoor.com/*',
      'https://www.ziprecruiter.com/*',
      'https://ziprecruiter.com/*'
    ]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'addToQuiver') {
    // Trigger content script to extract job data
    chrome.tabs.sendMessage(tab.id, { action: 'extractAndAddJob' });
  }
});

// Badge update (shows count on extension icon)
async function updateBadge() {
  try {
    const stats = await getJobStats();
    const count = stats.active || 0;

    chrome.action.setBadgeText({
      text: count > 0 ? count.toString() : ''
    });

    chrome.action.setBadgeBackgroundColor({
      color: '#9333EA' // Purple-600
    });
  } catch (error) {
    // Clear badge if error
    chrome.action.setBadgeText({ text: '' });
  }
}

// Update badge every 5 minutes
chrome.alarms.create('updateBadge', { periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'updateBadge') {
    updateBadge();
  }
});

// Update badge on startup
updateBadge();

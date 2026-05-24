// Career Forward Quiver - Popup Script
// Handles popup UI interactions and data fetching

const API_BASE = 'https://careerforward.io/api';
const DASHBOARD_URL = 'https://careerforward.io/dashboard';

// DOM Elements
const statsCard = document.getElementById('statsCard');
const statsText = document.getElementById('statsText');
const quickAction = document.getElementById('quickAction');
const emptyMessage = document.getElementById('emptyMessage');
const jobsSection = document.getElementById('jobsSection');
const jobsList = document.getElementById('jobsList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const addJobBtn = document.getElementById('addJobBtn');
const viewAllBtn = document.getElementById('viewAllBtn');
const openDashboardBtn = document.getElementById('openDashboardBtn');
const settingsBtn = document.getElementById('settingsBtn');
const browseJobsBtn = document.getElementById('browseJobsBtn');

// Initialize popup
async function init() {
  showLoading();

  // Check if user is authenticated
  const isAuthenticated = await checkAuth();

  if (!isAuthenticated) {
    showUnauthenticatedState();
    return;
  }

  // Check current tab for job posting
  const currentTab = await getCurrentTab();
  const jobData = await checkForJob(currentTab);

  if (jobData) {
    showQuickAction(jobData);
  } else {
    showEmptyMessage();
  }

  // Fetch recent jobs
  await loadRecentJobs();
}

// Check authentication status
async function checkAuth() {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    if (!authToken) {
      return false;
    }

    // Verify token is still valid
    const response = await fetch(`${API_BASE}/user`, {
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

// Get current active tab
async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// Check if current page is a job posting
async function checkForJob(tab) {
  if (!tab) return null;

  const url = tab.url;

  // Check if URL matches known job sites
  const jobSitePatterns = [
    /linkedin\.com\/jobs\/view/,
    /indeed\.com\/viewjob/,
    /glassdoor\.com\/(job-listing|Job)/,
    /ziprecruiter\.com\/c\//
  ];

  const isJobSite = jobSitePatterns.some(pattern => pattern.test(url));

  if (!isJobSite) return null;

  try {
    // Inject content script to extract job data
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: extractJobData
    });

    return result?.result || null;
  } catch (error) {
    console.error('Failed to extract job data:', error);
    return null;
  }
}

// Extract job data from page (runs in page context)
function extractJobData() {
  // This function runs in the page context
  // Returns job data object or null

  const url = window.location.href;
  let data = {};

  if (url.includes('linkedin.com')) {
    data = {
      title: document.querySelector('.job-details-jobs-unified-top-card__job-title')?.innerText?.trim(),
      company: document.querySelector('.job-details-jobs-unified-top-card__company-name')?.innerText?.trim(),
      location: document.querySelector('.job-details-jobs-unified-top-card__bullet')?.innerText?.trim(),
      description: document.querySelector('.jobs-description__content')?.innerText,
      url: window.location.href,
      source: 'LinkedIn'
    };
  } else if (url.includes('indeed.com')) {
    data = {
      title: document.querySelector('[class*="jobsearch-JobInfoHeader-title"]')?.innerText?.trim(),
      company: document.querySelector('[data-company-name="true"]')?.innerText?.trim(),
      location: document.querySelector('[class*="jobsearch-JobInfoHeader-subtitle"] div:last-child')?.innerText?.trim(),
      description: document.querySelector('#jobDescriptionText')?.innerText,
      url: window.location.href,
      source: 'Indeed'
    };
  } else if (url.includes('glassdoor.com')) {
    data = {
      title: document.querySelector('[data-test="job-title"]')?.innerText?.trim(),
      company: document.querySelector('[data-test="employerName"]')?.innerText?.trim(),
      location: document.querySelector('[data-test="location"]')?.innerText?.trim(),
      description: document.querySelector('.jobDescriptionContent')?.innerText,
      url: window.location.href,
      source: 'Glassdoor'
    };
  } else if (url.includes('ziprecruiter.com')) {
    data = {
      title: document.querySelector('h1[class*="JobTitle"]')?.innerText?.trim(),
      company: document.querySelector('[class*="CompanyName"]')?.innerText?.trim(),
      location: document.querySelector('[class*="Location"]')?.innerText?.trim(),
      description: document.querySelector('[class*="JobDescription"]')?.innerText,
      url: window.location.href,
      source: 'ZipRecruiter'
    };
  }

  // Validate we have minimum required data
  if (data.title && data.company) {
    return data;
  }

  return null;
}

// Load recent jobs from API
async function loadRecentJobs() {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    const response = await fetch(`${API_BASE}/jobs?limit=5&sort=recent`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    if (!response.ok) throw new Error('Failed to fetch jobs');

    const data = await response.json();
    const jobs = data.jobs || [];

    updateStats(data.stats || { active: 0 });

    if (jobs.length === 0) {
      showEmptyState();
    } else {
      renderJobs(jobs);
      showJobsSection();
    }
  } catch (error) {
    console.error('Failed to load jobs:', error);
    showEmptyState();
  }
}

// Render jobs list
function renderJobs(jobs) {
  jobsList.innerHTML = jobs.map(job => `
    <div class="job-card" data-job-id="${job.id}">
      <div class="stoplight ${getStoplightColor(job.status)}"></div>
      <div class="job-info">
        <div class="job-title">${escapeHtml(job.title)}</div>
        <div class="job-meta">${escapeHtml(job.company)} • ${escapeHtml(job.location || 'Remote')}</div>
        <div class="job-time">Applied ${getTimeAgo(job.appliedAt)}</div>
      </div>
    </div>
  `).join('');

  // Add click handlers
  document.querySelectorAll('.job-card').forEach(card => {
    card.addEventListener('click', () => {
      const jobId = card.dataset.jobId;
      openJobInDashboard(jobId);
    });
  });
}

// Update stats display
function updateStats(stats) {
  const count = stats.active || 0;
  statsText.textContent = `${count} Active Application${count !== 1 ? 's' : ''}`;
}

// Get stoplight color based on status
function getStoplightColor(status) {
  const statusMap = {
    'active': 'yellow',
    'interview': 'green',
    'offer': 'green',
    'rejected': 'red',
    'accepted': 'green'
  };
  return statusMap[status] || 'yellow';
}

// Format time ago
function getTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  return date.toLocaleDateString();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Add job to Quiver
async function addJob(jobData) {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    const response = await fetch(`${API_BASE}/jobs/quick-add`, {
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

    const result = await response.json();

    // Show success message
    showToast('✓ Added to Quiver', 'success');

    // Refresh jobs list
    await loadRecentJobs();

    // Hide quick action
    quickAction.style.display = 'none';

    return result;
  } catch (error) {
    console.error('Failed to add job:', error);
    showToast('Failed to add job. Please try again.', 'error');
    throw error;
  }
}

// Show toast notification
function showToast(message, type = 'info') {
  // Send message to content script to show toast on page
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'showToast',
        message,
        type
      });
    }
  });
}

// UI State Management
function showLoading() {
  hideAll();
  loadingState.style.display = 'block';
}

function showQuickAction(jobData) {
  quickAction.style.display = 'block';
  emptyMessage.style.display = 'none';

  // Store job data for when user clicks add
  addJobBtn.dataset.jobData = JSON.stringify(jobData);
}

function showEmptyMessage() {
  quickAction.style.display = 'none';
  emptyMessage.style.display = 'block';
}

function showJobsSection() {
  jobsSection.style.display = 'block';
  emptyState.style.display = 'none';
  loadingState.style.display = 'none';
}

function showEmptyState() {
  jobsSection.style.display = 'none';
  emptyState.style.display = 'block';
  loadingState.style.display = 'none';
}

function showUnauthenticatedState() {
  hideAll();
  emptyState.style.display = 'block';

  // Update empty state for unauthenticated
  emptyState.querySelector('h3').textContent = 'Sign in to start tracking';
  emptyState.querySelector('p').textContent = 'Create a free Career Forward account to track your job applications.';
  browseJobsBtn.textContent = 'Sign In';
}

function hideAll() {
  quickAction.style.display = 'none';
  emptyMessage.style.display = 'none';
  jobsSection.style.display = 'none';
  emptyState.style.display = 'none';
  loadingState.style.display = 'none';
}

// Open job in dashboard
function openJobInDashboard(jobId) {
  chrome.tabs.create({ url: `${DASHBOARD_URL}/jobs/${jobId}` });
}

// Event Listeners
addJobBtn?.addEventListener('click', async () => {
  const jobData = JSON.parse(addJobBtn.dataset.jobData || '{}');

  if (!jobData.title) return;

  addJobBtn.disabled = true;
  addJobBtn.textContent = 'Adding...';

  try {
    await addJob(jobData);
  } catch (error) {
    addJobBtn.disabled = false;
    addJobBtn.textContent = 'Add to Quiver';
  }
});

viewAllBtn?.addEventListener('click', () => {
  chrome.tabs.create({ url: `${DASHBOARD_URL}/jobs` });
});

openDashboardBtn?.addEventListener('click', () => {
  chrome.tabs.create({ url: DASHBOARD_URL });
});

settingsBtn?.addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

browseJobsBtn?.addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://careerforward.io/waitlist' });
});

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

// Career Forward Quiver - Options/Settings Page Script

const API_BASE = 'https://careerforward.io/api';
const DASHBOARD_URL = 'https://careerforward.io/dashboard';

// DOM Elements
const loginSection = document.getElementById('loginSection');
const accountSection = document.getElementById('accountSection');
const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const loginError = document.getElementById('loginError');
const loginSuccess = document.getElementById('loginSuccess');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeInput = document.getElementById('rememberMe');
const logoutBtn = document.getElementById('logoutBtn');
const openDashboardBtn = document.getElementById('openDashboard');
const userEmailSpan = document.getElementById('userEmail');
const weeklyGoalSpan = document.getElementById('weeklyGoal');
const statTotalSpan = document.getElementById('statTotal');
const statActiveSpan = document.getElementById('statActive');
const statThisWeekSpan = document.getElementById('statThisWeek');

// Initialize
async function init() {
  const { authToken } = await chrome.storage.local.get('authToken');

  if (authToken) {
    // Verify token is still valid
    const isValid = await verifyToken(authToken);
    if (isValid) {
      await showAccountSection();
    } else {
      // Token expired or invalid
      await chrome.storage.local.remove('authToken');
      showLoginSection();
    }
  } else {
    showLoginSection();
  }
}

// Show login section
function showLoginSection() {
  loginSection.style.display = 'block';
  accountSection.style.display = 'none';
}

// Show account section
async function showAccountSection() {
  loginSection.style.display = 'none';
  accountSection.style.display = 'block';

  // Load user data
  await loadUserData();
  await loadStats();
}

// Handle login form submission
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const rememberMe = rememberMeInput.checked;

  // Clear previous messages
  loginError.style.display = 'none';
  loginSuccess.style.display = 'none';

  // Disable form
  loginBtn.disabled = true;
  loginBtn.classList.add('loading');
  loginBtn.textContent = 'Signing in...';

  try {
    // Call login API
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        rememberMe,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || data.message || 'Login failed');
    }

    // Get the session token from the response
    // The API returns the JWT token in the response body
    const token = data.token;

    if (!token) {
      throw new Error('No authentication token received');
    }

    // Store token
    await chrome.storage.local.set({ authToken: token });

    // Show success message
    loginSuccess.style.display = 'block';
    loginSuccess.textContent = '✓ Signed in successfully!';

    // Clear form
    loginForm.reset();

    // Switch to account view after short delay
    setTimeout(async () => {
      await showAccountSection();
    }, 1000);

  } catch (error) {
    console.error('Login error:', error);
    loginError.style.display = 'block';
    loginError.textContent = error.message || 'Failed to sign in. Please check your credentials and try again.';
  } finally {
    loginBtn.disabled = false;
    loginBtn.classList.remove('loading');
    loginBtn.textContent = 'Sign In';
  }
});

// Handle logout
logoutBtn.addEventListener('click', async () => {
  if (!confirm('Are you sure you want to sign out?')) {
    return;
  }

  // Clear stored token
  await chrome.storage.local.remove('authToken');

  // Show login section
  showLoginSection();
});

// Open dashboard button
openDashboardBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: `${DASHBOARD_URL}/jobs` });
});

// Verify token is valid
async function verifyToken(token) {
  try {
    const response = await fetch(`${API_BASE}/user`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    return response.ok;
  } catch (error) {
    console.error('Token verification failed:', error);
    return false;
  }
}

// Load user data
async function loadUserData() {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    if (!authToken) {
      throw new Error('No auth token');
    }

    const response = await fetch(`${API_BASE}/user`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }

    const data = await response.json();

    if (data.success && data.user) {
      const user = data.user;

      // Update UI
      userEmailSpan.textContent = user.email;
      weeklyGoalSpan.textContent = `${user.weeklyApplicationGoal || 10} applications`;
    }
  } catch (error) {
    console.error('Failed to load user data:', error);
    userEmailSpan.textContent = 'Error loading data';
  }
}

// Load job statistics
async function loadStats() {
  try {
    const { authToken } = await chrome.storage.local.get('authToken');

    if (!authToken) {
      throw new Error('No auth token');
    }

    const response = await fetch(`${API_BASE}/jobs/stats`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch stats');
    }

    const data = await response.json();

    if (data.success) {
      // Update stats
      statTotalSpan.textContent = data.total || 0;
      statActiveSpan.textContent = data.active || 0;
      statThisWeekSpan.textContent = data.thisWeekApplications || 0;
    }
  } catch (error) {
    console.error('Failed to load stats:', error);
    statTotalSpan.textContent = '—';
    statActiveSpan.textContent = '—';
    statThisWeekSpan.textContent = '—';
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);

// Career Forward Quiver - LinkedIn Content Script
// Detects jobs on LinkedIn and enables quick-add functionality

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    site: 'linkedin',
    selectors: {
      // Job card container - updated for LinkedIn's structure
      jobCard: '[data-job-id]',
      jobTitle: 'h2.top-card-title',
      company: 'a.topcard__company-name',
      location: '.topcard__location',
      salary: '.salary',
      description: '.show-more-less-html__markup',
      jobUrl: 'meta[property="og:url"]',
    },
    debounceDelay: 500,
  };

  let floatingButton = null;
  let currentJobData = null;
  let debounceTimer = null;

  /**
   * Extract job details from current LinkedIn job page
   * @returns {Object|null} Job data or null if not on a job page
   */
  function extractJobData() {
    try {
      // Get job ID from URL or data attributes
      const jobIdMatch = window.location.pathname.match(/view\/jobs\/(\d+)/);
      if (!jobIdMatch) {
        console.log('Not on a LinkedIn job page');
        return null;
      }
      const jobId = jobIdMatch[1];

      // Extract title
      const titleElement = document.querySelector(CONFIG.selectors.jobTitle);
      const title = titleElement?.textContent?.trim() || 'Unknown Job Title';

      // Extract company
      const companyElement = document.querySelector(CONFIG.selectors.company);
      const company = companyElement?.textContent?.trim() || 'Unknown Company';

      // Extract location
      const locationElement = document.querySelector(CONFIG.selectors.location);
      const location = locationElement?.textContent?.trim() || 'Unknown Location';

      // Extract salary (if available)
      const salaryElement = document.querySelector(CONFIG.selectors.salary);
      const salary = salaryElement?.textContent?.trim() || null;

      // Extract description
      const descElement = document.querySelector(CONFIG.selectors.description);
      let description = descElement?.textContent?.trim() || '';

      // Clean up description - remove "Show more" text
      description = description.replace(/Show more|Show less/gi, '').trim();

      // Get current page URL
      const url = window.location.href;

      // Verify we have essential data
      if (!title || title === 'Unknown Job Title') {
        return null;
      }

      return {
        jobId,
        title,
        company,
        location,
        salary,
        description,
        url,
        source: 'linkedin',
        extractedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error extracting LinkedIn job data:', error);
      return null;
    }
  }

  /**
   * Create and inject floating "Add to Quiver" button
   */
  function createFloatingButton() {
    if (floatingButton && floatingButton.parentNode) {
      return; // Button already exists
    }

    const button = document.createElement('button');
    button.id = 'career-forward-quiver-button';
    button.className = 'cf-quiver-button';
    button.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 5v14M5 12h14"></path>
      </svg>
      <span>Add to Quiver</span>
    `;

    button.addEventListener('click', handleAddToQuiver);
    document.body.appendChild(button);
    floatingButton = button;
  }

  /**
   * Remove floating button
   */
  function removeFloatingButton() {
    if (floatingButton && floatingButton.parentNode) {
      floatingButton.remove();
      floatingButton = null;
    }
  }

  /**
   * Handle "Add to Quiver" button click
   */
  async function handleAddToQuiver() {
    const jobData = extractJobData();

    if (!jobData) {
      showNotification('Could not extract job information. Please refresh and try again.', 'error');
      return;
    }

    currentJobData = jobData;
    const button = document.getElementById('career-forward-quiver-button');

    // Show loading state
    if (button) {
      button.disabled = true;
      button.classList.add('loading');
      button.innerHTML = `
        <svg class="spinner" width="16" height="16" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"
                  stroke-dasharray="60" stroke-dashoffset="0"></circle>
        </svg>
        <span>Adding...</span>
      `;
    }

    try {
      // Send to background script
      chrome.runtime.sendMessage(
        { action: 'addJob', jobData },
        (response) => {
          if (button) {
            button.disabled = false;
            button.classList.remove('loading');
          }

          if (response?.success) {
            showNotification('✓ Job added to Quiver!', 'success');
            if (button) {
              button.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"></path>
                </svg>
                <span>Added to Quiver</span>
              `;
              button.classList.add('success');
              setTimeout(() => {
                if (button.parentNode) {
                  button.classList.remove('success');
                  button.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M12 5v14M5 12h14"></path>
                    </svg>
                    <span>Add to Quiver</span>
                  `;
                }
              }, 3000);
            }
          } else {
            const errorMsg = response?.error || 'Failed to add job. Please try again.';
            showNotification(errorMsg, 'error');
          }
        }
      );
    } catch (error) {
      console.error('Error adding job:', error);
      showNotification('Error adding job. Please try again.', 'error');
      if (button) {
        button.disabled = false;
        button.classList.remove('loading');
        button.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14"></path>
          </svg>
          <span>Add to Quiver</span>
        `;
      }
    }
  }

  /**
   * Show notification toast
   */
  function showNotification(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `cf-toast cf-toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  /**
   * Check if we're on a job details page
   */
  function isOnJobPage() {
    return /\/view\/jobs\/\d+/.test(window.location.pathname);
  }

  /**
   * Monitor for page changes and update UI
   */
  function monitorPageChanges() {
    let lastUrl = window.location.href;

    // Use URL change detection (LinkedIn SPAs don't always reload)
    const observer = new MutationObserver(() => {
      const currentUrl = window.location.href;

      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          if (isOnJobPage()) {
            createFloatingButton();
          } else {
            removeFloatingButton();
          }
        }, CONFIG.debounceDelay);
      }
    });

    observer.observe(document, {
      subtree: true,
      childList: true,
    });
  }

  /**
   * Listen for messages from background script
   */
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'extractAndAddJob') {
      handleAddToQuiver();
      sendResponse({ received: true });
    }
  });

  /**
   * Initialize content script
   */
  function init() {
    // Check if we're on a job page
    if (isOnJobPage()) {
      createFloatingButton();
      monitorPageChanges();
    } else {
      monitorPageChanges();
    }

    console.log('Career Forward Quiver - LinkedIn content script loaded');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

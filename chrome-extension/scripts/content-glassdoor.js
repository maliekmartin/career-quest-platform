// Career Forward Quiver - Glassdoor Content Script
// Detects jobs on Glassdoor and enables quick-add functionality

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    site: 'glassdoor',
    selectors: {
      // Job details container
      jobDetails: '[data-test="JobDetails"]',
      jobTitle: '[data-test="job-title"], h1.JobDetail_jobTitle__qb_1K, h1[class*="JobTitle"]',
      company: '[data-test="companyHeaderLink"], .JobDetail_jobDetailHeader__company',
      location: '[data-test="emp-location"], [class*="JobDetail_job"][class*="location"]',
      salary: '[data-test="detailSalaryEstimate"], .Salary_salary__hE3Sh, [class*="salary"]',
      description: '[data-test="JobDesc-jobDescription"], .JobDetail_jobDescription__content, [id*="JobDesc"]',
      jobUrl: 'meta[property="og:url"]',
    },
    debounceDelay: 500,
  };

  let floatingButton = null;
  let currentJobData = null;
  let debounceTimer = null;

  /**
   * Extract job details from current Glassdoor job page
   * @returns {Object|null} Job data or null if not on a job page
   */
  function extractJobData() {
    try {
      // Get job ID from URL
      const jobIdMatch = window.location.pathname.match(/\/job-listing\/([a-zA-Z0-9_-]+)/);
      let jobId = null;

      if (jobIdMatch) {
        jobId = jobIdMatch[1];
      } else {
        // Try alternate URL pattern
        const altMatch = window.location.pathname.match(/\/Job\/([a-zA-Z0-9_-]+)/);
        if (altMatch) {
          jobId = altMatch[1];
        }
      }

      if (!jobId) {
        console.log('Not on a Glassdoor job details page');
        return null;
      }

      // Extract title
      let title = null;
      const titleSelectors = [
        document.querySelector('[data-test="job-title"]'),
        document.querySelector('h1[class*="JobTitle"]'),
        document.querySelector('.JobDetail_jobTitle__qb_1K'),
      ];

      for (const element of titleSelectors) {
        if (element) {
          title = element.textContent?.trim();
          if (title) break;
        }
      }
      title = title || 'Unknown Job Title';

      // Extract company
      let company = null;
      const companySelectors = [
        document.querySelector('[data-test="companyHeaderLink"]'),
        document.querySelector('.JobDetail_jobDetailHeader__company'),
        document.querySelector('[class*="CompanyName"]'),
      ];

      for (const element of companySelectors) {
        if (element) {
          company = element.textContent?.trim();
          if (company) break;
        }
      }
      company = company || 'Unknown Company';

      // Extract location
      let location = null;
      const locationSelectors = [
        document.querySelector('[data-test="emp-location"]'),
        document.querySelector('[class*="JobDetail_job"][class*="location"]'),
        document.querySelector('[class*="JobLocation"]'),
      ];

      for (const element of locationSelectors) {
        if (element) {
          location = element.textContent?.trim();
          if (location) break;
        }
      }
      location = location || 'Unknown Location';

      // Extract salary
      let salary = null;
      const salarySelectors = [
        document.querySelector('[data-test="detailSalaryEstimate"]'),
        document.querySelector('.Salary_salary__hE3Sh'),
        document.querySelector('[class*="salary"]'),
      ];

      for (const element of salarySelectors) {
        if (element) {
          salary = element.textContent?.trim();
          if (salary) break;
        }
      }

      // Extract description
      let descElement = document.querySelector('[data-test="JobDesc-jobDescription"]');
      if (!descElement) {
        descElement = document.querySelector('.JobDetail_jobDescription__content');
      }
      if (!descElement) {
        descElement = document.querySelector('[id*="JobDesc"]');
      }

      let description = descElement?.textContent?.trim() || '';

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
        source: 'glassdoor',
        extractedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error extracting Glassdoor job data:', error);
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
    // Check for job ID in URL
    const hasJobId = /\/job-listing\/[a-zA-Z0-9_-]+|\/Job\/[a-zA-Z0-9_-]+/.test(window.location.pathname);
    // Check for job details element presence
    const hasJobDetails = document.querySelector('[data-test="job-title"]') ||
                         document.querySelector('h1[class*="JobTitle"]') ||
                         document.querySelector('[class*="JobDetail"]');

    return hasJobId && hasJobDetails;
  }

  /**
   * Monitor for page changes and update UI
   */
  function monitorPageChanges() {
    let lastUrl = window.location.href;

    // Use URL and DOM change detection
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

    console.log('Career Forward Quiver - Glassdoor content script loaded');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

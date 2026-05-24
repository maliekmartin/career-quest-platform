// Career Forward Quiver - ZipRecruiter Content Script
// Detects jobs on ZipRecruiter and enables quick-add functionality

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    site: 'ziprecruiter',
    selectors: {
      // Job details container
      jobDetails: '[data-test-id="job-details"], .job_details, main[id*="job"]',
      jobTitle: 'h1[data-automation="job-detail-title"], h1.t-5xl, h1[class*="Title"]',
      company: '[data-automation="employer-name"], [class*="CompanyName"], a[href*="/company/"]',
      location: '[data-automation="job-location"], [class*="Location"], [itemprop="jobLocation"]',
      salary: '[data-automation="job-salary"], [class*="salary"], [class*="Salary"]',
      description: '[data-automation="job-description"], [class*="JobDescription"], .job_description',
      jobUrl: 'meta[property="og:url"]',
    },
    debounceDelay: 500,
  };

  let floatingButton = null;
  let currentJobData = null;
  let debounceTimer = null;

  /**
   * Extract job details from current ZipRecruiter job page
   * @returns {Object|null} Job data or null if not on a job page
   */
  function extractJobData() {
    try {
      // Get job ID from URL
      // ZipRecruiter URLs: /c/Company_Name/Job_ID/job or similar
      const jobIdMatch = window.location.pathname.match(/\/Job.*?\/(\d+)|\/job\/(\d+)|\/(\d+)-[a-z0-9-]*$/i);
      let jobId = null;

      if (jobIdMatch) {
        jobId = jobIdMatch[1] || jobIdMatch[2] || jobIdMatch[3];
      }

      // Fallback: try to extract from current URL
      if (!jobId) {
        const pathParts = window.location.pathname.split('/').filter(p => /^\d+$/.test(p));
        if (pathParts.length > 0) {
          jobId = pathParts[0];
        }
      }

      if (!jobId) {
        console.log('Not on a ZipRecruiter job details page');
        return null;
      }

      // Extract title
      let title = null;
      const titleSelectors = [
        document.querySelector('h1[data-automation="job-detail-title"]'),
        document.querySelector('h1.t-5xl'),
        document.querySelector('h1[class*="Title"]'),
        document.querySelector('h1'),
      ];

      for (const element of titleSelectors) {
        if (element && element.offsetParent !== null) { // Check if visible
          title = element.textContent?.trim();
          if (title && title.length > 3) break; // Avoid empty or tiny text
        }
      }
      title = title || 'Unknown Job Title';

      // Extract company
      let company = null;
      const companySelectors = [
        document.querySelector('[data-automation="employer-name"]'),
        document.querySelector('[class*="CompanyName"]'),
        document.querySelector('a[href*="/company/"]'),
        document.querySelector('[itemprop="hiringOrganization"]'),
      ];

      for (const element of companySelectors) {
        if (element) {
          company = element.textContent?.trim();
          if (company && company.length > 2) break;
        }
      }
      company = company || 'Unknown Company';

      // Extract location
      let location = null;
      const locationSelectors = [
        document.querySelector('[data-automation="job-location"]'),
        document.querySelector('[class*="Location"]'),
        document.querySelector('[itemprop="jobLocation"]'),
      ];

      for (const element of locationSelectors) {
        if (element) {
          location = element.textContent?.trim();
          if (location && location.length > 2) break;
        }
      }
      location = location || 'Unknown Location';

      // Extract salary
      let salary = null;
      const salarySelectors = [
        document.querySelector('[data-automation="job-salary"]'),
        document.querySelector('[class*="salary"]'),
        document.querySelector('[itemprop="baseSalary"]'),
      ];

      for (const element of salarySelectors) {
        if (element) {
          salary = element.textContent?.trim();
          if (salary && salary.length > 2) break;
        }
      }

      // Extract description
      let descElement = document.querySelector('[data-automation="job-description"]');
      if (!descElement) {
        descElement = document.querySelector('[class*="JobDescription"]');
      }
      if (!descElement) {
        descElement = document.querySelector('.job_description');
      }
      if (!descElement) {
        // Fallback to main content area
        descElement = document.querySelector('main [class*="description"]');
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
        source: 'ziprecruiter',
        extractedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error extracting ZipRecruiter job data:', error);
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
    const hasJobId = /\/c\/|\/job\/|\d+/.test(window.location.pathname);
    // Check for job title element presence
    const hasJobTitle = document.querySelector('h1[data-automation="job-detail-title"]') ||
                       document.querySelector('h1.t-5xl') ||
                       (document.querySelector('h1') && document.querySelector('h1').offsetParent !== null);

    return hasJobId && hasJobTitle;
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

    console.log('Career Forward Quiver - ZipRecruiter content script loaded');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

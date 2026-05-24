// Career Forward Quiver - Indeed Content Script
// Detects jobs on Indeed and enables quick-add functionality

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    site: 'indeed',
    selectors: {
      // Job details container
      jobDetails: '.jobsearch-JobComponent',
      jobViewContainer: '[data-testid="jobsearch-JobMetadataHeader"]',
      jobTitle: '[data-testid="jobsearch-JobMetadataHeader"] h1, .jobsearch-JobMetadataHeader h1, .icl-Heading-semibold',
      company: '[data-testid="inlineHeader-companyName"], .jobsearch-InlineCompanyRating span, .company a, .jobsearch-JobComponent-companyName',
      location: '[data-testid="job-location"], .jobsearch-JobMetadataHeader .jobsearch-JobMetadata-item, .jobsearch-JobMetadataHeader [data-testid="jobsearch-JobMetadataHeader"] + * [data-testid]',
      salary: '[data-testid="jobsearch-JobMetadataHeader"] .js-job-details-compensation, .salary, [aria-label*="salary"]',
      description: '[id="jobDescriptionText"], .jobsearch-jobDescriptionText, .icl-u-xs-mt--md .icl-RichTextContent',
      jobUrl: 'meta[property="og:url"]',
    },
    debounceDelay: 500,
  };

  let floatingButton = null;
  let currentJobData = null;
  let debounceTimer = null;

  /**
   * Extract job details from current Indeed job page
   * @returns {Object|null} Job data or null if not on a job page
   */
  function extractJobData() {
    try {
      // Get job ID from URL
      const jobIdMatch = window.location.search.match(/jk=([a-zA-Z0-9_-]+)/);
      if (!jobIdMatch) {
        console.log('Not on an Indeed job details page');
        return null;
      }
      const jobId = jobIdMatch[1];

      // Extract title - Indeed uses multiple possible selectors
      let title = null;
      const titleSelectors = [
        document.querySelector('h1[data-testid*="jobsearch"]'),
        document.querySelector('.icl-Heading-semibold'),
        document.querySelector('[data-testid="jobsearch-JobMetadataHeader"] h1'),
        document.querySelector('h1.jobsearch-JobMetadataHeader__heading'),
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
        document.querySelector('[data-testid="inlineHeader-companyName"]'),
        document.querySelector('.jobsearch-InlineCompanyRating'),
        document.querySelector('[data-testid*="company"]'),
        document.querySelector('[itemprop="hiringOrganization"]'),
      ];

      for (const element of companySelectors) {
        if (element) {
          company = element.textContent?.trim();
          if (company && company !== 'Company reviews') break;
        }
      }
      company = company || 'Unknown Company';

      // Extract location
      let location = null;
      const locationSelectors = [
        document.querySelector('[data-testid="job-location"]'),
        document.querySelector('[itemprop="jobLocation"]'),
        document.evaluate(
          "//div[contains(text(), 'Job location')]/../following-sibling::*",
          document,
          null,
          XPathResult.FIRST_ORDERED_NODE_TYPE,
          null
        )?.singleNodeValue,
      ];

      for (const element of locationSelectors) {
        if (element) {
          location = element.textContent?.trim();
          if (location && location !== 'Job location') break;
        }
      }
      location = location || 'Unknown Location';

      // Extract salary
      let salary = null;
      const salarySelectors = [
        document.querySelector('[aria-label*="salary"], [aria-label*="Salary"]'),
        document.querySelector('.salary'),
        document.querySelector('[data-testid*="salary"]'),
      ];

      for (const element of salarySelectors) {
        if (element) {
          salary = element.textContent?.trim();
          if (salary) break;
        }
      }

      // Extract description
      const descElement = document.querySelector('[id="jobDescriptionText"]') ||
                         document.querySelector('.jobsearch-jobDescriptionText') ||
                         document.querySelector('[data-testid="jobDescription"]');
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
        source: 'indeed',
        extractedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error extracting Indeed job data:', error);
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
    const hasJobId = /jk=[a-zA-Z0-9_-]+/.test(window.location.search);
    // Check for job details element presence
    const hasJobDetails = document.querySelector('[id="jobDescriptionText"]') ||
                         document.querySelector('.jobsearch-jobDescriptionText') ||
                         document.querySelector('[data-testid="jobDescription"]');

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

    console.log('Career Forward Quiver - Indeed content script loaded');
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// Popup script for YouTube Productivity Filter

let customKeywords = [];

// Load initial state
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  loadStats();
  setupEventListeners();
  
  // Update stats every 2 seconds when popup is open
  setInterval(loadStats, 2000);
});

function loadSettings() {
  chrome.storage.sync.get(['enabled', 'customKeywords'], (result) => {
    const toggle = document.getElementById('toggleFilter');
    const statusText = document.getElementById('statusText');
    
    toggle.checked = result.enabled !== false; // Default to true
    updateStatusText(toggle.checked);
    
    if (result.customKeywords) {
      customKeywords = result.customKeywords;
      displayKeywords();
    }
  });
}

function loadStats() {
  chrome.storage.local.get(['stats'], (result) => {
    if (result.stats) {
      document.getElementById('videosShown').textContent = result.stats.videosShown || 0;
      document.getElementById('videosHidden').textContent = result.stats.videosHidden || 0;
    }
  });
}

function setupEventListeners() {
  // Toggle filter
  document.getElementById('toggleFilter').addEventListener('change', (e) => {
    const enabled = e.target.checked;
    chrome.storage.sync.set({ enabled }, () => {
      updateStatusText(enabled);
      
      // Reload the active YouTube tab
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].url.includes('youtube.com')) {
          chrome.tabs.reload(tabs[0].id);
        }
      });
    });
  });

  // Add keyword
  const keywordInput = document.getElementById('keywordInput');
  const addBtn = document.getElementById('addKeyword');
  
  addBtn.addEventListener('click', () => addKeyword());
  keywordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addKeyword();
  });

  // Refresh page
  document.getElementById('refreshPage').addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url.includes('youtube.com')) {
        chrome.tabs.reload(tabs[0].id);
        showNotification('Page refreshed!');
      }
    });
  });

  // Reset stats
  document.getElementById('resetStats').addEventListener('click', () => {
    chrome.storage.local.set({ 
      stats: { videosHidden: 0, videosShown: 0 } 
    }, () => {
      loadStats();
      showNotification('Stats reset!');
    });
  });
}

function updateStatusText(enabled) {
  const statusText = document.getElementById('statusText');
  if (enabled) {
    statusText.textContent = 'Active';
    statusText.classList.remove('inactive');
  } else {
    statusText.textContent = 'Inactive';
    statusText.classList.add('inactive');
  }
}

function addKeyword() {
  const input = document.getElementById('keywordInput');
  const keyword = input.value.trim().toLowerCase();
  
  if (!keyword) return;
  
  if (customKeywords.includes(keyword)) {
    showNotification('Keyword already exists!', 'warning');
    return;
  }
  
  customKeywords.push(keyword);
  chrome.storage.sync.set({ customKeywords }, () => {
    input.value = '';
    displayKeywords();
    showNotification('Keyword added!', 'success');
    
    // Reload YouTube tab to apply new keyword
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url.includes('youtube.com')) {
        chrome.tabs.reload(tabs[0].id);
      }
    });
  });
}

function removeKeyword(keyword) {
  customKeywords = customKeywords.filter(k => k !== keyword);
  chrome.storage.sync.set({ customKeywords }, () => {
    displayKeywords();
    showNotification('Keyword removed!', 'success');
    
    // Reload YouTube tab to apply changes
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].url.includes('youtube.com')) {
        chrome.tabs.reload(tabs[0].id);
      }
    });
  });
}

function displayKeywords() {
  const container = document.getElementById('keywordsList');
  
  if (customKeywords.length === 0) {
    container.innerHTML = '<div class="empty-state">No custom keywords yet. Add one above!</div>';
    return;
  }
  
  container.innerHTML = customKeywords.map(keyword => `
    <div class="keyword-tag">
      <span>${keyword}</span>
      <button class="remove-keyword" data-keyword="${keyword}">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  `).join('');
  
  // Add event listeners to remove buttons
  container.querySelectorAll('.remove-keyword').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const keyword = e.currentTarget.getAttribute('data-keyword');
      removeKeyword(keyword);
    });
  });
}

function showNotification(message, type = 'info') {
  // Create a simple toast notification
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    animation: slideUp 0.3s ease;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideDown 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateX(-50%) translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  }
  
  @keyframes slideDown {
    from {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    to {
      opacity: 0;
      transform: translateX(-50%) translateY(20px);
    }
  }
`;
document.head.appendChild(style);

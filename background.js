// Background service worker for YouTube Productivity Filter

// Initialize default settings on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({
    enabled: true,
    customKeywords: []
  });
  
  chrome.storage.local.set({
    stats: {
      videosHidden: 0,
      videosShown: 0
    }
  });
  
  console.log('YouTube Productivity Filter installed!');
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateStats') {
    chrome.storage.local.get(['stats'], (result) => {
      const stats = result.stats || { videosHidden: 0, videosShown: 0 };
      stats.videosHidden = (stats.videosHidden || 0) + (request.hidden || 0);
      stats.videosShown = (stats.videosShown || 0) + (request.shown || 0);
      chrome.storage.local.set({ stats });
    });
  }
  return true;
});

// Optional: Add badge to show filter status
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.enabled) {
    updateBadge(changes.enabled.newValue);
  }
});

function updateBadge(enabled) {
  if (enabled) {
    chrome.action.setBadgeText({ text: 'ON' });
    chrome.action.setBadgeBackgroundColor({ color: '#10b981' });
  } else {
    chrome.action.setBadgeText({ text: 'OFF' });
    chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
  }
}

// Set initial badge
chrome.storage.sync.get(['enabled'], (result) => {
  updateBadge(result.enabled !== false);
});

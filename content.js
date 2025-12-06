// YouTube Productivity Filter - Content Script

// Productivity keywords to filter content
const PRODUCTIVITY_KEYWORDS = [
  'productivity', 'study', 'learning', 'tutorial', 'education', 'course',
  'programming', 'coding', 'development', 'web dev', 'software',
  'time management', 'focus', 'work', 'career', 'business',
  'motivation', 'self improvement', 'skill', 'knowledge', 'books',
  'reading', 'writing', 'creative', 'design', 'marketing',
  'finance', 'invest', 'money management', 'startup', 'entrepreneur',
  'science', 'technology', 'math', 'physics', 'engineering',
  'language learning', 'lecture', 'documentary', 'how to', 'guide',
  'tips', 'advice', 'strategy', 'planning', 'goals', 'habits'
];

let isEnabled = true;
let stats = {
  videosHidden: 0,
  videosShown: 0
};

// Load settings from storage
chrome.storage.sync.get(['enabled', 'customKeywords'], (result) => {
  isEnabled = result.enabled !== false; // Default to true
  if (result.customKeywords && result.customKeywords.length > 0) {
    PRODUCTIVITY_KEYWORDS.push(...result.customKeywords);
  }
  if (isEnabled) {
    startFiltering();
  }
});

// Listen for settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.enabled) {
    isEnabled = changes.enabled.newValue;
    if (isEnabled) {
      startFiltering();
    } else {
      stopFiltering();
    }
  }
  if (changes.customKeywords) {
    location.reload(); // Reload to apply new keywords
  }
});

function isProductivityContent(text) {
  if (!text) return false;
  const lowerText = text.toLowerCase();
  return PRODUCTIVITY_KEYWORDS.some(keyword => lowerText.includes(keyword.toLowerCase()));
}

function hideElement(element) {
  if (element && !element.hasAttribute('data-productivity-hidden')) {
    element.style.display = 'none';
    element.setAttribute('data-productivity-hidden', 'true');
    stats.videosHidden++;
  }
}

function showElement(element) {
  if (element && !element.hasAttribute('data-productivity-shown')) {
    element.setAttribute('data-productivity-shown', 'true');
    stats.videosShown++;
  }
}

function filterVideoElement(videoElement) {
  if (!isEnabled) return;

  // Get video title
  const titleElement = videoElement.querySelector('#video-title, .title, h3, a#video-title-link');
  const title = titleElement?.textContent || titleElement?.getAttribute('title') || '';

  // Get video description/metadata
  const metadataElement = videoElement.querySelector('#metadata-line, .metadata, #description-text');
  const metadata = metadataElement?.textContent || '';

  // Get channel name
  const channelElement = videoElement.querySelector('#channel-name, .channel-name, #text');
  const channel = channelElement?.textContent || '';

  const combinedText = `${title} ${metadata} ${channel}`;

  if (isProductivityContent(combinedText)) {
    showElement(videoElement);
  } else {
    hideElement(videoElement);
  }
}

function filterVideos() {
  if (!isEnabled) return;

  // Home page video thumbnails
  const homeVideos = document.querySelectorAll('ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer');
  homeVideos.forEach(filterVideoElement);

  // Sidebar recommendations
  const sidebarVideos = document.querySelectorAll('ytd-compact-video-renderer, ytd-video-renderer');
  sidebarVideos.forEach(filterVideoElement);

  // Search results
  const searchResults = document.querySelectorAll('ytd-video-renderer');
  searchResults.forEach(filterVideoElement);

  // Playlist videos
  const playlistVideos = document.querySelectorAll('ytd-playlist-video-renderer, ytd-playlist-panel-video-renderer');
  playlistVideos.forEach(filterVideoElement);

  // Update stats in storage
  chrome.storage.local.set({ stats });
}

function filterPlaylists() {
  if (!isEnabled) return;

  const playlists = document.querySelectorAll('ytd-playlist-renderer, ytd-grid-playlist-renderer');
  
  playlists.forEach(playlist => {
    const titleElement = playlist.querySelector('#video-title, .title');
    const title = titleElement?.textContent || '';

    if (isProductivityContent(title)) {
      showElement(playlist);
    } else {
      hideElement(playlist);
    }
  });
}

function stopFiltering() {
  // Show all hidden elements
  const hiddenElements = document.querySelectorAll('[data-productivity-hidden]');
  hiddenElements.forEach(element => {
    element.style.display = '';
    element.removeAttribute('data-productivity-hidden');
  });

  const shownElements = document.querySelectorAll('[data-productivity-shown]');
  shownElements.forEach(element => {
    element.removeAttribute('data-productivity-shown');
  });

  stats = { videosHidden: 0, videosShown: 0 };
  chrome.storage.local.set({ stats });
}

function startFiltering() {
  filterVideos();
  filterPlaylists();

  // Create observer for dynamically loaded content
  const observer = new MutationObserver((mutations) => {
    filterVideos();
    filterPlaylists();
  });

  // Observe the main content area
  const targetNode = document.querySelector('ytd-app');
  if (targetNode) {
    observer.observe(targetNode, {
      childList: true,
      subtree: true
    });
  }

  // Also filter on scroll (for infinite scroll)
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      filterVideos();
      filterPlaylists();
    }, 300);
  });
}

// Initial filter when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(startFiltering, 1000);
  });
} else {
  setTimeout(startFiltering, 1000);
}

// Filter on URL changes (for YouTube's SPA navigation)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    stats = { videosHidden: 0, videosShown: 0 }; // Reset stats on navigation
    setTimeout(() => {
      filterVideos();
      filterPlaylists();
    }, 1000);
  }
}).observe(document, { subtree: true, childList: true });

console.log('YouTube Productivity Filter: Active');

# 🧪 Testing Guide for YouTube Productivity Filter

## ✅ Pre-Installation Checklist

Before installing the extension, make sure you have:
- [ ] Google Chrome, Edge, or any Chromium-based browser installed
- [ ] The `youtube-productivity-filter` folder accessible on your computer
- [ ] All files in the folder (manifest.json, content.js, popup.html, etc.)
- [ ] The `icons` folder with all three icon files

## 🔧 Installation Testing

### Test 1: Load the Extension
1. Open `chrome://extensions/`
2. Enable Developer Mode
3. Click "Load unpacked"
4. Select the `youtube-productivity-filter` folder
5. **Expected Result**: ✅ Extension appears in the extensions list without errors

### Test 2: Verify Extension Icon
1. Check the extensions toolbar (top-right of browser)
2. **Expected Result**: ✅ You should see the purple gradient icon with a checkmark

### Test 3: Check Badge Status
1. Look at the extension icon
2. **Expected Result**: ✅ Should show "ON" badge in green

## 🎯 Functionality Testing

### Test 4: Open Extension Popup
1. Click the extension icon
2. **Expected Result**: ✅ Beautiful popup opens with:
   - Purple gradient header
   - "Productivity Filter" title
   - Toggle switch (ON)
   - Statistics showing 0/0
   - Custom keywords section
   - Action buttons

### Test 5: YouTube Homepage Filtering
1. Navigate to [YouTube.com](https://www.youtube.com)
2. Wait 1-2 seconds for filtering to apply
3. **Expected Result**: ✅ Non-productivity videos should be hidden
4. **Check**: Scroll down and observe that filtering continues

### Test 6: Statistics Update
1. Open the extension popup after visiting YouTube
2. Check the statistics
3. **Expected Result**: ✅ Numbers should show:
   - "Productive Videos" > 0
   - "Distractions Blocked" might be > 0

### Test 7: Toggle Filter Off
1. Click the extension icon
2. Toggle the switch to OFF
3. **Expected Result**: ✅ 
   - Page automatically refreshes
   - All videos become visible
   - Badge shows "OFF" in red
   - Status text shows "Inactive"

### Test 8: Toggle Filter On
1. Toggle the switch back to ON
2. **Expected Result**: ✅
   - Page refreshes
   - Filtering resumes
   - Badge shows "ON" in green
   - Status text shows "Active"

### Test 9: Add Custom Keyword
1. Open the popup
2. Type "machine learning" in the input field
3. Click the + button (or press Enter)
4. **Expected Result**: ✅
   - Keyword appears as a tag below the input
   - Page refreshes automatically
   - Videos matching "machine learning" are now shown

### Test 10: Remove Custom Keyword
1. Click the × button next to your custom keyword
2. **Expected Result**: ✅
   - Keyword is removed from the list
   - Page refreshes
   - Filtering updates

### Test 11: Multiple Keywords
1. Add several keywords: "web design", "programming", "finance"
2. **Expected Result**: ✅
   - All keywords appear as tags
   - Videos matching ANY of these keywords are shown

### Test 12: Refresh Page Button
1. Click "Refresh Page" in the popup
2. **Expected Result**: ✅ YouTube page reloads and re-applies filters

### Test 13: Reset Statistics
1. Click "Reset Stats" button
2. Check the statistics
3. **Expected Result**: ✅ Both counters reset to 0

## 📍 Navigation Testing

### Test 14: YouTube Search
1. Search for "productivity tips" on YouTube
2. **Expected Result**: ✅ Search results are filtered (productive videos shown, non-productive hidden)

### Test 15: YouTube Recommendations Sidebar
1. Click on any video to watch it
2. Look at the sidebar recommendations
3. **Expected Result**: ✅ Sidebar videos are filtered

### Test 16: YouTube Home Navigation
1. Click the YouTube logo to go home
2. **Expected Result**: ✅ Filtering reapplies on the homepage

### Test 17: Playlist Page
1. Navigate to any playlist
2. **Expected Result**: ✅ Non-productive playlists are hidden

### Test 18: Subscriptions Page
1. Go to YouTube Subscriptions
2. **Expected Result**: ✅ Videos from subscriptions are filtered

### Test 19: Trending Page
1. Navigate to YouTube Trending
2. **Expected Result**: ✅ Non-productive trending videos are hidden

## 🔄 Dynamic Content Testing

### Test 20: Infinite Scroll
1. Go to YouTube homepage
2. Scroll down continuously
3. **Expected Result**: ✅ New videos that load are also filtered

### Test 21: Quick Navigation
1. Quickly switch between Home, Trending, and Subscriptions
2. **Expected Result**: ✅ Filtering applies on each page without delays

## 💾 Persistence Testing

### Test 22: Settings Persistence
1. Add custom keywords and toggle the filter OFF
2. Close the browser completely
3. Reopen the browser and check the extension
4. **Expected Result**: ✅ Settings are preserved (keywords saved, filter still OFF)

### Test 23: Statistics Persistence
1. Browse YouTube for a few minutes
2. Close and reopen the popup
3. **Expected Result**: ✅ Statistics remain the same

### Test 24: Cross-Tab Synchronization
1. Open YouTube in two different tabs
2. Change settings in popup on tab 1
3. **Expected Result**: ✅ Changes apply to both tabs after refresh

## 🎨 UI/UX Testing

### Test 25: Popup Responsiveness
1. Resize the browser window
2. Open the popup
3. **Expected Result**: ✅ Popup maintains its layout and looks good

### Test 26: Animation Smoothness
1. Toggle the filter on/off several times
2. Add and remove keywords
3. **Expected Result**: ✅ All animations are smooth with no lag

### Test 27: Long Keyword Lists
1. Add 10+ custom keywords
2. **Expected Result**: ✅ Keywords list becomes scrollable and looks good

### Test 28: Empty Keywords State
1. Remove all custom keywords
2. **Expected Result**: ✅ Shows "No custom keywords yet. Add one above!" message

## 🐛 Edge Case Testing

### Test 29: Very Long Keyword
1. Try adding a very long keyword (50+ characters)
2. **Expected Result**: ✅ Keyword is added and displays properly (might wrap)

### Test 30: Special Characters in Keywords
1. Try adding keywords with special characters: "c++", "node.js", "ai/ml"
2. **Expected Result**: ✅ Keywords work correctly

### Test 31: Duplicate Keywords
1. Add a keyword (e.g., "coding")
2. Try adding the same keyword again
3. **Expected Result**: ✅ Shows warning notification "Keyword already exists!"

### Test 32: Empty Keyword Input
1. Try clicking + button with empty input
2. **Expected Result**: ✅ Nothing happens (no error)

### Test 33: Case Sensitivity
1. Add keyword "Python"
2. Verify videos with "python", "PYTHON", "PyThOn" are shown
3. **Expected Result**: ✅ Filtering is case-insensitive

## 🚀 Performance Testing

### Test 34: Load Time
1. Navigate to YouTube
2. Measure time until filtering completes
3. **Expected Result**: ✅ Filtering completes within 1-2 seconds

### Test 35: CPU Usage
1. Open Task Manager / Activity Monitor
2. Browse YouTube with the extension
3. **Expected Result**: ✅ No significant CPU spike

### Test 36: Memory Usage
1. Check memory usage in Chrome Task Manager (Shift+Esc)
2. **Expected Result**: ✅ Extension uses minimal memory (< 10 MB)

## 🔒 Security Testing

### Test 37: Permissions Check
1. Go to `chrome://extensions/`
2. Click "Details" on the extension
3. Check permissions
4. **Expected Result**: ✅ Only shows necessary permissions (storage, activeTab, youtube.com)

### Test 38: Non-YouTube Sites
1. Visit other websites (google.com, github.com, etc.)
2. **Expected Result**: ✅ Extension doesn't interfere with other sites

## 📊 Results Checklist

After completing all tests, verify:

- [ ] ✅ Extension installs without errors
- [ ] ✅ Filtering works on YouTube homepage
- [ ] ✅ Filtering works on search results
- [ ] ✅ Filtering works on recommendations
- [ ] ✅ Toggle on/off works correctly
- [ ] ✅ Custom keywords can be added
- [ ] ✅ Custom keywords can be removed
- [ ] ✅ Statistics track correctly
- [ ] ✅ Settings persist after browser restart
- [ ] ✅ UI is beautiful and responsive
- [ ] ✅ Animations are smooth
- [ ] ✅ No console errors
- [ ] ✅ Performance is good
- [ ] ✅ No interference with other sites

## 🎯 Known Limitations

1. **YouTube Shorts**: Filtering of Shorts feed may vary
2. **Embedded Videos**: Doesn't filter YouTube videos embedded on other sites
3. **YouTube Music**: Designed for YouTube.com, not YouTube Music
4. **First Load**: May take 1-2 seconds for initial filtering

## 🐛 Common Issues & Solutions

### Issue: Extension doesn't load
**Solution**: 
- Check all files are in the folder
- Try removing and re-adding the extension
- Check for errors in console (F12)

### Issue: No videos are shown
**Solution**: 
- Toggle filter OFF temporarily
- Check if keywords are too restrictive
- Try refreshing the page

### Issue: Some non-productive videos still visible
**Solution**: 
- Add more specific keywords
- Report the video type for keyword improvement

### Issue: Statistics not updating
**Solution**: 
- Close and reopen the popup
- Try "Reset Stats" and browse again

## ✅ Test Complete!

If all tests pass, congratulations! 🎉 Your extension is working perfectly!

---

**Happy Testing!** 🧪🎯

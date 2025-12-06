# 🎯 YouTube Productivity Filter

A beautiful and powerful Chrome extension that helps you stay focused on YouTube by filtering out non-productivity content. Only see videos and playlists related to learning, productivity, and personal development!

![Extension Icon](icons/icon128.png)

## ✨ Features

- **🔍 Smart Filtering**: Automatically hides non-productivity videos based on intelligent keyword matching
- **📊 Real-time Statistics**: Track how many productive videos you're seeing vs. distractions blocked
- **🎨 Beautiful UI**: Modern, premium design with smooth animations and glassmorphism effects
- **⚡ Fast & Efficient**: Lightweight extension that doesn't slow down your browsing
- **🎯 Custom Keywords**: Add your own productivity keywords to customize the filter
- **🔄 Live Updates**: Filters content as you scroll and navigate YouTube
- **💾 Persistent Settings**: Your preferences are saved and synced across devices
- **🎭 Easy Toggle**: Turn the filter on/off with a single click

## 🚀 Installation

### Method 1: Load as Unpacked Extension (For Development/Testing)

1. **Clone or Download** this repository to your computer

2. **Open Chrome Extensions Page**:
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or: Click the three dots menu → More Tools → Extensions

3. **Enable Developer Mode**:
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the Extension**:
   - Click on "Load unpacked" button
   - Navigate to the `youtube-productivity-filter` folder
   - Click "Select Folder"

5. **Done!** 🎉
   - The extension icon should appear in your Chrome toolbar
   - Visit YouTube to see it in action!

### Method 2: Install from Chrome Web Store (Coming Soon)

*This extension will be published to the Chrome Web Store soon!*

## 📖 How to Use

### Basic Usage

1. **Navigate to YouTube**:
   - Open [youtube.com](https://www.youtube.com)
   - The extension will automatically start filtering

2. **Check the Extension**:
   - Click the extension icon in your Chrome toolbar
   - See real-time statistics of filtered content
   - Toggle the filter on/off as needed

### Adding Custom Keywords

1. **Open the Extension Popup**:
   - Click the extension icon

2. **Add Keywords**:
   - Type a keyword in the input field (e.g., "machine learning", "design")
   - Click the + button or press Enter
   - The page will automatically refresh to apply the filter

3. **Remove Keywords**:
   - Click the × button next to any custom keyword
   - The page will refresh with updated filters

### Managing the Filter

- **Toggle On/Off**: Use the switch at the top of the popup
- **Refresh Page**: Click the "Refresh Page" button to reapply filters
- **Reset Statistics**: Click "Reset Stats" to clear your statistics

## 🎯 Default Productivity Keywords

The extension comes pre-loaded with 45+ productivity-related keywords including:

- **Learning**: productivity, study, learning, tutorial, education, course
- **Technology**: programming, coding, development, web dev, software
- **Business**: career, business, startup, entrepreneur, marketing
- **Skills**: time management, focus, skill, knowledge, books, writing
- **Finance**: finance, invest, money management
- **Science**: science, technology, math, physics, engineering
- **And many more!**

## 🛠️ Technical Details

### Files Structure

```
youtube-productivity-filter/
├── manifest.json          # Extension configuration
├── content.js            # Main filtering logic
├── content.css           # Styles for filtered content
├── popup.html            # Extension popup UI
├── popup.css             # Popup styling
├── popup.js              # Popup functionality
├── background.js         # Background service worker
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

### How It Works

1. **Content Script** (`content.js`): Runs on all YouTube pages, scans video titles, descriptions, and channel names for productivity keywords
2. **Smart Detection**: Uses a comprehensive keyword list to identify productive content
3. **DOM Manipulation**: Hides non-productive videos and playlists using CSS
4. **Live Monitoring**: Uses MutationObserver to filter dynamically loaded content
5. **Storage API**: Saves settings and statistics using Chrome's storage API

### Permissions

- `storage`: To save your settings and statistics
- `activeTab`: To interact with YouTube tabs
- `host_permissions`: Only accesses `youtube.com` to filter content

### Browser Support

- ✅ Chrome (Recommended)
- ✅ Edge (Chromium-based)
- ✅ Brave
- ✅ Any Chromium-based browser

## 🎨 Screenshots

### Extension Popup
The beautiful gradient UI shows your filtering statistics and allows easy management:

![Popup UI](icons/icon128.png)

### Features:
- 📊 Real-time statistics
- 🎚️ Easy on/off toggle
- 🏷️ Custom keyword management
- 🔄 Quick actions

## 🔧 Customization

### Adding More Default Keywords

Edit `content.js` and add keywords to the `PRODUCTIVITY_KEYWORDS` array:

```javascript
const PRODUCTIVITY_KEYWORDS = [
  'productivity', 'study', 'learning',
  // Add your keywords here
  'your-custom-keyword'
];
```

### Changing the Color Scheme

Edit `popup.css` and modify the CSS variables in `:root`:

```css
:root {
  --primary: #3b82f6;  /* Change primary color */
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

MIT License - feel free to use this extension for personal or commercial purposes.

## 🐛 Bug Reports & Feature Requests

If you encounter any issues or have suggestions:

1. Check if the issue already exists
2. Create a detailed bug report or feature request
3. Include screenshots if applicable

## ⚠️ Disclaimer

This extension is not affiliated with YouTube or Google. It's a third-party tool designed to enhance your productivity while using YouTube.

## 💡 Tips for Maximum Productivity

1. **Customize Keywords**: Add keywords specific to your learning goals
2. **Check Statistics**: Review your stats regularly to stay motivated
3. **Use Focus Mode**: Keep the filter always on during work hours
4. **Combine with Other Tools**: Use alongside website blockers for maximum focus

## 🌟 Support

If you find this extension helpful, please:

- ⭐ Star this repository
- 📢 Share it with others who want to stay productive
- 💬 Leave feedback and suggestions

---

**Made with ❤️ for productivity enthusiasts**

Stay focused. Stay productive. 🎯

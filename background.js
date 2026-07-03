// Text Transformer - Background Service Worker
// Opens the main application in a new tab when the extension icon is clicked.

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: 'index.html' });
});

// Handle installation - show welcome page
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.tabs.create({ url: 'index.html' });
  }
});

// Background service worker
// Runs persistently in the background, independent of any tab or window.
// Use this for: opening the side panel, context menus, alarms, cross-tab messaging.

function setupContextMenu() {
  chrome.contextMenus.create({
    id: "open-side-panel",
    title: "Open Extension",
    contexts: ["all"],
  });
}

// Open side panel when the extension icon is clicked
chrome.action.onClicked.addListener((tab) => {
  if (tab.windowId) {
    chrome.sidePanel.open({ windowId: tab.windowId });
  }
});

// Open side panel from context menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "open-side-panel" && tab?.id) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Example: relay a message from the content script to the side panel
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "PAGE_DATA") {
    // Forward to the side panel (or handle directly here)
    chrome.runtime.sendMessage(message).catch(() => {
      // Side panel may not be open yet — handle as needed
    });
  }
});

chrome.runtime.onInstalled.addListener(() => {
  setupContextMenu();
});

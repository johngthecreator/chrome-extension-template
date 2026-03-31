// Content script — injected into every https:// page.
// Has access to the page DOM but runs in an isolated context.
// Communicates with the background worker and side panel via chrome.runtime messaging.

// Listen for messages from the side panel or background
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  // Example: side panel requests data about the current page
  if (message.type === "GET_PAGE_DATA") {
    sendResponse({
      url: window.location.href,
      title: document.title,
      selectedText: window.getSelection()?.toString() ?? "",
    });
    return true; // keep the message channel open for async response
  }
});

// Example: send page data to the extension on load
// You can trigger this on any event (scroll, click, selection, etc.)
function sendPageData() {
  chrome.runtime.sendMessage({
    type: "PAGE_DATA",
    url: window.location.href,
    title: document.title,
  });
}

document.addEventListener("DOMContentLoaded", sendPageData);

// Clicking the extension icon opens the side panel.
chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch(function (error) { console.error(error); });

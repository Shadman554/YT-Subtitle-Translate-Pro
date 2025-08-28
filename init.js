// Function to reload subtitles on YouTube video
function reloadSubtitles() {
  setTimeout(() => {
    const ccButton = document.querySelector(".ytp-subtitles-button");
    if (ccButton) {
      ccButton.click(); // Disable subtitles
      ccButton.click(); // Re-enable subtitles
    }
  }, 1000);
}

// Listen for changes in Chrome storage and apply filter rules accordingly
chrome.storage.onChanged.addListener(async function () {
  // Fetch the settings from chrome storage
  const settings = await new Promise((resolve) => {
    chrome.storage.sync.get(
      ["translationActive", "destinationLanguage"],
      (result) => resolve(result)
    );
  });

  // First, remove the existing rule with ID 1
  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1],
  });

  // Check if translation is active and destinationLanguage is defined
  if (settings.translationActive && settings.destinationLanguage) {
    chrome.declarativeNetRequest.updateDynamicRules({
      addRules: [
        {
          id: 1,
          priority: 1,
          action: {
            type: "redirect",
            redirect: {
              transform: {
                queryTransform: {
                  addOrReplaceParams: [
                    { key: "tlang", value: settings.destinationLanguage }, // Ensure the value is properly set
                  ],
                },
              },
            },
          },
          condition: {
            urlFilter: "api/timedtext",
            domains: ["youtube.com"],
            resourceTypes: ["xmlhttprequest"],
          },
        },
      ],
    });
  }

  // Get the current active tab and execute the subtitle reload script
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: reloadSubtitles,
  });
});

// Function to initialize the popup with saved settings
function initializePopup() {
    // Get saved settings from Chrome storage
    chrome.storage.sync.get(['translationActive', 'destinationLanguage'], function (settings) {
        // Update the UI with the saved settings
        document.getElementById('destinationLanguageSelect').value = settings.destinationLanguage;
        document.getElementById('translationActiveToggleButton').checked = settings.translationActive;
    });
}

// Initialize the popup when the extension is opened
initializePopup();

// Reinitialize the popup when settings are changed
chrome.storage.onChanged.addListener(initializePopup);

// Update 'translationActive' setting when the checkbox is toggled
document.getElementById('translationActiveToggleButton').addEventListener('change', (event) => {
    chrome.storage.sync.set({ translationActive: event.target.checked });
});

// Update 'destinationLanguage' setting when the selected language changes
document.getElementById('destinationLanguageSelect').onchange = function() {
    var language = this.selectedIndex ? this.options[this.selectedIndex].value : 'nl';
    chrome.storage.sync.set({ 'destinationLanguage': language });
};

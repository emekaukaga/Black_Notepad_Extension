function openNotepad() {
  chrome.tabs.create({url: chrome.runtime.getURL("notepad.html")});
}
chrome.action.onClicked.addListener(openNotepad);
chrome.commands.onCommand.addListener(command => {
  if (command === "open-notepad") openNotepad();
});

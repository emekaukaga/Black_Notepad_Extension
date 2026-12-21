document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const note = $('notepad');
  const shortcut = $('shortcut-btn');
  note.innerHTML = localStorage.getItem('notepadContent') || '';
  function save() {
    try { localStorage.setItem('notepadContent', note.innerHTML); }
    catch (error) { alert('Unable to save your note. Download a copy to avoid losing changes.'); }
  }
  note.addEventListener('input', save);
  $('clear-btn').addEventListener('click', () => {
    if (confirm('Clear all notepad content?')) { note.innerHTML = ''; save(); }
  });
  $('download-btn').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([note.innerText], {type: 'text/plain;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'notepad.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  for (const [id, key, prop, fallback, event] of [
    ['bg-color-picker','notepadBgColor','backgroundColor','#000000','input'],
    ['text-color-picker','notepadTextColor','color','#ffffff','input'],
    ['font-size-selector','notepadFontSize','fontSize','14px','change']
  ]) {
    const control = $(id); const value = localStorage.getItem(key) || fallback;
    if (control.tagName === 'SELECT' && !Array.from(control.options).some(o => o.value === value)) control.add(new Option(value, value));
    control.value = value; note.style[prop] = value;
    control.addEventListener(event, () => { note.style[prop] = control.value; localStorage.setItem(key, control.value); });
  }
  async function updateShortcut() {
    try {
      const commands = await chrome.commands.getAll();
      const command = commands.find(c => c.name === 'open-notepad') || commands.find(c => c.name === '_execute_action');
      shortcut.textContent = command?.shortcut || 'Not Assigned';
      shortcut.title = 'Change keyboard shortcut in Chrome settings';
    } catch (error) { shortcut.textContent = 'Unavailable'; console.error(error); }
  }
  shortcut.addEventListener('click', async () => {
    try { await chrome.tabs.create({url:'chrome://extensions/shortcuts'}); }
    catch (error) { alert('Open chrome://extensions/shortcuts to change your keyboard shortcut.'); }
  });
  window.addEventListener('focus', updateShortcut);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateShortcut(); });
  updateShortcut();
});

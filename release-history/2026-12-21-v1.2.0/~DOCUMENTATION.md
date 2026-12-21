# Architecture

Manifest V3 service worker opens the editor tab from the toolbar action or custom open-notepad command. notepad.html loads style.css and script.js. LocalStorage holds notepadContent, notepadBgColor, notepadTextColor and notepadFontSize. Shortcut assignment is managed by Chrome; the editor reads commands.getAll on focus and visibility changes. No network services or additional permissions are required.

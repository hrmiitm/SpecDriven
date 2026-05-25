# Core Application Spec

## Overview
NoteFlow is a single-page, local-first note-taking application. The core module (`app.js`) orchestrates all sub-modules and manages the application lifecycle.

## Initialization Sequence
1. Open IndexedDB via `NoteDB.init()`
2. Initialize `Editor`, `Canvas`, `Search` modules
3. Load all notebooks via `NotebookManager.loadAll()`
4. If no notebooks exist → show empty state
5. Register global event listeners (sidebar toggle, new notebook, mode switch)
6. Start auto-save interval (3000ms)

## Application Modes
| Mode | Description | Active Toolbar | Visible Element |
|------|-------------|----------------|-----------------|
| Text | Rich text editing | Format toolbar | `#text-editor` |
| Draw | Freehand drawing | Draw toolbar | `#draw-canvas` |

## Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| Ctrl+K | Open search/command palette |
| Ctrl+S | Force save |
| Ctrl+B | Bold text |
| Ctrl+I | Italic text |
| Ctrl+U | Underline text |

## Global Events
- `click` anywhere → hide context menu
- `resize` window → resize canvas if in draw mode
- `keydown` → handle keyboard shortcuts

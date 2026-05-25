# NoteFlow — Project Context

## Project Name
NoteFlow

## Description
A local-first, OneNote-style note-taking application supporting notebooks, rich text editing, freehand drawing, and persistent local storage.

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage**: IndexedDB (via a custom abstraction layer)
- **Drawing**: HTML5 Canvas API
- **Styling**: Custom CSS with CSS custom properties (dark theme)
- **Fonts**: Google Fonts (Inter)

## Architecture
Single-page application with modular JavaScript files:
- `js/db.js` — IndexedDB storage abstraction
- `js/notebook.js` — Notebook/page CRUD and sidebar tree
- `js/editor.js` — Rich text editor (contentEditable + execCommand)
- `js/canvas.js` — Drawing canvas with pen/eraser tools
- `js/search.js` — Command palette / search
- `js/app.js` — Application controller and initialization

## Coding Conventions
- Use IIFE module pattern for encapsulation (no build tools)
- CamelCase for functions and variables
- PascalCase for module names (e.g., `NoteDB`, `NotebookManager`)
- All async operations use Promises
- DOM manipulation via vanilla JS (no frameworks)
- CSS custom properties for theming
- Mobile-responsive with media queries

## Design Principles
1. **Local-first** — All data stays on the user's device
2. **Zero dependencies** — No npm packages, no build step
3. **Progressive enhancement** — Core features work in any modern browser
4. **Accessible** — Keyboard shortcuts, semantic HTML
5. **Performant** — Auto-save is debounced, canvas operations are optimized

# AI Agent Instructions — NoteFlow

## Context

You are working on NoteFlow, a local-first note-taking application. Before writing any code, always check the specifications in `openspec/specs/` and any active changes in `openspec/changes/`.

## Workflow

<workflow>
1. **Read the spec** — Before implementing a feature, read the relevant spec file in `openspec/specs/<domain>/spec.md`
2. **Check active changes** — Look in `openspec/changes/` for any pending proposals that affect the area you're working on
3. **Follow conventions** — Refer to `openspec/project.md` for coding conventions and architecture guidelines
4. **Implement incrementally** — Follow the `tasks.md` checklist in each change folder
5. **Update specs** — After implementation, ensure the spec files reflect the current system state
</workflow>

## Architecture Rules

<rules>
- All modules use the IIFE pattern and expose a single global object
- Database operations go through `NoteDB` (js/db.js)
- UI state management is handled by each module independently
- No external dependencies — everything is vanilla HTML/CSS/JS
- All data persistence uses IndexedDB
- Auto-save runs every 3 seconds via `setInterval`
</rules>

## File Structure

<structure>
├── index.html              # Main entry point
├── css/styles.css          # All styles
├── js/
│   ├── db.js               # Storage layer
│   ├── notebook.js         # Notebook management
│   ├── editor.js           # Rich text editor
│   ├── canvas.js           # Drawing canvas
│   ├── search.js           # Search/command palette
│   └── app.js              # Main controller
└── openspec/               # Specifications
</structure>

## Key Behaviors

- When creating a new notebook, always create a default "Untitled Page"
- Page content is stored as HTML strings
- Canvas drawings are stored as base64 PNG data URLs
- The sidebar tree re-renders fully on any data change
- Context menus support: rename, delete, add-page

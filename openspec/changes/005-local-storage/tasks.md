# Tasks — 005: Local Storage

## Status: COMPLETE ✅

- [x] Implement `NoteDB` IIFE module
- [x] Implement `init()` — open DB, handle schema upgrades
- [x] Create `notebooks` store with `name` and `createdAt` indexes
- [x] Create `pages` store with `notebookId` and `updatedAt` indexes
- [x] Implement `generateId()` utility
- [x] Implement generic CRUD helpers: `getAll`, `getById`, `put`, `remove`
- [x] Implement `getByIndex` for notebookId lookups
- [x] Expose public API: `getAllNotebooks`, `getNotebook`, `saveNotebook`, `deleteNotebook`
- [x] Expose public API: `getAllPages`, `getPage`, `savePage`, `deletePage`, `getPagesByNotebook`
- [x] Wire auto-save in `app.js` via `setInterval(Editor.save, 3000)`

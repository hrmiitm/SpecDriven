# Change 005: Local Storage (IndexedDB)

## Status: ARCHIVED ✅

## Proposal

### Goal
Implement a complete IndexedDB storage layer for persisting notebooks, pages, and drawings locally.

### Requirements
- IndexedDB database with `notebooks` and `pages` object stores
- Full CRUD operations for both stores
- Index-based queries (pages by notebookId)
- Unique ID generation
- Auto-save integration (3-second interval)

### Technical Approach
- Single `NoteDB` IIFE module wrapping all IndexedDB operations
- Promise-based API for all operations
- ID generation: `Date.now().toString(36) + Math.random().toString(36).substr(2, 9)`
- Versioned schema with `onupgradeneeded` for future migrations

### Success Criteria
- Data persists across browser sessions
- No data loss on page refresh
- Auto-save triggers every 3 seconds when dirty
- All CRUD operations resolve correctly

# Change 006: Search & Command Palette

## Status: ARCHIVED ✅

## Proposal

### Goal
Add a VS Code / Spotlight style search palette for quickly finding and navigating to pages.

### Requirements
- Modal overlay triggered by Ctrl+K or search button
- Full-text search across page titles and content
- Debounced search (200ms) for performance
- Click result to navigate to page
- Escape or backdrop click to close

### Technical Approach
- Simple string `.includes()` matching (no fuzzy search in v1)
- Debounce utility to prevent excessive IndexedDB queries
- Modal with backdrop blur effect

### Success Criteria
- Ctrl+K opens/closes the palette
- Search finds pages by title and content
- Clicking a result loads the page
- Responsive and fast (<100ms perceived latency)

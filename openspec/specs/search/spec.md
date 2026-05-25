# Search & Command Palette Spec

## Overview
A Spotlight/VS Code style command palette for quick page search. Managed by `Search` module.

## Trigger
| Method | Description |
|--------|-------------|
| Ctrl+K / Cmd+K | Keyboard shortcut (toggle) |
| 🔍 button | Sidebar search button |
| Escape | Close palette |
| Backdrop click | Close palette |

## Search Behavior
- Searches across all pages (title + content)
- Case-insensitive matching
- Debounced at 200ms to prevent excessive DB queries
- Results show page title and parent notebook name
- Click result → select page and close palette

## UI
- Modal overlay with backdrop blur
- Text input at top
- Scrollable results list below
- Empty state: "Type to search..." / "No results found"

## Data Flow
1. User types query
2. Debounced handler fires after 200ms
3. Fetch all pages via `NoteDB.getAllPages()`
4. Fetch all notebooks for name mapping
5. Filter pages by title/content match
6. Render matching results
7. On click → `NotebookManager.selectPage()` → close modal

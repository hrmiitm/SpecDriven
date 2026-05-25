# Rich Text Editor Spec

## Overview
The editor provides WYSIWYG text editing using `contentEditable` and `document.execCommand`. Managed by the `Editor` module.

## Formatting Commands
| Command | Trigger | Description |
|---------|---------|-------------|
| bold | Ctrl+B / Button | Toggle bold |
| italic | Ctrl+I / Button | Toggle italic |
| underline | Ctrl+U / Button | Toggle underline |
| strikeThrough | Button | Toggle strikethrough |
| formatBlock:h1 | Select | Heading 1 |
| formatBlock:h2 | Select | Heading 2 |
| formatBlock:h3 | Select | Heading 3 |
| formatBlock:p | Select | Paragraph |
| insertUnorderedList | Button | Bullet list |
| insertOrderedList | Button | Numbered list |
| formatBlock:pre | Button | Code block |
| foreColor | Color picker | Text color |

## Content Storage
- Content stored as innerHTML string
- Loaded via `loadContent(html)` — sets `innerHTML`
- Retrieved via `getContent()` — returns `innerHTML`

## Auto-Save
- Any input in editor sets `isDirty = true`
- Status indicator shows "Saving..." (amber) during dirty state
- Save writes to IndexedDB: `page.content` and `page.drawing`
- After save: status shows "Saved ✓" (green)

## Page Title
- Inline editable via `contenteditable` span
- On blur → save to IndexedDB and re-render sidebar
- Enter key → blur (submit rename)

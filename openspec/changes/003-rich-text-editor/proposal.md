# Change 003: Rich Text Editor

## Status: ARCHIVED ✅

## Proposal

### Goal
Implement a rich text editor with formatting toolbar using contentEditable.

### Requirements
- Text formatting: bold, italic, underline, strikethrough
- Block formatting: headings (H1-H3), paragraph
- Lists: bullet and numbered
- Code block formatting
- Text color picker
- Inline page title editing

### Technical Approach
- Use `contentEditable="true"` on a div element
- Use `document.execCommand()` for formatting commands
- Store content as innerHTML string in IndexedDB

### Success Criteria
- All formatting buttons work correctly
- Heading selector changes block format
- Content persists across page reloads
- Page title is editable inline

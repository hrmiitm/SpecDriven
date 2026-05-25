# Change 002: Notebook Management

## Status: ARCHIVED ✅

## Proposal

### Goal
Implement full notebook and page CRUD operations with a collapsible sidebar tree.

### Requirements
- Create, rename, delete notebooks
- Create, rename, delete pages within notebooks
- Sidebar tree with expand/collapse
- Context menu (right-click) for actions
- Creating a notebook auto-creates a default page

### Dependencies
- 001-initial-scaffold (HTML structure)
- IndexedDB storage layer (005-local-storage)

### Success Criteria
- User can create notebooks and pages
- Sidebar accurately reflects the data model
- Context menu provides rename/delete/add-page actions
- Selecting a page loads its content in the editor

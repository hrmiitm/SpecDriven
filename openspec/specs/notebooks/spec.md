# Notebooks Spec

## Overview
The notebook system provides hierarchical organization: Notebooks → Pages. Managed by `NotebookManager` module.

## Data Model

### Notebook
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique ID (base36 timestamp + random) |
| name | string | Display name |
| createdAt | number | Unix timestamp (ms) |
| updatedAt | number | Unix timestamp (ms) |

### Page
| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique ID |
| notebookId | string | Parent notebook ID |
| title | string | Page title |
| content | string | HTML content from editor |
| drawing | string/null | Base64 PNG data URL |
| order | number | Sort order within notebook |
| createdAt | number | Unix timestamp (ms) |
| updatedAt | number | Unix timestamp (ms) |

## Operations

### Create Notebook
- Prompt user for name (default: "Untitled Notebook")
- Create notebook record in IndexedDB
- **ADDED**: Automatically create a default "Untitled Page" in the new notebook
- Expand notebook in sidebar and select the default page

### Add Page
- Create page with `order` = current page count in notebook
- Select the new page immediately

### Delete Notebook
- Delete all child pages first
- Delete notebook record
- If deleted notebook was active → show empty state

### Delete Page
- Delete page record
- If deleted page was active → show empty state

### Rename
- Prompt user for new name
- Update record in IndexedDB
- Re-render sidebar tree

## Sidebar Tree
- Notebooks shown with 📓 icon, bold font, chevron indicator
- Pages shown with 📄 icon, indented under parent
- Click notebook → toggle expand/collapse
- Click page → select and load content
- Right-click → context menu (Rename, Delete, Add Page)
- Active item highlighted with accent color

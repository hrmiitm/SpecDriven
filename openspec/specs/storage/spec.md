# Storage Spec

## Overview
All persistence uses IndexedDB via the `NoteDB` module (IIFE pattern). No server, no external services.

## Database
| Property | Value |
|----------|-------|
| Name | NoteFlowDB |
| Version | 1 |

## Object Stores

### `notebooks`
| Property | Description |
|----------|-------------|
| keyPath | `id` |
| Indexes | `name` (non-unique), `createdAt` (non-unique) |

### `pages`
| Property | Description |
|----------|-------------|
| keyPath | `id` |
| Indexes | `notebookId` (non-unique), `updatedAt` (non-unique) |

## API Surface
| Method | Description |
|--------|-------------|
| `init()` | Opens DB, creates stores if needed. Returns Promise. |
| `generateId()` | Returns unique ID: `Date.now().toString(36) + random` |
| `getAllNotebooks()` | Returns all notebook records |
| `getNotebook(id)` | Returns single notebook by ID |
| `saveNotebook(nb)` | Upserts notebook record |
| `deleteNotebook(id)` | Removes notebook record |
| `getAllPages()` | Returns all page records |
| `getPage(id)` | Returns single page by ID |
| `savePage(page)` | Upserts page record |
| `deletePage(id)` | Removes page record |
| `getPagesByNotebook(id)` | Returns all pages for a notebook (via index) |

## Upgrade Path
- Version 1: Creates `notebooks` and `pages` stores with indexes
- Future versions can add stores/indexes in `onupgradeneeded`

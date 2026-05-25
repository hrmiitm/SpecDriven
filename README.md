# NoteFlow — Spec-Driven Development

## Project Overview

NoteFlow is a local-first, OneNote-style note-taking application built using **Spec-Driven Development (SDD)** with [OpenSpec](https://github.com/openspec-dev/openspec).

## Methodology

This project was developed using the OpenSpec SDD workflow:

1. **Specification First** — All features were formally specified in `openspec/specs/` before any code was written
2. **Change Proposals** — Each feature was tracked via structured change proposals in `openspec/changes/`
3. **AI-Assisted Implementation** — Specifications were handed off to AI agents via `AGENTS.md` for implementation
4. **Iterative Refinement** — Specs were updated as the implementation matured

## OpenSpec Structure

```
openspec/
├── project.md          # Global project context & conventions
├── AGENTS.md           # AI agent instructions & handoff
├── specs/              # Source of truth (current system)
│   ├── core/spec.md
│   ├── notebooks/spec.md
│   ├── editor/spec.md
│   ├── canvas/spec.md
│   ├── storage/spec.md
│   └── search/spec.md
└── changes/            # Archived change proposals
    ├── 001-initial-scaffold/
    ├── 002-notebook-management/
    ├── 003-rich-text-editor/
    ├── 004-drawing-canvas/
    ├── 005-local-storage/
    └── 006-search-palette/
```

## Features

- 📓 **Notebooks** — Create, rename, and delete notebooks with hierarchical pages
- ✍️ **Rich Text Editor** — Bold, italic, underline, headings, lists, code blocks
- 🎨 **Drawing Canvas** — Freehand drawing with pen, eraser, color and brush controls
- 💾 **Local Persistence** — All data stored in IndexedDB, auto-saved every 3s
- 🔍 **Command Palette** — Quick search across all pages (Ctrl+K)
- 🌙 **Dark Theme** — Premium dark UI with glassmorphism effects

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript (ES6+)
- IndexedDB for persistence
- Canvas API for drawing

## Getting Started

```bash
# No build step required — open index.html in any modern browser
open index.html
```

## License

MIT
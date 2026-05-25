# NoteFlow - AI Vibe Coded Note Taking App 📝

A OneNote-like note-taking application built entirely through **vibe coding** with AI assistance.

## 🎯 What is Vibe Coding?

This application was created by providing natural language prompts to an AI coding assistant. 
No manual coding was involved — the entire application was generated from conversational prompts.

See [PROMPTS.md](./PROMPTS.md) for the full prompt history.

## ✨ Features

- 📓 **Notebooks** — Create, rename, and delete notebooks
- 📄 **Pages** — Multiple pages per notebook with tree navigation
- ✍️ **Rich Text Editor** — Bold, italic, underline, headings, lists, code blocks
- 🎨 **Drawing Canvas** — Freehand drawing with pen, eraser, color picker, and brush sizes
- 💾 **Local Storage** — All data saved locally via IndexedDB (no server needed)
- ⚡ **Auto-Save** — Changes saved automatically every 3 seconds
- 🔍 **Search** — Quick search across all pages (Ctrl+K)
- 🌙 **Dark Theme** — Modern dark UI with glassmorphism effects

## 🚀 Getting Started

1. Open `index.html` in any modern browser
2. Click "New Notebook" to create your first notebook
3. Add pages and start taking notes!

No build tools, no dependencies, no server required.

## 🛠 Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, glassmorphism, animations
- **Vanilla JavaScript** — ES6+ modules
- **IndexedDB** — Client-side persistent storage
- **Canvas API** — Drawing and sketching

## 📁 Project Structure

```
├── index.html          # Main entry point
├── css/
│   └── styles.css      # All styles with dark theme
├── js/
│   ├── app.js          # Main application controller
│   ├── db.js           # IndexedDB storage layer
│   ├── notebook.js     # Notebook & page management
│   ├── editor.js       # Rich text editor
│   ├── canvas.js       # Drawing canvas
│   └── search.js       # Search & command palette
├── PROMPTS.md          # Vibe coding prompt history
└── README.md           # This file
```

## 📜 License

MIT
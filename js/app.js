/**
 * app.js - Main Application Controller
 * Initializes all modules, handles mode switching, auto-save, and global events.
 * Vibe coded with AI assistance.
 */

(async () => {
    // Initialize IndexedDB
    await NoteDB.init();

    // Initialize modules
    Editor.init();
    Canvas.init();
    Search.init();

    // Load notebooks
    await NotebookManager.loadAll();

    // Show empty state if no notebooks
    const notebooks = NotebookManager.getNotebooks();
    if (notebooks.length === 0) {
        document.getElementById('empty-state').classList.remove('hidden');
        document.getElementById('editor-area').style.display = 'none';
        document.getElementById('toolbar').style.display = 'none';
    } else {
        document.getElementById('empty-state').classList.add('hidden');
    }

    // New notebook buttons
    document.getElementById('new-notebook-btn').addEventListener('click', () => {
        const name = prompt('Notebook name:', 'My Notebook');
        if (name) NotebookManager.createNotebook(name);
    });

    document.getElementById('empty-new-notebook').addEventListener('click', () => {
        const name = prompt('Notebook name:', 'My Notebook');
        if (name) NotebookManager.createNotebook(name);
    });

    // Sidebar toggle
    document.getElementById('toggle-sidebar').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });

    // Mode switching (text / draw)
    const modeText = document.getElementById('mode-text');
    const modeDraw = document.getElementById('mode-draw');
    const formatToolbar = document.getElementById('format-toolbar');
    const drawToolbar = document.getElementById('draw-toolbar');
    const textEditor = document.getElementById('text-editor');

    modeText.addEventListener('click', () => {
        modeText.classList.add('active');
        modeDraw.classList.remove('active');
        formatToolbar.style.display = 'flex';
        drawToolbar.classList.add('hidden');
        textEditor.classList.remove('hidden');
        Canvas.hide();
    });

    modeDraw.addEventListener('click', () => {
        modeDraw.classList.add('active');
        modeText.classList.remove('active');
        formatToolbar.style.display = 'none';
        drawToolbar.classList.remove('hidden');
        textEditor.classList.add('hidden');
        Canvas.show();
    });

    // Context menu
    document.querySelectorAll('.ctx-item').forEach(btn => {
        btn.addEventListener('click', () => {
            NotebookManager.handleContextAction(btn.dataset.action);
        });
    });

    document.addEventListener('click', () => NotebookManager.hideContextMenu());

    // Auto-save every 3 seconds
    setInterval(() => Editor.save(), 3000);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            Editor.save();
        }
    });

    // Resize handler for canvas
    window.addEventListener('resize', () => {
        if (!document.getElementById('draw-canvas').classList.contains('hidden')) {
            Canvas.resizeCanvas();
        }
    });

    console.log('NoteFlow initialized ✨');
})();

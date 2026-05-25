/**
 * app.js — Main Application Controller
 * Spec: openspec/specs/core/spec.md
 * Initializes all modules per core/spec.md#initialization-sequence
 */
(async () => {
    // Step 1: Open IndexedDB
    await NoteDB.init();

    // Step 2: Initialize modules
    Editor.init();
    Canvas.init();
    Search.init();

    // Step 3: Load notebooks
    await NotebookManager.loadAll();

    // Step 4: Show empty state if no notebooks
    const notebooks = NotebookManager.getNotebooks();
    if (notebooks.length === 0) {
        document.getElementById('empty-state').classList.remove('hidden');
        document.getElementById('editor-area').style.display = 'none';
        document.getElementById('toolbar').style.display = 'none';
    } else {
        document.getElementById('empty-state').classList.add('hidden');
    }

    // Step 5: Register global event listeners
    document.getElementById('new-notebook-btn').addEventListener('click', () => {
        const name = prompt('Notebook name:', 'My Notebook');
        if (name) NotebookManager.createNotebook(name);
    });
    document.getElementById('empty-new-notebook').addEventListener('click', () => {
        const name = prompt('Notebook name:', 'My Notebook');
        if (name) NotebookManager.createNotebook(name);
    });
    document.getElementById('toggle-sidebar').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });

    // Mode switching — ref core/spec.md#application-modes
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
        btn.addEventListener('click', () => NotebookManager.handleContextAction(btn.dataset.action));
    });
    document.addEventListener('click', () => NotebookManager.hideContextMenu());

    // Step 6: Auto-save — ref core/spec.md (3000ms interval)
    setInterval(() => Editor.save(), 3000);

    // Keyboard shortcuts — ref core/spec.md#keyboard-shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); Editor.save(); }
    });

    // Resize handler — ref canvas/spec.md#resize-handling
    window.addEventListener('resize', () => {
        if (!document.getElementById('draw-canvas').classList.contains('hidden')) Canvas.resizeCanvas();
    });

    console.log('NoteFlow initialized (SDD/OpenSpec) ✨');
})();

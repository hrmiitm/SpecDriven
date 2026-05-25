/**
 * editor.js - Rich Text Editor
 * Handles text formatting, heading selection, and content management.
 * Vibe coded with AI assistance.
 */

const Editor = (() => {
    let editorEl = null;
    let isDirty = false;

    function init() {
        editorEl = document.getElementById('text-editor');

        // Format buttons
        document.querySelectorAll('[data-command]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const cmd = btn.dataset.command;
                if (cmd.startsWith('formatBlock:')) {
                    document.execCommand('formatBlock', false, cmd.split(':')[1]);
                } else {
                    document.execCommand(cmd, false, null);
                }
                markDirty();
            });
        });

        // Heading select
        document.getElementById('heading-select').addEventListener('change', (e) => {
            const tag = e.target.value;
            document.execCommand('formatBlock', false, tag);
            markDirty();
        });

        // Text color
        document.getElementById('text-color').addEventListener('input', (e) => {
            document.execCommand('foreColor', false, e.target.value);
            markDirty();
        });

        // Track changes
        editorEl.addEventListener('input', () => markDirty());

        // Page title rename on blur
        const titleEl = document.getElementById('current-page-title');
        titleEl.addEventListener('blur', async () => {
            const pageId = NotebookManager.getCurrentPageId();
            if (!pageId) return;
            const page = await NoteDB.getPage(pageId);
            if (page) {
                page.title = titleEl.textContent.trim() || 'Untitled Page';
                page.updatedAt = Date.now();
                await NoteDB.savePage(page);
                NotebookManager.loadAll();
            }
        });
        titleEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                titleEl.blur();
            }
        });
    }

    function loadContent(html) {
        editorEl.innerHTML = html || '<p></p>';
        isDirty = false;
    }

    function getContent() {
        return editorEl.innerHTML;
    }

    function markDirty() {
        isDirty = true;
        document.getElementById('save-status').textContent = 'Saving...';
        document.getElementById('save-status').style.color = '#ffbe76';
    }

    async function save() {
        if (!isDirty) return;
        const pageId = NotebookManager.getCurrentPageId();
        if (!pageId) return;

        const page = await NoteDB.getPage(pageId);
        if (page) {
            page.content = getContent();
            page.drawing = Canvas.getDrawingData();
            page.updatedAt = Date.now();
            await NoteDB.savePage(page);
        }

        isDirty = false;
        document.getElementById('save-status').textContent = 'Saved ✓';
        document.getElementById('save-status').style.color = '#2ed573';
    }

    function focus() {
        if (editorEl) editorEl.focus();
    }

    return { init, loadContent, getContent, save, markDirty, focus };
})();

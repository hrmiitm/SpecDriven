/**
 * notebook.js — Notebook & Page Management
 * 
 * Spec Reference: openspec/specs/notebooks/spec.md
 * Change History: openspec/changes/002-notebook-management/
 * 
 * Implements the NotebookManager module handling CRUD operations
 * and sidebar tree rendering as specified in the notebooks spec.
 */

const NotebookManager = (() => {
    let notebooks = [];
    let currentNotebookId = null;
    let currentPageId = null;
    let expandedNotebooks = new Set();

    async function loadAll() {
        notebooks = await NoteDB.getAllNotebooks();
        notebooks.sort((a, b) => a.createdAt - b.createdAt);
        for (const nb of notebooks) {
            nb.pages = await NoteDB.getPagesByNotebook(nb.id);
            nb.pages.sort((a, b) => a.order - b.order);
        }
        renderTree();
    }

    // Sidebar Tree — ref notebooks/spec.md#sidebar-tree
    function renderTree() {
        const tree = document.getElementById('notebook-tree');
        tree.innerHTML = '';

        notebooks.forEach(nb => {
            const isExpanded = expandedNotebooks.has(nb.id);

            const nbEl = document.createElement('div');
            nbEl.className = `nb-item notebook ${isExpanded ? 'expanded' : ''} ${nb.id === currentNotebookId ? 'active' : ''}`;
            nbEl.dataset.id = nb.id;
            nbEl.dataset.type = 'notebook';
            nbEl.innerHTML = `
                <span class="nb-icon">📓</span>
                <span class="nb-name">${escapeHtml(nb.name)}</span>
                <span class="nb-chevron">▶</span>
            `;
            nbEl.addEventListener('click', () => toggleNotebook(nb.id));
            nbEl.addEventListener('contextmenu', (e) => showContextMenu(e, nb.id, 'notebook'));
            tree.appendChild(nbEl);

            if (isExpanded && nb.pages) {
                nb.pages.forEach(page => {
                    const pgEl = document.createElement('div');
                    pgEl.className = `nb-item page ${page.id === currentPageId ? 'active' : ''}`;
                    pgEl.dataset.id = page.id;
                    pgEl.dataset.type = 'page';
                    pgEl.innerHTML = `
                        <span class="nb-icon">📄</span>
                        <span class="nb-name">${escapeHtml(page.title)}</span>
                    `;
                    pgEl.addEventListener('click', (e) => {
                        e.stopPropagation();
                        selectPage(nb.id, page.id);
                    });
                    pgEl.addEventListener('contextmenu', (e) => showContextMenu(e, page.id, 'page'));
                    tree.appendChild(pgEl);
                });
            }
        });
    }

    function toggleNotebook(id) {
        if (expandedNotebooks.has(id)) expandedNotebooks.delete(id);
        else expandedNotebooks.add(id);
        currentNotebookId = id;
        renderTree();
    }

    async function selectPage(notebookId, pageId) {
        currentNotebookId = notebookId;
        currentPageId = pageId;

        const page = await NoteDB.getPage(pageId);
        if (page) {
            Editor.loadContent(page.content || '');
            Canvas.loadDrawing(page.drawing || null);
            document.getElementById('current-page-title').textContent = page.title;
        }

        document.getElementById('empty-state').classList.add('hidden');
        document.getElementById('editor-area').style.display = 'block';
        document.getElementById('toolbar').style.display = 'flex';
        renderTree();
    }

    // Create Notebook — ref notebooks/spec.md#create-notebook
    // Note: auto-creates default page per spec ADDED requirement
    async function createNotebook(name) {
        const nb = {
            id: NoteDB.generateId(),
            name: name || 'Untitled Notebook',
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        await NoteDB.saveNotebook(nb);

        const page = {
            id: NoteDB.generateId(),
            notebookId: nb.id,
            title: 'Untitled Page',
            content: '<p></p>',
            drawing: null,
            order: 0,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        await NoteDB.savePage(page);

        await loadAll();
        expandedNotebooks.add(nb.id);
        selectPage(nb.id, page.id);
    }

    // Add Page — ref notebooks/spec.md#add-page
    async function addPage(notebookId) {
        const nb = notebooks.find(n => n.id === notebookId);
        const order = nb ? (nb.pages ? nb.pages.length : 0) : 0;

        const page = {
            id: NoteDB.generateId(),
            notebookId,
            title: 'Untitled Page',
            content: '<p></p>',
            drawing: null,
            order,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        await NoteDB.savePage(page);
        expandedNotebooks.add(notebookId);
        await loadAll();
        selectPage(notebookId, page.id);
    }

    // Delete — ref notebooks/spec.md#delete-notebook, #delete-page
    async function deleteItem(id, type) {
        if (type === 'notebook') {
            const pages = await NoteDB.getPagesByNotebook(id);
            for (const p of pages) await NoteDB.deletePage(p.id);
            await NoteDB.deleteNotebook(id);
            if (currentNotebookId === id) {
                currentNotebookId = null;
                currentPageId = null;
                document.getElementById('empty-state').classList.remove('hidden');
                document.getElementById('editor-area').style.display = 'none';
                document.getElementById('toolbar').style.display = 'none';
            }
        } else {
            await NoteDB.deletePage(id);
            if (currentPageId === id) {
                currentPageId = null;
                document.getElementById('empty-state').classList.remove('hidden');
                document.getElementById('editor-area').style.display = 'none';
            }
        }
        await loadAll();
    }

    // Rename — ref notebooks/spec.md#rename
    async function renameItem(id, type) {
        const newName = prompt('Enter new name:');
        if (!newName) return;
        if (type === 'notebook') {
            const nb = await NoteDB.getNotebook(id);
            nb.name = newName;
            nb.updatedAt = Date.now();
            await NoteDB.saveNotebook(nb);
        } else {
            const page = await NoteDB.getPage(id);
            page.title = newName;
            page.updatedAt = Date.now();
            await NoteDB.savePage(page);
            if (currentPageId === id) {
                document.getElementById('current-page-title').textContent = newName;
            }
        }
        await loadAll();
    }

    // Context menu
    let contextTarget = null;
    let contextType = null;

    function showContextMenu(e, id, type) {
        e.preventDefault();
        contextTarget = id;
        contextType = type;
        const menu = document.getElementById('context-menu');
        menu.classList.remove('hidden');
        menu.style.left = e.clientX + 'px';
        menu.style.top = e.clientY + 'px';
        menu.querySelector('[data-action="add-page"]').style.display = type === 'notebook' ? 'block' : 'none';
    }

    function hideContextMenu() {
        document.getElementById('context-menu').classList.add('hidden');
    }

    function handleContextAction(action) {
        if (action === 'rename') renameItem(contextTarget, contextType);
        else if (action === 'delete') deleteItem(contextTarget, contextType);
        else if (action === 'add-page' && contextType === 'notebook') addPage(contextTarget);
        hideContextMenu();
    }

    function getCurrentPageId() { return currentPageId; }
    function getCurrentNotebookId() { return currentNotebookId; }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    return {
        loadAll, createNotebook, addPage, deleteItem, renameItem,
        showContextMenu, hideContextMenu, handleContextAction, selectPage,
        getCurrentPageId, getCurrentNotebookId, getNotebooks: () => notebooks,
    };
})();

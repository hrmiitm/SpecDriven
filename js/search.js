/**
 * search.js — Search & Command Palette
 * Spec: openspec/specs/search/spec.md
 * Change: openspec/changes/006-search-palette/
 */
const Search = (() => {
    let isOpen = false;

    function init() {
        const modal = document.getElementById('search-modal');
        const input = document.getElementById('search-input');
        modal.querySelector('.modal-backdrop').addEventListener('click', close);
        document.getElementById('search-btn').addEventListener('click', open);
        input.addEventListener('input', debounce(performSearch, 200));
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); isOpen ? close() : open(); }
            if (e.key === 'Escape' && isOpen) close();
        });
    }

    function open() {
        document.getElementById('search-modal').classList.remove('hidden');
        const input = document.getElementById('search-input');
        input.value = '';
        document.getElementById('search-results').innerHTML = '';
        input.focus();
        isOpen = true;
    }

    function close() {
        document.getElementById('search-modal').classList.add('hidden');
        isOpen = false;
    }

    async function performSearch() {
        const query = document.getElementById('search-input').value.toLowerCase().trim();
        const resultsEl = document.getElementById('search-results');
        if (!query) {
            resultsEl.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted)">Type to search...</div>';
            return;
        }
        const allPages = await NoteDB.getAllPages();
        const notebooks = await NoteDB.getAllNotebooks();
        const nbMap = {};
        notebooks.forEach(nb => nbMap[nb.id] = nb.name);
        const matches = allPages.filter(p =>
            p.title.toLowerCase().includes(query) || (p.content || '').toLowerCase().includes(query)
        );
        if (!matches.length) {
            resultsEl.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted)">No results found</div>';
            return;
        }
        resultsEl.innerHTML = matches.map(p => `
            <div class="search-result-item" data-notebook-id="${p.notebookId}" data-page-id="${p.id}">
                <div class="sr-title">${esc(p.title)}</div>
                <div class="sr-notebook">${esc(nbMap[p.notebookId] || 'Unknown')}</div>
            </div>`).join('');
        resultsEl.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                NotebookManager.selectPage(item.dataset.notebookId, item.dataset.pageId);
                close();
            });
        });
    }

    function debounce(fn, ms) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
    function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

    return { init, open, close };
})();

/**
 * search.js - Search & Command Palette
 * Quick search across all pages with Ctrl+K shortcut.
 * Vibe coded with AI assistance.
 */

const Search = (() => {
    let isOpen = false;

    function init() {
        const modal = document.getElementById('search-modal');
        const input = document.getElementById('search-input');
        const backdrop = modal.querySelector('.modal-backdrop');

        // Open
        document.getElementById('search-btn').addEventListener('click', open);

        // Close
        backdrop.addEventListener('click', close);

        // Search on input
        input.addEventListener('input', debounce(performSearch, 200));

        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                isOpen ? close() : open();
            }
            if (e.key === 'Escape' && isOpen) close();
        });
    }

    function open() {
        const modal = document.getElementById('search-modal');
        modal.classList.remove('hidden');
        document.getElementById('search-input').value = '';
        document.getElementById('search-results').innerHTML = '';
        document.getElementById('search-input').focus();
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
            resultsEl.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted);">Type to search...</div>';
            return;
        }

        const allPages = await NoteDB.getAllPages();
        const notebooks = await NoteDB.getAllNotebooks();
        const nbMap = {};
        notebooks.forEach(nb => nbMap[nb.id] = nb.name);

        const matches = allPages.filter(p => {
            const titleMatch = p.title.toLowerCase().includes(query);
            const contentMatch = (p.content || '').toLowerCase().includes(query);
            return titleMatch || contentMatch;
        });

        if (matches.length === 0) {
            resultsEl.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted);">No results found</div>';
            return;
        }

        resultsEl.innerHTML = matches.map(p => `
            <div class="search-result-item" data-notebook-id="${p.notebookId}" data-page-id="${p.id}">
                <div class="sr-title">${escapeHtml(p.title)}</div>
                <div class="sr-notebook">${escapeHtml(nbMap[p.notebookId] || 'Unknown')}</div>
            </div>
        `).join('');

        resultsEl.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                NotebookManager.selectPage(item.dataset.notebookId, item.dataset.pageId);
                close();
            });
        });
    }

    function debounce(fn, delay) {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    return { init, open, close };
})();

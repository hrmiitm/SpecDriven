/**
 * db.js - IndexedDB Storage Layer
 * Handles all persistent storage for notebooks, pages, and drawings.
 * Vibe coded with AI assistance.
 */

const NoteDB = (() => {
    const DB_NAME = 'NoteFlowDB';
    const DB_VERSION = 1;
    let db = null;

    function open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (e) => {
                const database = e.target.result;

                if (!database.objectStoreNames.contains('notebooks')) {
                    const nbStore = database.createObjectStore('notebooks', { keyPath: 'id' });
                    nbStore.createIndex('name', 'name', { unique: false });
                    nbStore.createIndex('createdAt', 'createdAt', { unique: false });
                }

                if (!database.objectStoreNames.contains('pages')) {
                    const pgStore = database.createObjectStore('pages', { keyPath: 'id' });
                    pgStore.createIndex('notebookId', 'notebookId', { unique: false });
                    pgStore.createIndex('updatedAt', 'updatedAt', { unique: false });
                }
            };

            request.onsuccess = (e) => {
                db = e.target.result;
                resolve(db);
            };

            request.onerror = (e) => reject(e.target.error);
        });
    }

    function generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    }

    // Generic CRUD helpers
    function getAll(storeName) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function getById(storeName, id) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.get(id);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function put(storeName, data) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.put(data);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    function remove(storeName, id) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.delete(id);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    function getByIndex(storeName, indexName, value) {
        return new Promise((resolve, reject) => {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const index = store.index(indexName);
            const request = index.getAll(value);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Public API
    return {
        init: open,
        generateId,

        // Notebooks
        getAllNotebooks: () => getAll('notebooks'),
        getNotebook: (id) => getById('notebooks', id),
        saveNotebook: (nb) => put('notebooks', nb),
        deleteNotebook: (id) => remove('notebooks', id),

        // Pages
        getAllPages: () => getAll('pages'),
        getPage: (id) => getById('pages', id),
        savePage: (page) => put('pages', page),
        deletePage: (id) => remove('pages', id),
        getPagesByNotebook: (notebookId) => getByIndex('pages', 'notebookId', notebookId),
    };
})();

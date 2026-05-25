/**
 * db.js — IndexedDB Storage Layer
 * 
 * Spec Reference: openspec/specs/storage/spec.md
 * Change History: openspec/changes/005-local-storage/
 * 
 * Implements the NoteDB module providing Promise-based CRUD operations
 * for notebooks and pages, as specified in the storage spec.
 */

const NoteDB = (() => {
    const DB_NAME = 'NoteFlowDB';  // spec: storage/spec.md#database
    const DB_VERSION = 1;
    let db = null;

    function open() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            // Schema definition per storage/spec.md#object-stores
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

    // ID generation per storage/spec.md#api-surface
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

    // Public API — matches storage/spec.md#api-surface exactly
    return {
        init: open,
        generateId,
        getAllNotebooks: () => getAll('notebooks'),
        getNotebook: (id) => getById('notebooks', id),
        saveNotebook: (nb) => put('notebooks', nb),
        deleteNotebook: (id) => remove('notebooks', id),
        getAllPages: () => getAll('pages'),
        getPage: (id) => getById('pages', id),
        savePage: (page) => put('pages', page),
        deletePage: (id) => remove('pages', id),
        getPagesByNotebook: (notebookId) => getByIndex('pages', 'notebookId', notebookId),
    };
})();

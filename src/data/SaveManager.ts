/**
 * Manages game saves and cloud synchronization
 * Handles both local storage and cloud backup
 */
export class SaveManager {
    private localStorageKey = 'neonendless-save';
    private indexedDBName = 'NeonEndlessDB';
    private storeName = 'saves';

    constructor() {
        console.log('✅ SaveManager initialized');
    }

    /**
     * Save progress locally
     */
    public async saveProgress(progress: any): Promise<void> {
        const saveData = {
            timestamp: Date.now(),
            progress: progress,
            version: '1.0.0'
        };

        // Save to localStorage
        try {
            localStorage.setItem(this.localStorageKey, JSON.stringify(saveData));
            console.log('✅ Progress saved to localStorage');
        } catch (e) {
            console.warn('⚠️ localStorage not available:', e);
        }

        // Save to IndexedDB
        try {
            await this.saveToIndexedDB(saveData);
            console.log('✅ Progress saved to IndexedDB');
        } catch (e) {
            console.warn('⚠️ IndexedDB error:', e);
        }
    }

    /**
     * Load progress from storage
     */
    public async loadProgress(): Promise<any> {
        // Try IndexedDB first (more reliable)
        try {
            const data = await this.loadFromIndexedDB();
            if (data) {
                console.log('✅ Progress loaded from IndexedDB');
                return data.progress;
            }
        } catch (e) {
            console.warn('⚠️ IndexedDB error:', e);
        }

        // Fall back to localStorage
        try {
            const data = localStorage.getItem(this.localStorageKey);
            if (data) {
                console.log('✅ Progress loaded from localStorage');
                return JSON.parse(data).progress;
            }
        } catch (e) {
            console.warn('⚠️ localStorage error:', e);
        }

        console.log('ℹ️ No save data found');
        return null;
    }

    /**
     * Save data to IndexedDB
     */
    private async saveToIndexedDB(data: any): Promise<void> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.indexedDBName, 1);

            request.onerror = () => reject(request.error);
            request.onupgradeneeded = (event: any) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName);
                }
            };
            request.onsuccess = () => {
                const db = request.result;
                const transaction = db.transaction([this.storeName], 'readwrite');
                const store = transaction.objectStore(this.storeName);
                store.put(data, 'latest');
                resolve();
            };
        });
    }

    /**
     * Load data from IndexedDB
     */
    private async loadFromIndexedDB(): Promise<any> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.indexedDBName, 1);

            request.onerror = () => reject(request.error);
            request.onupgradeneeded = (event: any) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName);
                }
            };
            request.onsuccess = () => {
                const db = request.result;
                const transaction = db.transaction([this.storeName], 'readonly');
                const store = transaction.objectStore(this.storeName);
                const getRequest = store.get('latest');

                getRequest.onsuccess = () => {
                    resolve(getRequest.result || null);
                };
            };
        });
    }
}

import type { ArchivedWork } from '../types';

const DB_NAME = 'the-second-hand-studio-archive';
const STORE_NAME = 'artworks';
const DB_VERSION = 1;

/**
 * Privacy-first local IndexedDB Studio Archive.
 * Zero data is sent externally; falls back gracefully to in-memory storage if IndexedDB is unavailable.
 */
export class StudioArchive {
  private memoryFallback: ArchivedWork[] = [];
  private dbPromise: Promise<IDBDatabase | null>;

  constructor() {
    this.dbPromise = this.openDb();
  }

  private openDb(): Promise<IDBDatabase | null> {
    if (typeof indexedDB === 'undefined') {
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
            store.createIndex('createdAt', 'createdAt', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  public async saveWork(work: ArchivedWork): Promise<void> {
    this.memoryFallback = [work, ...this.memoryFallback.filter((w) => w.id !== work.id)].slice(0, 24);
    const db = await this.dbPromise;
    if (!db) return;

    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(work);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  public async listWorks(): Promise<ArchivedWork[]> {
    const db = await this.dbPromise;
    if (!db) {
      return [...this.memoryFallback].sort((a, b) => b.createdAt - a.createdAt);
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          const items = (req.result as ArchivedWork[]) || [];
          items.sort((a, b) => b.createdAt - a.createdAt);
          resolve(items);
        };
        req.onerror = () => resolve([...this.memoryFallback]);
      } catch {
        resolve([...this.memoryFallback]);
      }
    });
  }

  public async deleteWork(id: string): Promise<void> {
    this.memoryFallback = this.memoryFallback.filter((w) => w.id !== id);
    const db = await this.dbPromise;
    if (!db) return;

    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}

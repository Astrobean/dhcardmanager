import Dexie, { type EntityTable } from 'dexie';
import type { StateStorage } from 'zustand/middleware';

// Define the database
const db = new Dexie('DaggerheartDB') as Dexie & {
    keyval: EntityTable<{
        key: string;
        value: any;
    }, 'key'>;
};

// Define schema
db.version(1).stores({
    keyval: 'key', // Primary key is "key"
});

// Implement StateStorage interface
export const dexieStorage: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        const item = await db.keyval.get(name);
        return item?.value || null;
    },
    setItem: async (name: string, value: string): Promise<void> => {
        await db.keyval.put({ key: name, value });
    },
    removeItem: async (name: string): Promise<void> => {
        await db.keyval.delete(name);
    },
};

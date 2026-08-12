import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Typed key-value storage (Root-PRD.md §12). Used for user preferences, recent-file/history
 * metadata, app settings, onboarding state, feature configuration, and cached data — not for
 * secrets/credentials (use secure storage for those, §12/§26).
 */
export interface KeyValueStore {
  getItem<T>(key: string): Promise<T | null>;
  setItem<T>(key: string, value: T): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<string[]>;
}

/** Real implementation, backed by AsyncStorage (Root-PRD.md §12 baseline storage options). */
export function createAsyncStorageKeyValueStore(): KeyValueStore {
  return {
    async getItem<T>(key: string): Promise<T | null> {
      const raw = await AsyncStorage.getItem(key);
      if (raw === null) {
        return null;
      }
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    },
    async setItem<T>(key: string, value: T): Promise<void> {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    },
    async removeItem(key: string): Promise<void> {
      await AsyncStorage.removeItem(key);
    },
    async getAllKeys(): Promise<string[]> {
      return [...(await AsyncStorage.getAllKeys())];
    },
  };
}

/**
 * In-memory test double — no native module involved, so it's safe to use directly in Jest
 * (no AsyncStorage mock needed) and as a graceful fallback if native storage is ever
 * unavailable.
 */
export function createInMemoryKeyValueStore(): KeyValueStore {
  const store = new Map<string, string>();
  return {
    async getItem<T>(key: string): Promise<T | null> {
      const raw = store.get(key);
      return raw === undefined ? null : (JSON.parse(raw) as T);
    },
    async setItem<T>(key: string, value: T): Promise<void> {
      store.set(key, JSON.stringify(value));
    },
    async removeItem(key: string): Promise<void> {
      store.delete(key);
    },
    async getAllKeys(): Promise<string[]> {
      return Array.from(store.keys());
    },
  };
}

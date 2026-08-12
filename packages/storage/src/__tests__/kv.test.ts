import { createAsyncStorageKeyValueStore, createInMemoryKeyValueStore } from '../kv';

// Runs the same behavioral contract against both implementations (Root-PRD.md §12) — the
// AsyncStorage-backed one via the library's official jest mock (see jest.config.js), so no
// device/emulator is needed.
describe.each([
  ['createInMemoryKeyValueStore', createInMemoryKeyValueStore],
  ['createAsyncStorageKeyValueStore', createAsyncStorageKeyValueStore],
])('%s', (_name, createStore) => {
  it('returns null for a missing key', async () => {
    const store = createStore();
    expect(await store.getItem('does-not-exist')).toBeNull();
  });

  it('round-trips JSON-serializable values', async () => {
    const store = createStore();
    await store.setItem('profile', { name: 'PDF Toolkit', count: 3 });
    expect(await store.getItem('profile')).toEqual({ name: 'PDF Toolkit', count: 3 });
  });

  it('removes a key', async () => {
    const store = createStore();
    await store.setItem('temp', 'value');
    await store.removeItem('temp');
    expect(await store.getItem('temp')).toBeNull();
  });
});

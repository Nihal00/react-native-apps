import { createInMemoryKeyValueStore } from '../kv';
import { createFileMetadataStore, type FileMetadata } from '../fileMetadataStore';

function makeEntry(overrides: Partial<FileMetadata> = {}): FileMetadata {
  return {
    id: '1',
    fileName: 'Resume.pdf',
    filePath: '/tmp/Resume.pdf',
    operation: 'compressed_document',
    sizeBytes: 1024,
    createdAt: '2026-08-12T00:00:00.000Z',
    ...overrides,
  };
}

// PRD.md §24-25 — history/file metadata storage. The History *feature* (Milestone 8) isn't
// built yet; this is the persistence layer it (and any file-producing operation) will use.
describe('createFileMetadataStore', () => {
  it('starts empty', async () => {
    const store = createFileMetadataStore(createInMemoryKeyValueStore());
    expect(await store.list()).toEqual([]);
  });

  it('adds entries most-recent first', async () => {
    const store = createFileMetadataStore(createInMemoryKeyValueStore());
    await store.add(makeEntry({ id: '1' }));
    await store.add(makeEntry({ id: '2' }));
    expect((await store.list()).map(entry => entry.id)).toEqual(['2', '1']);
  });

  it('removes an entry by id', async () => {
    const store = createFileMetadataStore(createInMemoryKeyValueStore());
    await store.add(makeEntry({ id: '1' }));
    await store.add(makeEntry({ id: '2' }));
    await store.remove('1');
    expect((await store.list()).map(entry => entry.id)).toEqual(['2']);
  });

  it('clears all entries', async () => {
    const store = createFileMetadataStore(createInMemoryKeyValueStore());
    await store.add(makeEntry());
    await store.clear();
    expect(await store.list()).toEqual([]);
  });

  it('keeps separate stores independent', async () => {
    const storeA = createFileMetadataStore(createInMemoryKeyValueStore());
    const storeB = createFileMetadataStore(createInMemoryKeyValueStore());
    await storeA.add(makeEntry({ id: 'a' }));
    expect(await storeB.list()).toEqual([]);
  });
});

module.exports = {
  DocumentDirectoryPath: '/mock/documents',
  TemporaryDirectoryPath: '/mock/tmp',
  mkdir: jest.fn(async () => undefined),
  copyFile: jest.fn(async () => undefined),
  moveFile: jest.fn(async () => undefined),
  unlink: jest.fn(async () => undefined),
  exists: jest.fn(async () => false),
  stat: jest.fn(async () => ({ size: 0 })),
  readDir: jest.fn(async () => []),
  readFile: jest.fn(async () => ''),
  writeFile: jest.fn(async () => undefined),
};

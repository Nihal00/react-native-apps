module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // The mock below is mapped to its .ts source (see moduleNameMapper) so ts-jest needs to be
  // allowed to transform it, even though it lives under node_modules.
  transformIgnorePatterns: ['node_modules/(?!@react-native-async-storage/async-storage)'],
  moduleNameMapper: {
    // Official in-memory mock — kv.ts's tests don't need a real device/emulator. Mapped to
    // the .ts source (not the published .js) so ts-jest can transform it without needing a
    // separate Babel pipeline just for this one package.
    '^@react-native-async-storage/async-storage$':
      '<rootDir>/../../node_modules/@react-native-async-storage/async-storage/src/jest/AsyncStorageMock.ts',
  },
};

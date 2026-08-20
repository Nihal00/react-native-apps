// Every native-module package ships untranspiled ESM — the default preset only transforms
// react-native itself, so this allowlist widens it to cover the rest. Add new orgs/packages
// here as native dependencies are added in later milestones.
const TRANSFORMABLE_PACKAGES = [
  'react-native',
  '@react-native',
  '@react-native-community',
  '@react-navigation',
  '@react-native-documents',
  '@react-native-async-storage',
  '@dr\\.pogodin',
  '@bam\\.tech',
  'react-native-.*',
].join('|');

module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['react-native-safe-area-context/jest/mock'],
  transformIgnorePatterns: [`node_modules/(?!(${TRANSFORMABLE_PACKAGES})/)`],
  moduleNameMapper: {
    // Official in-memory mock (Root-PRD.md §63 "tests for the business logic") — swaps out
    // the native module so services/storage's tests don't need a real device/emulator.
    '^@react-native-async-storage/async-storage$': '@react-native-async-storage/async-storage/jest',
  },
};

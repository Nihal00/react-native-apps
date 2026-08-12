module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['react-native-safe-area-context/jest/mock'],
  // @react-navigation and the react-native-* native-module packages ship untranspiled ESM —
  // the default preset only transforms react-native itself, so widen it to cover those too.
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|react-native-.*)/)',
  ],
};

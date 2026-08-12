// Root-PRD.md §27 — Development/Staging/Production environments, each with its own
// .env.<environment> file. `APP_ENV` selects which file react-native-dotenv inlines into the
// `@env` module at bundle time; defaults to development for plain `npm start`/`npm run android`.
const envFile = `.env.${process.env.APP_ENV || 'development'}`;

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: envFile,
        safe: false,
        allowUndefined: false,
      },
    ],
  ],
};

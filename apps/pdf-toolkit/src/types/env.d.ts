// Ambient module for the react-native-dotenv babel plugin (see babel.config.js), which
// inlines values from .env.<environment> at bundle time (Root-PRD.md §27).
declare module '@env' {
  export const APP_ENV: string;
  export const ANALYTICS_ID: string;
  export const LEVELPLAY_APP_ID: string;
  export const AD_UNIT_ID_BANNER: string;
  export const AD_UNIT_ID_INTERSTITIAL: string;
  export const AD_UNIT_ID_REWARDED: string;
  export const API_URL: string;
}

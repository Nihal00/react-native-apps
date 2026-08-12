import type { AppConfig } from '@mobile-utility-platform/config';
import {
  APP_ENV,
  ANALYTICS_ID,
  LEVELPLAY_APP_ID,
  AD_UNIT_ID_BANNER,
  AD_UNIT_ID_INTERSTITIAL,
  AD_UNIT_ID_REWARDED,
  API_URL,
} from '@env';
import { version } from '../../../package.json';

// Root-PRD.md §28-29 — every app supplies its own AppConfig. Values that vary per
// environment (Development/Staging/Production, §27) come from .env.<environment> via
// react-native-dotenv (see babel.config.js); identity fields don't vary per environment so
// they're constants here.
function resolveEnvironment(value: string): AppConfig['environment'] {
  if (value === 'staging' || value === 'production') {
    return value;
  }
  return 'development';
}

export const appConfig: AppConfig = {
  appName: 'PDF Toolkit',
  bundleId: 'com.mobileutility.pdftoolkit',
  packageName: 'com.mobileutility.pdftoolkit',
  version,
  environment: resolveEnvironment(APP_ENV),
  analyticsId: ANALYTICS_ID,
  levelPlayAppId: LEVELPLAY_APP_ID,
  adUnitIds: {
    banner: AD_UNIT_ID_BANNER,
    interstitial: AD_UNIT_ID_INTERSTITIAL,
    rewarded: AD_UNIT_ID_REWARDED,
  },
  apiUrl: API_URL,
  // No flags yet — populated once remote config / feature flags land (Root-PRD.md §39-40).
  featureFlags: {},
};

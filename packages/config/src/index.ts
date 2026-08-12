/**
 * AppConfig — the per-app configuration every application must define. See Root-PRD.md §28.
 *
 * TODO: each app provides its own AppConfig values (e.g. in `apps/<app>/src/app/config`),
 * sourced from environment-specific files (.env.development / .env.staging / .env.production
 * — see Root-PRD.md §27) rather than hardcoded here.
 */
export interface AppConfig {
  appName: string;
  bundleId: string;
  packageName: string;
  version: string;
  environment: 'development' | 'staging' | 'production';
  analyticsId: string;
  levelPlayAppId: string;
  adUnitIds: Record<string, string>;
  apiUrl: string;
  featureFlags: Record<string, boolean>;
}

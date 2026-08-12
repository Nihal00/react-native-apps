/**
 * AdService — abstraction over the ad mediation SDK (Unity LevelPlay, over Unity Ads,
 * AppLovin, and other networks). Feature code must never call the mediation or network
 * SDKs directly — always go through this service. See Root-PRD.md §16, §17, §62.
 *
 * TODO: implement `createAdService()` against the LevelPlay SDK. Until then this package
 * only defines the shape every app's ad integration must conform to.
 */
export interface AdService {
  initialize(): Promise<void>;
  showBanner(): Promise<void>;
  hideBanner(): Promise<void>;
  showInterstitial(): Promise<boolean>;
  preloadInterstitial(): Promise<void>;
  showRewarded(): Promise<{ rewarded: boolean }>;
  preloadRewarded(): Promise<void>;
}

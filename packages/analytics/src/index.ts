/**
 * AnalyticsService — abstraction over the analytics/crash-reporting provider (e.g. Sentry
 * plus a product analytics provider). Feature code must never call a provider SDK directly
 * — always go through this service. See Root-PRD.md §21, §22, §23, §62.
 *
 * TODO: implement `createAnalyticsService()` against the chosen providers. Until then this
 * package only defines the shape every app's analytics integration must conform to.
 *
 * Reminder: never send sensitive user data through these calls (Root-PRD.md §23, §579).
 */
export interface AnalyticsService {
  trackAppOpened(): void;
  trackFeatureUsed(feature: string, meta?: Record<string, unknown>): void;
  trackFileProcessed(operation: string, meta?: Record<string, unknown>): void;
  trackAdShown(placement: string): void;
  trackRewardCompleted(placement: string): void;
  trackPurchase(sku: string, value?: number): void;
  trackError(error: unknown, context?: Record<string, unknown>): void;
}

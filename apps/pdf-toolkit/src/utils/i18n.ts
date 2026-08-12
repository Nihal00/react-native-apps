import en from '../locales/en/translations.json';

// Minimal i18n-ready string lookup (Root-PRD.md §50-51, CLAUDE.md: "No hardcoded user-facing
// strings"). English is the only locale for MVP, but every string still routes through
// locales/<lang>/translations.json from day one, so adding a real locale — or swapping this
// resolver for react-i18next later — doesn't require touching any screen.
type Translations = typeof en;

const locales: Record<string, Translations> = { en };
const DEFAULT_LOCALE = 'en';

function getPath(source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, key) => {
    if (value && typeof value === 'object' && key in value) {
      return (value as Record<string, unknown>)[key];
    }
    return undefined;
  }, source);
}

export function translate(key: string, vars?: Record<string, string | number>): string {
  const value = getPath(locales[DEFAULT_LOCALE], key);
  let result = typeof value === 'string' ? value : key;
  if (vars) {
    for (const [varKey, varValue] of Object.entries(vars)) {
      result = result.replace(`{{${varKey}}}`, String(varValue));
    }
  }
  return result;
}

export function useTranslation() {
  return { t: translate };
}

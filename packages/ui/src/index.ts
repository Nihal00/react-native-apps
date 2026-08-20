/**
 * Shared UI component library — consistent interaction patterns across every app, with
 * per-app branding (colors/icons) coming from each app's theme. See Root-PRD.md §7.1, §8.
 *
 * Components consume theme tokens via useUiTheme()/UiThemeProvider (./theme) — each app wires
 * its own ThemeProvider to supply those tokens (see apps/pdf-toolkit/src/theme/ThemeProvider.tsx).
 *
 * TODO: grow this set as features need it — IconButton, TextInput, SearchInput, Bottom Sheet,
 * Modal, Dialog, Toast, Snackbar, Progress indicator, Loading skeleton, Confirmation dialog,
 * File picker, Image picker, Settings item, Premium badge, Ad container.
 */
export * from './theme';
export * from './Button';
export * from './Card';
export * from './LoadingIndicator';
export * from './EmptyState';
export * from './ErrorState';
export * from './OptionRow';
export * from './filePicker';

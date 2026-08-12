// Spacing scale (Root-PRD.md §9). Base unit is 4px; screens should compose layout from these
// tokens (`theme.spacing.md`) rather than magic numbers.
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 56,
} as const;

export type SpacingToken = keyof typeof spacing;

// Border radius scale — kept alongside spacing since both drive layout rhythm.
export const radius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  pill: 999,
} as const;

export type RadiusToken = keyof typeof radius;

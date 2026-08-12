import React from 'react';
import { View, type ViewProps } from 'react-native';
import { useUiTheme } from './theme';

export interface CardProps extends ViewProps {
  padded?: boolean;
}

/** Shared Card — Root-PRD.md §7.1. Surface container with elevation, used for tool tiles, list rows, etc. */
export function Card({ padded = true, style, children, ...viewProps }: CardProps) {
  const theme = useUiTheme();
  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.lg,
          padding: padded ? theme.spacing.md : 0,
        },
        theme.shadows.sm,
        style,
      ]}
      {...viewProps}>
      {children}
    </View>
  );
}

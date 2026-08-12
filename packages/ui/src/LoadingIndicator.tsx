import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useUiTheme } from './theme';

export interface LoadingIndicatorProps {
  /** Optional caption, e.g. "Processing..." — never fabricate a percentage without real progress. */
  label?: string;
  size?: 'small' | 'large';
}

/** Shared loading indicator — Root-PRD.md §7.1, PDF Toolkit PRD §35 (indeterminate progress). */
export function LoadingIndicator({ label, size = 'large' }: LoadingIndicatorProps) {
  const theme = useUiTheme();
  return (
    <View
      style={{ alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl }}
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Loading'}>
      <ActivityIndicator color={theme.colors.primary} size={size} />
      {label ? (
        <Text
          style={[
            theme.typography.bodySmall,
            { color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
          ]}>
          {label}
        </Text>
      ) : null}
    </View>
  );
}

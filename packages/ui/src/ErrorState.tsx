import React from 'react';
import { Text, View } from 'react-native';
import { useUiTheme } from './theme';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  /** Must already be a human-readable message — never pass a raw technical error (PDF Toolkit PRD §34). */
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

/** Shared error state — Root-PRD.md §7.1. */
export function ErrorState({
  title = 'Something went wrong',
  message,
  retryLabel = 'Try Again',
  onRetry,
}: ErrorStateProps) {
  const theme = useUiTheme();
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl }}>
      <Text style={[theme.typography.h3, { color: theme.colors.textPrimary, textAlign: 'center' }]}>
        {title}
      </Text>
      <Text
        style={[
          theme.typography.body,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.xs, textAlign: 'center' },
        ]}>
        {message}
      </Text>
      {onRetry ? (
        <View style={{ marginTop: theme.spacing.lg }}>
          <Button label={retryLabel} onPress={onRetry} variant="outline" />
        </View>
      ) : null}
    </View>
  );
}

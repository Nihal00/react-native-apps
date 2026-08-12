import React, { type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useUiTheme } from './theme';
import { Button } from './Button';

export interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
}

/** Shared empty state — Root-PRD.md §7.1. Must give the user an actionable next step (PDF Toolkit PRD §33). */
export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  const theme = useUiTheme();
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl }}>
      {icon}
      <Text
        style={[
          theme.typography.h3,
          { color: theme.colors.textPrimary, marginTop: icon ? theme.spacing.md : 0, textAlign: 'center' },
        ]}>
        {title}
      </Text>
      {description ? (
        <Text
          style={[
            theme.typography.body,
            { color: theme.colors.textSecondary, marginTop: theme.spacing.xs, textAlign: 'center' },
          ]}>
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <View style={{ marginTop: theme.spacing.lg }}>
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

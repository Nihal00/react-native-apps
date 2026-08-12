import React from 'react';
import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import { useUiTheme } from './theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  label: string;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

/** Shared Button — Root-PRD.md §7.1. Icons must never be the only affordance; always pair with a label. */
export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = false,
  ...pressableProps
}: ButtonProps) {
  const theme = useUiTheme();
  const isDisabled = disabled || loading;

  const backgroundColor: Record<ButtonVariant, string> = {
    primary: theme.colors.primary,
    secondary: theme.colors.surfaceVariant,
    outline: 'transparent',
    ghost: 'transparent',
    destructive: theme.colors.error,
  };

  const textColor: Record<ButtonVariant, string> = {
    primary: theme.colors.onPrimary,
    secondary: theme.colors.textPrimary,
    outline: theme.colors.primary,
    ghost: theme.colors.primary,
    destructive: theme.colors.onPrimary,
  };

  const resolvedBackground = isDisabled ? theme.colors.disabledBackground : backgroundColor[variant];
  const resolvedTextColor = isDisabled ? theme.colors.disabled : textColor[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 44, // accessibility: minimum touch target
        backgroundColor: resolvedBackground,
        borderColor: variant === 'outline' ? theme.colors.primary : 'transparent',
        borderWidth: variant === 'outline' ? 1 : 0,
        borderRadius: theme.radius.md,
        paddingVertical: theme.spacing.sm + 2,
        paddingHorizontal: theme.spacing.lg,
        opacity: pressed && !isDisabled ? 0.85 : 1,
        alignSelf: fullWidth ? 'stretch' : 'flex-start',
      })}
      {...pressableProps}>
      {loading ? (
        <ActivityIndicator color={resolvedTextColor} size="small" />
      ) : (
        <Text style={[theme.typography.button, { color: resolvedTextColor }]}>{label}</Text>
      )}
    </Pressable>
  );
}

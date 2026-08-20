import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useUiTheme } from './theme';
import { Button } from './Button';

export interface OptionRowOption<T extends string> {
  value: T;
  label: string;
}

export interface OptionRowProps<T extends string> {
  label: string;
  options: OptionRowOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Shared Root-PRD.md §7.1 component — a labeled row of selectable chips (theme choice, a PDF
 *  export setting, etc.). Built on Button so selection styling stays consistent everywhere it's
 *  used, instead of each screen re-implementing its own selectable-chip row. */
export function OptionRow<T extends string>({ label, options, value, onChange }: OptionRowProps<T>) {
  const theme = useUiTheme();
  return (
    <View style={{ marginBottom: theme.spacing.lg }}>
      <Text style={[theme.typography.label, { color: theme.colors.textSecondary, marginBottom: theme.spacing.sm }]}>
        {label}
      </Text>
      <View style={[styles.row, { gap: theme.spacing.sm }]}>
        {options.map(option => (
          <Button
            key={option.value}
            label={option.label}
            variant={value === option.value ? 'primary' : 'outline'}
            onPress={() => onChange(option.value)}
            accessibilityState={{ selected: value === option.value }}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap' },
});

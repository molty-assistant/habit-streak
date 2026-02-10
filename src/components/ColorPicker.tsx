import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Spacing, FontSize, BorderRadius, HabitColors } from '../constants/theme';
import { useThemeColors } from '../hooks/useColorScheme';

interface ColorPickerProps {
  selected: string;
  onSelect: (color: string) => void;
}

export function ColorPicker({ selected, onSelect }: ColorPickerProps) {
  const colors = useThemeColors();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        Choose a color
      </Text>
      <View style={styles.grid}>
        {HabitColors.map((color) => (
          <Pressable
            key={color}
            onPress={() => onSelect(color)}
            style={[
              styles.colorButton,
              {
                backgroundColor: color,
                borderColor: selected === color ? colors.text : 'transparent',
                borderWidth: selected === color ? 3 : 0,
                transform: [{ scale: selected === color ? 1.15 : 1 }],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

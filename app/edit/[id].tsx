import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../../src/hooks/useHabits';
import { useThemeColors } from '../../src/hooks/useColorScheme';
import { EmojiPicker } from '../../src/components/EmojiPicker';
import { ColorPicker } from '../../src/components/ColorPicker';
import { Spacing, FontSize, BorderRadius } from '../../src/constants/theme';

export default function EditHabitScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { habits, updateHabit, loaded } = useHabits();
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const habit = habits.find((h) => h.id === id);

  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('');
  const [color, setColor] = useState('');
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (habit && !initialized) {
      setName(habit.name);
      setEmoji(habit.emoji);
      setColor(habit.color);
      setInitialized(true);
    }
  }, [habit, initialized]);

  if (!loaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!habit) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFound, { color: colors.textSecondary }]}>
          Habit not found
        </Text>
      </View>
    );
  }

  const canSave = name.trim().length > 0;

  const handleSave = async () => {
    if (!canSave) {
      Alert.alert('Name required', 'Please enter a name for your habit.');
      return;
    }
    await updateHabit(habit.id, {
      name: name.trim(),
      emoji,
      color,
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={[styles.screen, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Preview */}
        <View style={styles.preview}>
          <View style={[styles.previewCircle, { backgroundColor: (color || habit.color) + '20' }]}>
            <Text style={styles.previewEmoji}>{emoji || habit.emoji}</Text>
          </View>
          <Text
            style={[
              styles.previewName,
              { color: name.trim() ? colors.text : colors.textTertiary },
            ]}
          >
            {name.trim() || 'Habit name...'}
          </Text>
        </View>

        {/* Name input */}
        <View style={styles.section}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            Habit name
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            placeholder="e.g. Read for 30 minutes"
            placeholderTextColor={colors.textTertiary}
            value={name}
            onChangeText={setName}
            maxLength={50}
            returnKeyType="done"
          />
        </View>

        {/* Emoji picker */}
        <View style={styles.section}>
          <EmojiPicker selected={emoji} onSelect={setEmoji} />
        </View>

        {/* Color picker */}
        <View style={styles.section}>
          <ColorPicker selected={color} onSelect={setColor} />
        </View>

        {/* Save button */}
        <Pressable
          onPress={handleSave}
          style={[
            styles.saveButton,
            {
              backgroundColor: canSave ? colors.accent : colors.surfaceSecondary,
            },
          ]}
          disabled={!canSave}
        >
          <Text
            style={[
              styles.saveButtonText,
              { opacity: canSave ? 1 : 0.5 },
            ]}
          >
            Save Changes
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFound: {
    fontSize: FontSize.md,
  },
  content: {
    padding: Spacing.md,
    gap: Spacing.lg,
  },
  preview: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.md,
  },
  previewCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewEmoji: {
    fontSize: 40,
  },
  previewName: {
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  section: {},
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    marginBottom: Spacing.sm,
  },
  input: {
    fontSize: FontSize.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  saveButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: '700',
  },
});

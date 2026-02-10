import React, { useState } from 'react';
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
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../src/hooks/useHabits';
import { useThemeColors } from '../src/hooks/useColorScheme';
import { EmojiPicker } from '../src/components/EmojiPicker';
import { ColorPicker } from '../src/components/ColorPicker';
import { DEFAULT_EMOJI, DEFAULT_COLOR } from '../src/constants/defaults';
import { Spacing, FontSize, BorderRadius } from '../src/constants/theme';

export default function AddHabitScreen() {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(DEFAULT_EMOJI);
  const [color, setColor] = useState<string>(DEFAULT_COLOR);
  const { addHabit } = useHabits();
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const canSave = name.trim().length > 0;

  const handleSave = async () => {
    if (!canSave) {
      Alert.alert('Name required', 'Please enter a name for your habit.');
      return;
    }
    await addHabit(name, emoji, color);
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
          <View style={[styles.previewCircle, { backgroundColor: color + '20' }]}>
            <Text style={styles.previewEmoji}>{emoji}</Text>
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
            autoFocus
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
            Create Habit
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

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useThemeColors, useIsDark } from '../src/hooks/useColorScheme';

export default function RootLayout() {
  const colors = useThemeColors();
  const isDark = useIsDark();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            fontWeight: '700',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Habit Streak',
          }}
        />
        <Stack.Screen
          name="add"
          options={{
            title: 'New Habit',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="[id]"
          options={{
            title: 'Habit Detail',
          }}
        />
        <Stack.Screen
          name="edit/[id]"
          options={{
            title: 'Edit Habit',
            presentation: 'modal',
          }}
        />
      </Stack>
    </>
  );
}

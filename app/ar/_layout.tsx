import React from 'react';
import { Stack } from 'expo-router';
import { Colors } from '../../src/constants/theme';

export default function ArLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="device-scan" />
      <Stack.Screen name="network-viz" />
      <Stack.Screen name="signal-map" />
      <Stack.Screen name="guided-audit" />
    </Stack>
  );
}

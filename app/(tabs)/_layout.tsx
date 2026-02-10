import React from 'react';
import { Tabs } from 'expo-router';
import { TabBar } from '../../src/components/ui';
import { Colors } from '../../src/constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
        sceneStyle: { backgroundColor: Colors.background },
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{ title: 'CMD' }}
      />
      <Tabs.Screen
        name="scan"
        options={{ title: 'SCAN' }}
      />
      <Tabs.Screen
        name="networks"
        options={{ title: 'NET' }}
      />
      <Tabs.Screen
        name="reports"
        options={{ title: 'RPT' }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'CFG' }}
      />
    </Tabs>
  );
}

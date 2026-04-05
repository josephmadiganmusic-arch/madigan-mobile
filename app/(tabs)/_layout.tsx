import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import MiniPlayer from '@/components/MiniPlayer';

type TabIconName = 'home' | 'musical-notes' | 'heart' | 'person';
type TabIconOutline = 'home-outline' | 'musical-notes-outline' | 'heart-outline' | 'person-outline';

function TabIcon({
  name,
  outlineName,
  label,
  focused,
}: {
  name: TabIconName;
  outlineName: TabIconOutline;
  label: string;
  focused: boolean;
}) {
  return (
    <View style={tabIconStyles.container}>
      {focused && <View style={tabIconStyles.indicator} />}
      <Ionicons
        name={focused ? name : outlineName}
        size={22}
        color={focused ? Colors.gold : Colors.textTertiary}
      />
      <Text
        style={[
          tabIconStyles.label,
          { color: focused ? Colors.gold : Colors.textTertiary },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const tabIconStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    top: 0,
    width: 20,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.gold,
  },
  label: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    marginTop: 4,
    letterSpacing: 0.3,
  },
});

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: Colors.black }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 70 + insets.bottom,
            backgroundColor: 'rgba(10, 10, 10, 0.92)',
            borderTopWidth: 1,
            borderTopColor: Colors.border,
            paddingBottom: insets.bottom,
            elevation: 0,
          },
          tabBarShowLabel: false,
          tabBarActiveTintColor: Colors.gold,
          tabBarInactiveTintColor: Colors.textTertiary,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon name="home" outlineName="home-outline" label="Home" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="music"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name="musical-notes"
                outlineName="musical-notes-outline"
                label="Music"
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="support"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon name="heart" outlineName="heart-outline" label="Support" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                name="person"
                outlineName="person-outline"
                label="Profile"
                focused={focused}
              />
            ),
          }}
        />
      </Tabs>
      <MiniPlayer />
    </View>
  );
}

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors, BorderRadius, Spacing } from '@/constants/Colors';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  gold?: boolean;
  noPadding?: boolean;
}

export default function GlassCard({
  children,
  style,
  intensity = 40,
  gold = false,
  noPadding = false,
}: GlassCardProps) {
  return (
    <View
      style={[
        styles.container,
        gold && styles.goldBorder,
        style,
      ]}
    >
      <BlurView
        intensity={intensity}
        tint="dark"
        style={[styles.blur, !noPadding && styles.padding]}
      >
        {children}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  goldBorder: {
    borderColor: Colors.goldBorder,
    backgroundColor: Colors.surface,
  },
  blur: {
    overflow: 'hidden',
  },
  padding: {
    padding: Spacing.xl,
  },
});

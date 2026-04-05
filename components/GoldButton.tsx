import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors, BorderRadius, FontSize, Spacing } from '@/constants/Colors';

interface GoldButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'filled' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export default function GoldButton({
  title,
  onPress,
  variant = 'filled',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
  fullWidth = false,
}: GoldButtonProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const sizeStyles = {
    sm: { paddingVertical: 10, paddingHorizontal: 20, fontSize: FontSize.sm },
    md: { paddingVertical: 14, paddingHorizontal: 28, fontSize: FontSize.base },
    lg: { paddingVertical: 18, paddingHorizontal: 36, fontSize: FontSize.md },
  };

  const s = sizeStyles[size];

  if (variant === 'filled') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[fullWidth && { width: '100%' }, style]}
      >
        <LinearGradient
          colors={disabled ? ['#555', '#444'] : [...Colors.gradientGold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.base,
            { paddingVertical: s.paddingVertical, paddingHorizontal: s.paddingHorizontal },
            disabled && styles.disabled,
          ]}
        >
          {loading ? (
            <ActivityIndicator color={Colors.black} size="small" />
          ) : (
            <>
              {icon}
              <Text
                style={[
                  styles.filledText,
                  { fontSize: s.fontSize },
                  icon ? { marginLeft: Spacing.sm } : undefined,
                  textStyle,
                ]}
              >
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[
          styles.base,
          styles.outline,
          { paddingVertical: s.paddingVertical, paddingHorizontal: s.paddingHorizontal },
          fullWidth && { width: '100%' },
          disabled && styles.disabled,
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.gold} size="small" />
        ) : (
          <>
            {icon}
            <Text
              style={[
                styles.outlineText,
                { fontSize: s.fontSize },
                icon ? { marginLeft: Spacing.sm } : undefined,
                textStyle,
              ]}
            >
              {title}
            </Text>
          </>
        )}
      </TouchableOpacity>
    );
  }

  // ghost
  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.6}
      style={[
        styles.ghost,
        { paddingVertical: s.paddingVertical, paddingHorizontal: s.paddingHorizontal },
        fullWidth && { width: '100%' },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={Colors.gold} size="small" />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.ghostText,
              { fontSize: s.fontSize },
              icon ? { marginLeft: Spacing.sm } : undefined,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  disabled: {
    opacity: 0.5,
  },
  filledText: {
    color: Colors.black,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0.5,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: Colors.gold,
    backgroundColor: 'transparent',
  },
  outlineText: {
    color: Colors.gold,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0.5,
  },
  ghost: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    color: Colors.gold,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.3,
  },
});

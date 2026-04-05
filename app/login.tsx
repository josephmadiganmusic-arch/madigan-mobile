import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import GoldButton from '@/components/GoldButton';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();

  const handleLogin = async () => {
    await login();
    router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={['rgba(212,168,83,0.06)', 'transparent']}
        style={styles.bgGlow}
      />

      {/* Close */}
      <View style={styles.closeRow}>
        <GoldButton title="Close" variant="ghost" size="sm" onPress={() => router.back()} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Logo / Brand */}
        <View style={styles.brandSection}>
          <View style={styles.logoCircle}>
            <Ionicons name="musical-notes" size={36} color={Colors.gold} />
          </View>
          <Text style={styles.brand}>MADIGAN</Text>
          <Text style={styles.tagline}>Fan Support Hub</Text>
        </View>

        {/* Welcome text */}
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.subtitle}>
          Sign in to access your music library, manage your subscription, and unlock exclusive content.
        </Text>

        {/* Benefits */}
        <View style={styles.benefits}>
          {[
            { icon: 'musical-notes' as const, text: 'Access purchased music' },
            { icon: 'diamond' as const, text: 'Manage your subscription' },
            { icon: 'download' as const, text: 'Download your tracks' },
            { icon: 'chatbubble' as const, text: 'Exclusive SMS content' },
          ].map((item) => (
            <View key={item.text} style={styles.benefitRow}>
              <View style={styles.benefitIcon}>
                <Ionicons name={item.icon} size={16} color={Colors.gold} />
              </View>
              <Text style={styles.benefitText}>{item.text}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <GoldButton
          title="Sign In"
          onPress={handleLogin}
          fullWidth
          size="lg"
          icon={<Ionicons name="log-in-outline" size={20} color={Colors.black} />}
        />

        <Text style={styles.disclaimer}>
          By signing in, you agree to our terms of service and privacy policy.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  bgGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  closeRow: {
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing['3xl'],
    paddingBottom: Spacing['6xl'],
  },

  // Brand
  brandSection: {
    alignItems: 'center',
    marginBottom: Spacing['4xl'],
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.goldMuted,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  brand: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
    letterSpacing: 6,
  },
  tagline: {
    color: Colors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    marginTop: 4,
  },

  // Text
  title: {
    color: Colors.text,
    fontSize: FontSize['3xl'],
    fontFamily: 'Cinzel_700Bold',
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing['3xl'],
  },

  // Benefits
  benefits: {
    marginBottom: Spacing['3xl'],
    gap: Spacing.lg,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  benefitText: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_500Medium',
  },

  // Disclaimer
  disclaimer: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    marginTop: Spacing.xl,
    lineHeight: 16,
  },
});

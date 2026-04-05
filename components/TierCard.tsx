import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, FontSize, Spacing } from '@/constants/Colors';
import type { SubscriptionTier } from '@/types';
import { formatCurrency } from '@/services/api';
import GoldButton from './GoldButton';

interface TierCardProps {
  tier: SubscriptionTier;
  onSubscribe: () => void;
}

export default function TierCard({ tier, onSubscribe }: TierCardProps) {
  const isPremium = tier.weeklyAmount >= 5000;

  return (
    <View style={[styles.container, tier.isFeatured && styles.featured]}>
      {tier.isFeatured && (
        <LinearGradient
          colors={[...Colors.gradientGold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.featuredBanner}
        >
          <Ionicons name="star" size={12} color={Colors.black} />
          <Text style={styles.featuredText}>MOST POPULAR</Text>
        </LinearGradient>
      )}

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          {isPremium && (
            <View style={styles.premiumIcon}>
              <Ionicons name="diamond" size={18} color={Colors.gold} />
            </View>
          )}
          <Text style={styles.label}>{tier.label}</Text>
          {tier.description ? (
            <Text style={styles.description}>{tier.description}</Text>
          ) : null}
        </View>

        {/* Price */}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatCurrency(tier.weeklyAmount)}</Text>
          <Text style={styles.period}>/week</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Benefits */}
        <View style={styles.benefits}>
          {/* All tiers get catalog access */}
          <View style={styles.benefitRow}>
            <View style={styles.checkCircle}>
              <Ionicons name="checkmark" size={12} color={Colors.gold} />
            </View>
            <Text style={styles.benefitText}>Full music catalog access</Text>
          </View>
          <View style={styles.benefitRow}>
            <View style={styles.checkCircle}>
              <Ionicons name="checkmark" size={12} color={Colors.gold} />
            </View>
            <Text style={styles.benefitText}>Exclusive SMS updates</Text>
          </View>
          {tier.benefits.map((benefit, i) => (
            <View key={i} style={styles.benefitRow}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={12} color={Colors.gold} />
              </View>
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <GoldButton
          title="Get Started"
          onPress={onSubscribe}
          variant={tier.isFeatured ? 'filled' : 'outline'}
          fullWidth
          size="md"
        />

        <Text style={styles.cancelNote}>Cancel anytime</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  featured: {
    borderColor: Colors.goldBorder,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  featuredBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 6,
  },
  featuredText: {
    color: Colors.black,
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
  },
  content: {
    padding: Spacing['2xl'],
  },
  header: {
    marginBottom: Spacing.lg,
  },
  premiumIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  label: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
    marginBottom: 4,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.lg,
  },
  price: {
    color: Colors.text,
    fontSize: FontSize['2xl'],
    fontFamily: 'Inter_700Bold',
  },
  period: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  benefits: {
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  benefitText: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
  cancelNote: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    marginTop: Spacing.md,
  },
});

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { fetchLibrary, formatCurrency, imageUrl } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import GoldButton from '@/components/GoldButton';
import GlassCard from '@/components/GlassCard';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated, isLoading: authLoading, login, logout } = useAuth();

  const { data: library, isLoading: libraryLoading } = useQuery({
    queryKey: ['library'],
    queryFn: fetchLibrary,
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={Colors.gold} />
      </View>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.loginContainer}>
          <View style={styles.loginIcon}>
            <Ionicons name="person-outline" size={48} color={Colors.textMuted} />
          </View>
          <Text style={styles.loginTitle}>Your Library</Text>
          <Text style={styles.loginDesc}>
            Sign in to access your purchased music, manage your subscription, and view your
            supporter benefits.
          </Text>
          <GoldButton title="Sign In" onPress={login} size="lg" />
          <GoldButton
            title="Browse Music"
            variant="ghost"
            onPress={() => router.push('/music')}
          />
        </View>
      </View>
    );
  }

  const firstName = user?.firstName || user?.email?.split('@')[0] || 'Supporter';
  const sub = library?.subscription;
  const purchases = library?.purchases || [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRow}>
            {user?.profileImageUrl ? (
              <Image source={{ uri: user.profileImageUrl }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarInitial}>
                  {firstName.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Hey, {firstName}</Text>
              <Text style={styles.profileEmail}>{user?.email}</Text>
            </View>
          </View>
        </View>

        {/* Subscription Card */}
        <View style={styles.sectionPadded}>
          <GlassCard gold={!!sub}>
            <View style={styles.subRow}>
              <View style={styles.subIcon}>
                <Ionicons
                  name={sub ? 'crown' : 'crown-outline'}
                  size={22}
                  color={Colors.gold}
                />
              </View>
              <View style={styles.subInfo}>
                {sub ? (
                  <>
                    <Text style={styles.subLabel}>{sub.tierLabel}</Text>
                    <View style={styles.subStatusRow}>
                      <View
                        style={[
                          styles.statusDot,
                          {
                            backgroundColor:
                              sub.status === 'active' ? Colors.success : Colors.warning,
                          },
                        ]}
                      />
                      <Text style={styles.subStatus}>
                        {sub.status === 'active' ? 'Active' : sub.status}
                      </Text>
                    </View>
                    {sub.currentPeriodEnd && (
                      <Text style={styles.subRenew}>
                        Renews {new Date(sub.currentPeriodEnd).toLocaleDateString()}
                      </Text>
                    )}
                    <View style={styles.subUnlocked}>
                      <Ionicons name="lock-open" size={14} color={Colors.gold} />
                      <Text style={styles.subUnlockedText}>All music unlocked</Text>
                    </View>
                  </>
                ) : (
                  <>
                    <Text style={styles.subLabel}>No Active Subscription</Text>
                    <Text style={styles.subDesc}>
                      Become a supporter to unlock the full catalog
                    </Text>
                    <GoldButton
                      title="View Tiers"
                      size="sm"
                      onPress={() => router.push('/support')}
                      style={{ marginTop: Spacing.md }}
                    />
                  </>
                )}
              </View>
            </View>
          </GlassCard>
        </View>

        {/* Purchases */}
        <View style={styles.sectionPadded}>
          <Text style={styles.sectionTitle}>Purchased Tracks</Text>

          {libraryLoading ? (
            <ActivityIndicator color={Colors.gold} style={{ marginTop: Spacing.xl }} />
          ) : purchases.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="bag-outline" size={40} color={Colors.textMuted} />
              <Text style={styles.emptyText}>No purchases yet</Text>
              <GoldButton
                title="Browse Music"
                variant="outline"
                size="sm"
                onPress={() => router.push('/music')}
              />
            </View>
          ) : (
            <View style={styles.purchaseList}>
              {purchases.map((p) => {
                const isExpired =
                  p.downloadTokenExpiresAt &&
                  new Date(p.downloadTokenExpiresAt) < new Date();
                return (
                  <View key={p.id} style={styles.purchaseItem}>
                    {p.coverArtUrl ? (
                      <Image
                        source={{ uri: imageUrl(p.coverArtUrl) }}
                        style={styles.purchaseArt}
                        contentFit="cover"
                      />
                    ) : (
                      <View style={[styles.purchaseArt, styles.purchaseArtPlaceholder]}>
                        <Ionicons name="musical-notes" size={18} color={Colors.textTertiary} />
                      </View>
                    )}
                    <View style={styles.purchaseInfo}>
                      <Text style={styles.purchaseTitle} numberOfLines={1}>
                        {p.title}
                      </Text>
                      <Text style={styles.purchaseMeta}>
                        {formatCurrency(p.amountPaid)} {'\u00B7'}{' '}
                        {new Date(p.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                    {isExpired ? (
                      <View style={styles.expiredBadge}>
                        <Text style={styles.expiredText}>Expired</Text>
                      </View>
                    ) : p.downloadToken ? (
                      <TouchableOpacity style={styles.downloadBtn}>
                        <Ionicons name="download-outline" size={20} color={Colors.gold} />
                      </TouchableOpacity>
                    ) : null}
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionPadded}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actions}>
            {[
              {
                icon: 'calendar-outline' as const,
                label: 'Book an Event',
                onPress: () => router.push('/booking'),
              },
              {
                icon: 'musical-notes-outline' as const,
                label: 'Browse Music',
                onPress: () => router.push('/music'),
              },
              {
                icon: 'heart-outline' as const,
                label: 'Support Tiers',
                onPress: () => router.push('/support'),
              },
            ].map((action) => (
              <TouchableOpacity
                key={action.label}
                style={styles.actionItem}
                activeOpacity={0.7}
                onPress={action.onPress}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name={action.icon} size={20} color={Colors.gold} />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
                <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout */}
        <View style={styles.sectionPadded}>
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => {
              Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Sign Out', style: 'destructive', onPress: logout },
              ]);
            }}
          >
            <Ionicons name="log-out-outline" size={18} color={Colors.error} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.black,
  },
  scrollContent: {
    paddingBottom: 120,
  },

  // Login
  loginContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['3xl'],
    gap: Spacing.lg,
  },
  loginIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  loginTitle: {
    color: Colors.text,
    fontSize: FontSize['2xl'],
    fontFamily: 'Cinzel_700Bold',
  },
  loginDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },

  // Profile Header
  profileHeader: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['2xl'],
    paddingBottom: Spacing.lg,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: Spacing.lg,
  },
  avatarPlaceholder: {
    backgroundColor: Colors.goldMuted,
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    color: Colors.gold,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
  },
  profileEmail: {
    color: Colors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },

  // Sections
  sectionPadded: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: FontSize.lg,
    fontFamily: 'Cinzel_600SemiBold',
    marginBottom: Spacing.lg,
  },

  // Subscription card
  subRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  subIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.lg,
  },
  subInfo: {
    flex: 1,
  },
  subLabel: {
    color: Colors.text,
    fontSize: FontSize.md,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 4,
  },
  subStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  subStatus: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_500Medium',
    textTransform: 'capitalize',
  },
  subRenew: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    marginBottom: Spacing.sm,
  },
  subUnlocked: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.goldMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
  },
  subUnlockedText: {
    color: Colors.gold,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_600SemiBold',
  },
  subDesc: {
    color: Colors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
  },

  // Purchases
  purchaseList: {
    gap: 1,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  purchaseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    padding: Spacing.lg,
  },
  purchaseArt: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.md,
  },
  purchaseArtPlaceholder: {
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  purchaseInfo: {
    flex: 1,
  },
  purchaseTitle: {
    color: Colors.text,
    fontSize: FontSize.base,
    fontFamily: 'Inter_600SemiBold',
  },
  purchaseMeta: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },
  downloadBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expiredBadge: {
    backgroundColor: 'rgba(255,69,58,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  expiredText: {
    color: Colors.error,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
  },

  // Empty
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['4xl'],
    gap: Spacing.md,
  },
  emptyText: {
    color: Colors.textTertiary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
  },

  // Actions
  actions: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  actionLabel: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.base,
    fontFamily: 'Inter_500Medium',
  },

  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.xl,
  },
  logoutText: {
    color: Colors.error,
    fontSize: FontSize.base,
    fontFamily: 'Inter_500Medium',
  },
});

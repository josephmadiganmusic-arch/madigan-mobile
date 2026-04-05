import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as WebBrowser from 'expo-web-browser';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { fetchSubscriptionTiers, createSubscriptionCheckout } from '@/services/api';
import TierCard from '@/components/TierCard';
import GoldButton from '@/components/GoldButton';
import GlassCard from '@/components/GlassCard';
import FormField from '@/components/FormField';

export default function SupportScreen() {
  const insets = useSafeAreaInsets();
  const [selectedTierId, setSelectedTierId] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showModal, setShowModal] = useState(false);

  const { data: tiers = [], isLoading } = useQuery({
    queryKey: ['tiers'],
    queryFn: fetchSubscriptionTiers,
  });

  const sortedTiers = [...tiers].sort((a, b) => a.weeklyAmount - b.weeklyAmount);

  const checkout = useMutation({
    mutationFn: createSubscriptionCheckout,
    onSuccess: async (data) => {
      setShowModal(false);
      await WebBrowser.openBrowserAsync(data.url);
    },
    onError: () => {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    },
  });

  const handleSubscribe = (tierId: number) => {
    setSelectedTierId(tierId);
    setShowModal(true);
  };

  const handleConfirm = () => {
    if (!selectedTierId || !email.trim() || !phone.trim()) {
      Alert.alert('Required', 'Please fill in all fields.');
      return;
    }
    checkout.mutate({ tierId: selectedTierId, email: email.trim(), phone: phone.trim() });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons name="heart" size={28} color={Colors.gold} />
          </View>
          <Text style={styles.title}>Support the{'\n'}Mission</Text>
          <Text style={styles.subtitle}>
            Every tier unlocks the entire music catalog plus exclusive SMS content and updates.
          </Text>
        </View>

        {/* Catalog unlock banner */}
        <View style={styles.unlockBanner}>
          <LinearGradient
            colors={['rgba(212,168,83,0.10)', 'rgba(212,168,83,0.03)']}
            style={styles.unlockInner}
          >
            <View style={styles.unlockIcon}>
              <Ionicons name="key" size={20} color={Colors.gold} />
            </View>
            <View style={styles.unlockText}>
              <Text style={styles.unlockTitle}>All tiers include full catalog access</Text>
              <Text style={styles.unlockDesc}>
                Music, exclusive content, and SMS updates included with every tier
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Loading */}
        {isLoading ? (
          <View style={styles.loading}>
            {[1, 2, 3].map((i) => (
              <View key={i} style={styles.skeleton} />
            ))}
          </View>
        ) : (
          <View style={styles.tiers}>
            {sortedTiers.map((tier) => (
              <TierCard
                key={tier.id}
                tier={tier}
                onSubscribe={() => handleSubscribe(tier.id)}
              />
            ))}
          </View>
        )}

        {/* FAQ-style note */}
        <View style={styles.noteSection}>
          <Text style={styles.noteTitle}>Frequently Asked</Text>
          {[
            { q: 'How is billing handled?', a: 'Subscriptions are billed weekly through Stripe.' },
            { q: 'Can I cancel anytime?', a: 'Yes, cancel with one tap. No questions asked.' },
            {
              q: 'What do I get?',
              a: 'Full music catalog, exclusive SMS drops, behind-the-scenes content, and direct artist support.',
            },
          ].map((item, i) => (
            <View key={i} style={styles.noteItem}>
              <Text style={styles.noteQ}>{item.q}</Text>
              <Text style={styles.noteA}>{item.a}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Subscribe Modal */}
      <Modal visible={showModal} animationType="slide" transparent>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContainer}>
            <GlassCard gold>
              <Text style={styles.modalTitle}>Complete Signup</Text>
              <Text style={styles.modalDesc}>
                You'll be redirected to Stripe for secure payment.
              </Text>

              <FormField
                label="Email"
                placeholder="your@email.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <FormField
                label="Phone Number"
                placeholder="(555) 123-4567"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />

              <Text style={styles.modalNote}>
                We'll use your phone for exclusive SMS content updates.
              </Text>

              <View style={styles.modalActions}>
                <GoldButton
                  title="Cancel"
                  variant="ghost"
                  onPress={() => setShowModal(false)}
                />
                <GoldButton
                  title="Continue"
                  onPress={handleConfirm}
                  loading={checkout.isPending}
                />
              </View>
            </GlassCard>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  scrollContent: {
    paddingBottom: 120,
  },

  // Header
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['2xl'],
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize['3xl'],
    fontFamily: 'Cinzel_700Bold',
    textAlign: 'center',
    lineHeight: 42,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 22,
    maxWidth: 320,
  },

  // Unlock banner
  unlockBanner: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing['2xl'],
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.goldBorder,
  },
  unlockInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  unlockIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  unlockText: {
    flex: 1,
  },
  unlockTitle: {
    color: Colors.text,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 2,
  },
  unlockDesc: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
  },

  // Tiers
  tiers: {
    paddingHorizontal: Spacing.xl,
  },
  loading: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.lg,
  },
  skeleton: {
    height: 260,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  // FAQ Notes
  noteSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['3xl'],
  },
  noteTitle: {
    color: Colors.text,
    fontSize: FontSize.lg,
    fontFamily: 'Cinzel_600SemiBold',
    marginBottom: Spacing.xl,
  },
  noteItem: {
    marginBottom: Spacing.xl,
    paddingBottom: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  noteQ: {
    color: Colors.text,
    fontSize: FontSize.base,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 6,
  },
  noteA: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['4xl'],
  },
  modalTitle: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
    marginBottom: Spacing.sm,
  },
  modalDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    marginBottom: Spacing.xl,
  },
  modalNote: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    marginBottom: Spacing.xl,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.md,
  },
});

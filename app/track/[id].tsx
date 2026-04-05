import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery, useMutation } from '@tanstack/react-query';
import * as WebBrowser from 'expo-web-browser';
import * as Haptics from 'expo-haptics';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import {
  fetchMusicProduct,
  createPurchaseCheckout,
  formatCurrency,
  imageUrl,
} from '@/services/api';
import { useAudio } from '@/context/AudioContext';
import GoldButton from '@/components/GoldButton';
import FormField from '@/components/FormField';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ART_SIZE = SCREEN_WIDTH;

export default function TrackDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { currentTrack, isPlaying, progress, play, pause } = useAudio();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: ['music', id],
    queryFn: () => fetchMusicProduct(Number(id)),
    enabled: !!id,
  });

  const checkout = useMutation({
    mutationFn: createPurchaseCheckout,
    onSuccess: async (data) => {
      setShowCheckout(false);
      await WebBrowser.openBrowserAsync(data.url);
    },
    onError: () => {
      Alert.alert('Error', 'Something went wrong with checkout.');
    },
  });

  const isCurrentTrack = currentTrack?.id === product?.id;

  const handlePreview = async () => {
    if (!product) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isCurrentTrack && isPlaying) {
      await pause();
    } else {
      await play(product);
    }
  };

  const handlePurchase = () => {
    if (!product) return;
    if (!email.trim() || !phone.trim()) {
      Alert.alert('Required', 'Please enter your email and phone number.');
      return;
    }
    const amountCents = customAmount
      ? Math.round(parseFloat(customAmount) * 100)
      : undefined;
    if (amountCents && amountCents < product.minPrice) {
      Alert.alert('Minimum Price', `Minimum is ${formatCurrency(product.minPrice)}`);
      return;
    }
    checkout.mutate({
      productId: product.id,
      email: email.trim(),
      phone: phone.trim(),
      customAmount: amountCents,
    });
  };

  if (isLoading || !product) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingSkeleton} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Album Art */}
        <View style={styles.artSection}>
          {product.coverArtUrl ? (
            <Image
              source={{ uri: imageUrl(product.coverArtUrl) }}
              style={styles.art}
              contentFit="cover"
              transition={400}
            />
          ) : (
            <View style={[styles.art, styles.artPlaceholder]}>
              <Ionicons name="musical-notes" size={64} color={Colors.textMuted} />
            </View>
          )}
          <LinearGradient
            colors={['transparent', Colors.black]}
            style={styles.artGradient}
          />

          {/* Close button */}
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <View style={styles.closeBtnInner}>
              <Ionicons name="chevron-down" size={24} color={Colors.text} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Track Info */}
        <View style={styles.infoSection}>
          <Text style={styles.title}>{product.title}</Text>
          {product.subtitle ? (
            <Text style={styles.subtitle}>{product.subtitle}</Text>
          ) : null}
          <Text style={styles.artist}>Madigan</Text>
        </View>

        {/* Preview Player */}
        {product.audioPreviewUrl && (
          <View style={styles.playerSection}>
            <View style={styles.playerBar}>
              <View style={[styles.playerProgress, { width: `${(isCurrentTrack ? progress : 0) * 100}%` }]} />
            </View>
            <View style={styles.playerControls}>
              <Text style={styles.playerTime}>
                {isCurrentTrack ? `${Math.floor(progress * 30)}s` : '0s'}
              </Text>
              <TouchableOpacity
                style={styles.playButton}
                onPress={handlePreview}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[...Colors.gradientGold]}
                  style={styles.playButtonGradient}
                >
                  <Ionicons
                    name={isCurrentTrack && isPlaying ? 'pause' : 'play'}
                    size={28}
                    color={Colors.black}
                    style={!isPlaying || !isCurrentTrack ? { marginLeft: 3 } : undefined}
                  />
                </LinearGradient>
              </TouchableOpacity>
              <Text style={styles.playerTime}>30s</Text>
            </View>
            <Text style={styles.previewLabel}>30-Second Preview</Text>
          </View>
        )}

        {/* Purchase Section */}
        <View style={styles.purchaseSection}>
          <View style={styles.priceHeader}>
            <Text style={styles.priceLabel}>Pay What You Want</Text>
            <Text style={styles.priceMin}>
              Min {formatCurrency(product.minPrice)}
            </Text>
          </View>

          {!showCheckout ? (
            <GoldButton
              title={`Get Track \u00B7 ${product.priceDisplay}`}
              onPress={() => setShowCheckout(true)}
              fullWidth
              size="lg"
              icon={<Ionicons name="bag" size={18} color={Colors.black} />}
            />
          ) : (
            <View style={styles.checkoutForm}>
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
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>Custom Amount (optional)</Text>
                <View style={styles.amountInput}>
                  <Text style={styles.amountDollar}>$</Text>
                  <TextInput
                    style={styles.amountField}
                    placeholder={(product.minPrice / 100).toFixed(2)}
                    placeholderTextColor={Colors.textMuted}
                    value={customAmount}
                    onChangeText={setCustomAmount}
                    keyboardType="decimal-pad"
                    selectionColor={Colors.gold}
                  />
                </View>
              </View>

              <Text style={styles.securityNote}>
                <Ionicons name="lock-closed" size={12} color={Colors.textTertiary} />{' '}
                Secure checkout via Stripe. You'll receive permanent access to the high-quality
                audio file.
              </Text>

              <View style={styles.checkoutActions}>
                <GoldButton
                  title="Cancel"
                  variant="ghost"
                  onPress={() => setShowCheckout(false)}
                />
                <GoldButton
                  title="Proceed to Checkout"
                  onPress={handlePurchase}
                  loading={checkout.isPending}
                  size="md"
                />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  scrollContent: {
    paddingBottom: Spacing['5xl'],
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  loadingSkeleton: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
    backgroundColor: Colors.card,
  },

  // Art
  artSection: {
    position: 'relative',
  },
  art: {
    width: ART_SIZE,
    height: ART_SIZE * 0.85,
  },
  artPlaceholder: {
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  closeBtn: {
    position: 'absolute',
    top: 56,
    left: Spacing.xl,
    zIndex: 10,
  },
  closeBtnInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Info
  infoSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize['2xl'],
    fontFamily: 'Cinzel_700Bold',
    marginBottom: 4,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    marginBottom: 4,
  },
  artist: {
    color: Colors.gold,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
  },

  // Player
  playerSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['3xl'],
    alignItems: 'center',
  },
  playerBar: {
    width: '100%',
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
  },
  playerProgress: {
    height: 4,
    backgroundColor: Colors.gold,
    borderRadius: 2,
  },
  playerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing['3xl'],
    marginBottom: Spacing.md,
  },
  playerTime: {
    color: Colors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_500Medium',
    width: 40,
    textAlign: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  playButtonGradient: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewLabel: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 0.5,
  },

  // Purchase
  purchaseSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['4xl'],
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: Spacing.xl,
  },
  priceLabel: {
    color: Colors.text,
    fontSize: FontSize.lg,
    fontFamily: 'Cinzel_600SemiBold',
  },
  priceMin: {
    color: Colors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
  },

  // Checkout form
  checkoutForm: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  amountRow: {
    marginBottom: Spacing.xl,
  },
  amountLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_500Medium',
    marginBottom: 6,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    height: 48,
  },
  amountDollar: {
    color: Colors.gold,
    fontSize: FontSize.lg,
    fontFamily: 'Inter_600SemiBold',
    marginRight: 4,
  },
  amountField: {
    flex: 1,
    color: Colors.text,
    fontSize: FontSize.lg,
    fontFamily: 'Inter_500Medium',
  },
  securityNote: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
    marginBottom: Spacing.xl,
  },
  checkoutActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.md,
  },
});

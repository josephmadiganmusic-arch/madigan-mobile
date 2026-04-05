import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, FontSize, Spacing } from '@/constants/Colors';
import type { MusicProduct } from '@/types';
import { formatCurrency, imageUrl } from '@/services/api';
import { useAudio } from '@/context/AudioContext';

const CARD_WIDTH = (Dimensions.get('window').width - Spacing.xl * 2 - Spacing.md) / 2;

interface MusicCardProps {
  product: MusicProduct;
  onPress: () => void;
  variant?: 'grid' | 'carousel';
}

export default function MusicCard({ product, onPress, variant = 'grid' }: MusicCardProps) {
  const { currentTrack, isPlaying, play, pause, progress } = useAudio();
  const isCurrentTrack = currentTrack?.id === product.id;
  const width = variant === 'carousel' ? 200 : CARD_WIDTH;

  const handlePreview = async () => {
    if (isCurrentTrack && isPlaying) {
      await pause();
    } else {
      await play(product);
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.container, { width }]}
    >
      {/* Album Art */}
      <View style={[styles.artContainer, { width, height: width }]}>
        {product.coverArtUrl ? (
          <Image
            source={{ uri: imageUrl(product.coverArtUrl) }}
            style={styles.art}
            contentFit="cover"
            transition={300}
          />
        ) : (
          <View style={styles.artPlaceholder}>
            <Ionicons name="musical-notes" size={40} color={Colors.textTertiary} />
          </View>
        )}

        {/* Gradient overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.artOverlay}
        />

        {/* Play button */}
        {product.audioPreviewUrl && (
          <TouchableOpacity
            onPress={handlePreview}
            style={styles.playButton}
            activeOpacity={0.8}
          >
            {isCurrentTrack && isPlaying ? (
              <View style={styles.playInner}>
                {/* Progress ring */}
                <View style={[styles.progressRing, { opacity: 0.3 }]} />
                <Ionicons name="pause" size={16} color={Colors.black} />
              </View>
            ) : (
              <View style={styles.playInner}>
                <Ionicons name="play" size={16} color={Colors.black} style={{ marginLeft: 2 }} />
              </View>
            )}
          </TouchableOpacity>
        )}

        {/* NEW badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>NEW</Text>
        </View>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        {product.subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {product.subtitle}
          </Text>
        ) : null}
        <Text style={styles.price}>
          From {formatCurrency(product.minPrice)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  artContainer: {
    position: 'relative',
    backgroundColor: Colors.surface,
  },
  art: {
    width: '100%',
    height: '100%',
  },
  artPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  artOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  playButton: {
    position: 'absolute',
    bottom: Spacing.sm,
    right: Spacing.sm,
  },
  playInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressRing: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.gold,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: Colors.black,
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1,
  },
  info: {
    padding: Spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize.base,
    fontFamily: 'Cinzel_600SemiBold',
    marginBottom: 2,
  },
  subtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    marginBottom: 6,
  },
  price: {
    color: Colors.gold,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
  },
});

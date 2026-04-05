import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { useAudio } from '@/context/AudioContext';
import { imageUrl } from '@/services/api';

export default function MiniPlayer() {
  const { currentTrack, isPlaying, progress, play, pause, stop } = useAudio();

  if (!currentTrack) return null;

  return (
    <View style={styles.wrapper}>
      <BlurView intensity={60} tint="dark" style={styles.container}>
        {/* Progress bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>

        <View style={styles.content}>
          {/* Art */}
          {currentTrack.coverArtUrl ? (
            <Image
              source={{ uri: imageUrl(currentTrack.coverArtUrl) }}
              style={styles.art}
              contentFit="cover"
            />
          ) : (
            <View style={[styles.art, styles.artPlaceholder]}>
              <Ionicons name="musical-notes" size={16} color={Colors.textTertiary} />
            </View>
          )}

          {/* Track info */}
          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={1}>
              {currentTrack.title}
            </Text>
            <Text style={styles.subtitle}>30s Preview</Text>
          </View>

          {/* Controls */}
          <TouchableOpacity
            onPress={() => (isPlaying ? pause() : play(currentTrack))}
            style={styles.playBtn}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={20}
              color={Colors.text}
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={stop} style={styles.closeBtn} activeOpacity={0.7}>
            <Ionicons name="close" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 90,
    left: Spacing.md,
    right: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  container: {
    overflow: 'hidden',
  },
  progressBar: {
    height: 2,
    backgroundColor: Colors.border,
  },
  progressFill: {
    height: 2,
    backgroundColor: Colors.gold,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  art: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.md,
  },
  artPlaceholder: {
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginRight: Spacing.md,
  },
  title: {
    color: Colors.text,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
  },
  subtitle: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  closeBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

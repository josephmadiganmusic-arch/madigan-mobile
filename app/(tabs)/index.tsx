import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { fetchMusicProducts, fetchSiteContent, imageUrl } from '@/services/api';
import MusicCard from '@/components/MusicCard';
import SectionHeader from '@/components/SectionHeader';
import GoldButton from '@/components/GoldButton';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const QUICK_LINKS = [
  { icon: 'musical-notes' as const, label: 'Music', route: '/music' },
  { icon: 'heart' as const, label: 'Support', route: '/support' },
  { icon: 'person' as const, label: 'About', scroll: 'about' },
  { icon: 'calendar' as const, label: 'Book', route: '/booking' },
];

const FEATURES = [
  {
    icon: 'hand-left' as const,
    title: 'Direct Support',
    desc: 'Every dollar goes directly to the artist and ministry',
  },
  {
    icon: 'lock-open' as const,
    title: 'Exclusive Content',
    desc: 'SMS updates, behind-the-scenes, unreleased audio',
  },
  {
    icon: 'people' as const,
    title: 'Community Driven',
    desc: 'Join a community rooted in faith and music',
  },
  {
    icon: 'mic' as const,
    title: 'Book Live Events',
    desc: 'Churches, conferences, festivals, outreach events',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { data: products = [] } = useQuery({
    queryKey: ['music'],
    queryFn: fetchMusicProducts,
  });

  const { data: content } = useQuery({
    queryKey: ['siteContent'],
    queryFn: fetchSiteContent,
  });

  const heroHeadline = content?.heroHeadline || 'Music with a Message';
  const heroSub = content?.heroSubheadline || 'Faith with a Voice';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* ─── HERO ─── */}
      <View style={styles.hero}>
        <Image
          source={require('@/assets/hero-placeholder.png')}
          style={styles.heroImage}
          contentFit="cover"
        />
        <LinearGradient
          colors={[...Colors.gradientHero]}
          locations={[0, 0.3, 0.7, 1]}
          style={styles.heroGradient}
        />
        <View style={[styles.heroContent, { paddingTop: insets.top + 60 }]}>
          <Text style={styles.heroEyebrow}>MADIGAN</Text>
          <Text style={styles.heroTitle}>{heroHeadline}</Text>
          <Text style={styles.heroSubtitle}>{heroSub}</Text>

          <View style={styles.heroCTAs}>
            <GoldButton
              title="Listen Now"
              onPress={() => router.push('/music')}
              size="lg"
              icon={<Ionicons name="play" size={18} color={Colors.black} />}
            />
            <GoldButton
              title="Become a Supporter"
              onPress={() => router.push('/support')}
              variant="outline"
              size="lg"
            />
          </View>
        </View>
      </View>

      {/* ─── QUICK LINKS ─── */}
      <View style={styles.quickLinks}>
        {QUICK_LINKS.map((link) => (
          <TouchableOpacity
            key={link.label}
            style={styles.quickLink}
            activeOpacity={0.7}
            onPress={() => {
              if (link.route) router.push(link.route as any);
            }}
          >
            <View style={styles.quickLinkIcon}>
              <Ionicons name={link.icon} size={22} color={Colors.gold} />
            </View>
            <Text style={styles.quickLinkLabel}>{link.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ─── FEATURED RELEASES ─── */}
      <View style={styles.section}>
        <SectionHeader
          title="Exclusive Releases"
          subtitle="Available here only"
          actionLabel="See All"
          onAction={() => router.push('/music')}
        />
        <FlatList
          data={products.slice(0, 6)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: Spacing.xl }}
          ItemSeparatorComponent={() => <View style={{ width: Spacing.md }} />}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <MusicCard
              product={item}
              variant="carousel"
              onPress={() => router.push(`/track/${item.id}`)}
            />
          )}
        />
      </View>

      {/* ─── THE MADIGAN DIFFERENCE ─── */}
      <View style={styles.section}>
        <SectionHeader title="The Madigan Difference" />
        <View style={styles.featureGrid}>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureCard}>
              <View style={styles.featureIcon}>
                <Ionicons name={f.icon} size={24} color={Colors.gold} />
              </View>
              <Text style={styles.featureTitle}>{f.title}</Text>
              <Text style={styles.featureDesc}>{f.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ─── SUPPORT CTA BANNER ─── */}
      <View style={styles.ctaBanner}>
        <LinearGradient
          colors={['rgba(212,168,83,0.08)', 'rgba(212,168,83,0.02)']}
          style={styles.ctaBannerInner}
        >
          <View style={styles.ctaBannerIcon}>
            <Ionicons name="key" size={24} color={Colors.gold} />
          </View>
          <Text style={styles.ctaBannerTitle}>Unlock Everything</Text>
          <Text style={styles.ctaBannerDesc}>
            Every support tier includes full catalog access plus exclusive SMS content and updates.
          </Text>
          <GoldButton
            title="View Support Tiers"
            onPress={() => router.push('/support')}
            size="md"
          />
        </LinearGradient>
      </View>

      {/* ─── ABOUT ─── */}
      <View style={styles.section}>
        <SectionHeader title="About Madigan" />
        <View style={styles.aboutCard}>
          <Image
            source={require('@/assets/hero-placeholder.png')}
            style={styles.aboutImage}
            contentFit="cover"
          />
          <View style={styles.aboutContent}>
            <Text style={styles.aboutBio}>
              {content?.aboutBio ||
                'Madigan is a Christian hip-hop artist and speaker whose music carries a message of redemption, testimony, and the transforming power of God.'}
            </Text>
            <View style={styles.aboutChecks}>
              {['Faith-driven artistry', 'Authentic storytelling', 'Community focused'].map(
                (item) => (
                  <View key={item} style={styles.aboutCheckRow}>
                    <Ionicons name="checkmark-circle" size={18} color={Colors.gold} />
                    <Text style={styles.aboutCheckText}>{item}</Text>
                  </View>
                )
              )}
            </View>
          </View>
        </View>
      </View>

      {/* ─── MISSION QUOTE ─── */}
      <View style={styles.missionSection}>
        <View style={styles.missionQuoteMark}>
          <Ionicons name="chatbubble-ellipses" size={32} color={Colors.goldDark} />
        </View>
        <Text style={styles.missionText}>
          {content?.aboutMission ||
            "Music is more than sound — it's a weapon for truth, a bridge for connection, and a voice for the voiceless."}
        </Text>
        <Text style={styles.missionAuthor}>— Madigan</Text>
      </View>

      {/* ─── SOCIAL LINKS ─── */}
      <View style={styles.socialSection}>
        <Text style={styles.socialTitle}>Connect</Text>
        <View style={styles.socialIcons}>
          {content?.instagramUrl ? (
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => Linking.openURL(content.instagramUrl)}
            >
              <Ionicons name="logo-instagram" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
          {content?.youtubeUrl ? (
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => Linking.openURL(content.youtubeUrl)}
            >
              <Ionicons name="logo-youtube" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
          {content?.spotifyUrl ? (
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => Linking.openURL(content.spotifyUrl)}
            >
              <Ionicons name="musical-note" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
          {content?.tiktokUrl ? (
            <TouchableOpacity
              style={styles.socialIcon}
              onPress={() => Linking.openURL(content.tiktokUrl)}
            >
              <Ionicons name="logo-tiktok" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* ─── FOOTER ─── */}
      <View style={styles.footer}>
        <Text style={styles.footerBrand}>MADIGAN</Text>
        <Text style={styles.footerCopy}>
          {'\u00A9'} {new Date().getFullYear()} Madigan. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  // Hero
  hero: {
    height: SCREEN_HEIGHT * 0.75,
    position: 'relative',
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  heroGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['4xl'],
  },
  heroEyebrow: {
    color: Colors.gold,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 6,
    marginBottom: Spacing.md,
  },
  heroTitle: {
    color: Colors.text,
    fontSize: FontSize.hero,
    fontFamily: 'Cinzel_700Bold',
    lineHeight: 58,
    marginBottom: Spacing.md,
  },
  heroSubtitle: {
    color: Colors.textSecondary,
    fontSize: FontSize.md,
    fontFamily: 'Inter_400Regular',
    marginBottom: Spacing['3xl'],
    lineHeight: 24,
  },
  heroCTAs: {
    gap: Spacing.md,
  },

  // Quick Links
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing['3xl'],
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  quickLink: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  quickLinkIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.goldBorder,
  },
  quickLinkLabel: {
    color: Colors.textSecondary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.5,
  },

  // Sections
  section: {
    paddingTop: Spacing['4xl'],
  },

  // Features
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  featureCard: {
    width: (SCREEN_WIDTH - Spacing.xl * 2 - Spacing.md) / 2,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  featureTitle: {
    color: Colors.text,
    fontSize: FontSize.base,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 4,
  },
  featureDesc: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },

  // CTA Banner
  ctaBanner: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing['4xl'],
  },
  ctaBannerInner: {
    borderRadius: BorderRadius.xl,
    padding: Spacing['3xl'],
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.goldBorder,
  },
  ctaBannerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  ctaBannerTitle: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
    marginBottom: Spacing.sm,
  },
  ctaBannerDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Spacing.xl,
    maxWidth: 300,
  },

  // About
  aboutCard: {
    marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  aboutImage: {
    width: '100%',
    height: 220,
  },
  aboutContent: {
    padding: Spacing.xl,
  },
  aboutBio: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  aboutChecks: {
    gap: Spacing.md,
  },
  aboutCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  aboutCheckText: {
    color: Colors.text,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_500Medium',
  },

  // Mission
  missionSection: {
    paddingHorizontal: Spacing['3xl'],
    paddingVertical: Spacing['5xl'],
    alignItems: 'center',
  },
  missionQuoteMark: {
    marginBottom: Spacing.lg,
    opacity: 0.5,
  },
  missionText: {
    color: Colors.text,
    fontSize: FontSize.lg,
    fontFamily: 'Cinzel_400Regular',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: Spacing.lg,
  },
  missionAuthor: {
    color: Colors.gold,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
  },

  // Social
  socialSection: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginHorizontal: Spacing.xl,
  },
  socialTitle: {
    color: Colors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: Spacing.lg,
  },
  socialIcons: {
    flexDirection: 'row',
    gap: Spacing.xl,
  },
  socialIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing['3xl'],
    paddingBottom: Spacing['4xl'],
  },
  footerBrand: {
    color: Colors.textMuted,
    fontSize: FontSize.sm,
    fontFamily: 'Cinzel_700Bold',
    letterSpacing: 4,
    marginBottom: Spacing.sm,
  },
  footerCopy: {
    color: Colors.textMuted,
    fontSize: FontSize.xs,
    fontFamily: 'Inter_400Regular',
  },
});

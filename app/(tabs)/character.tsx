/**
 * Orbis Character Screen
 * Character profile and customization.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius, shadows } from '../../src/theme/spacing';
import { characters, getCharacter } from '../../src/data/characters';
import { getLocation } from '../../src/data/locations';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useProgressStore } from '../../src/stores/useProgressStore';
import { getLevelFromXP, levelTitles } from '../../src/data/milestones';
import { CharacterId } from '../../src/types';

const { width } = Dimensions.get('window');

export default function CharacterScreen() {
  const { user, setUser } = useAuthStore();
  const { worldXp } = useProgressStore();
  const fadeIn = useRef(new Animated.Value(0)).current;

  const currentCharacter = getCharacter(user?.characterId || 'quiet-archivist');
  const level = getLevelFromXP(worldXp);
  const title = levelTitles[level] || 'Wanderer';
  const favLocation = currentCharacter
    ? getLocation(currentCharacter.favoriteLocation)
    : null;

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const handleChangeCharacter = (id: CharacterId) => {
    if (user) {
      setUser({ ...user, characterId: id });
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#060D1A', '#0B1628', '#0F1E38']}
        style={StyleSheet.absoluteFillObject}
      />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeIn }}>
          {/* Character Card */}
          <View style={styles.profileCard}>
            <LinearGradient
              colors={[
                (currentCharacter?.colorAccent || colors.twilightPurple) + '20',
                'rgba(20, 34, 64, 0.8)',
              ]}
              style={styles.profileGradient}
            >
              <Text style={styles.profileEmoji}>{currentCharacter?.emoji || '🧙'}</Text>
              <Text style={styles.profileName}>
                {currentCharacter?.name || 'Wanderer'}
              </Text>
              <Text style={styles.profileTitle}>{currentCharacter?.title || ''}</Text>

              <View style={styles.profileDivider} />

              <Text style={styles.profileDesc}>
                {currentCharacter?.description || ''}
              </Text>

              <View style={styles.profileMeta}>
                <View style={styles.profileMetaItem}>
                  <Text style={styles.profileMetaLabel}>Level</Text>
                  <Text style={styles.profileMetaValue}>{level}</Text>
                </View>
                <View style={styles.profileMetaItem}>
                  <Text style={styles.profileMetaLabel}>Title</Text>
                  <Text style={styles.profileMetaValue}>{title}</Text>
                </View>
                <View style={styles.profileMetaItem}>
                  <Text style={styles.profileMetaLabel}>Home</Text>
                  <Text style={styles.profileMetaValue} numberOfLines={1}>
                    {favLocation?.name || '—'}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Personality */}
          <View style={styles.personalityCard}>
            <Text style={styles.personalityLabel}>✦ Personality</Text>
            <Text style={styles.personalityText}>
              {currentCharacter?.personality || ''}
            </Text>
          </View>

          {/* Character Gallery */}
          <Text style={styles.sectionTitle}>All Archetypes</Text>
          <Text style={styles.sectionSubtitle}>
            Tap to change your archetype
          </Text>

          <View style={styles.characterGrid}>
            {characters.map((char) => {
              const isActive = user?.characterId === char.id;
              return (
                <TouchableOpacity
                  key={char.id}
                  style={[styles.charCard, isActive && styles.charCardActive]}
                  onPress={() => handleChangeCharacter(char.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.charEmoji}>{char.emoji}</Text>
                  <Text style={styles.charName} numberOfLines={1}>
                    {char.name}
                  </Text>
                  <Text style={styles.charTitle} numberOfLines={1}>
                    {char.title}
                  </Text>
                  {isActive && (
                    <View style={styles.activeBadge}>
                      <Text style={styles.activeBadgeText}>Active</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.bottomPadding} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingTop: 60, paddingHorizontal: spacing.xl },

  profileCard: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.lg,
  },
  profileGradient: {
    padding: spacing['2xl'],
    alignItems: 'center',
  },
  profileEmoji: { fontSize: 64, marginBottom: spacing.md },
  profileName: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['3xl'],
    color: colors.starlight,
    textAlign: 'center',
  },
  profileTitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.lanternGlow,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: spacing.xs,
  },
  profileDivider: {
    width: 50,
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.lg,
  },
  profileDesc: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.base,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fontSizes.base * 1.6,
  },
  profileMeta: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginTop: spacing.xl,
  },
  profileMetaItem: { alignItems: 'center', gap: 4, flex: 1 },
  profileMetaLabel: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  profileMetaValue: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.starlight,
  },

  personalityCard: {
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  personalityLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.lanternGlow,
    letterSpacing: 1,
  },
  personalityText: {
    fontFamily: fontFamilies.body,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    lineHeight: fontSizes.md * 1.5,
  },

  sectionTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.xl,
    color: colors.starlight,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },

  characterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  charCard: {
    width: (width - spacing.xl * 2 - spacing.md) / 2,
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  charCardActive: {
    borderColor: colors.borderGlow,
    backgroundColor: 'rgba(244, 168, 54, 0.08)',
  },
  charEmoji: { fontSize: 36 },
  charName: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.starlight,
    textAlign: 'center',
  },
  charTitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'center',
  },
  activeBadge: {
    backgroundColor: 'rgba(244, 168, 54, 0.2)',
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.xs,
  },
  activeBadgeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.xs - 1,
    color: colors.lanternWarm,
    letterSpacing: 0.5,
  },

  bottomPadding: { height: 120 },
});

/**
 * Orbis Journal Screen
 * Progress tracking with atmospheric presentation.
 */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius } from '../../src/theme/spacing';
import { useProgressStore } from '../../src/stores/useProgressStore';
import { useWorldStore } from '../../src/stores/useWorldStore';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { locations } from '../../src/data/locations';
import { getXPProgress, getLevelFromXP, levelTitles } from '../../src/data/milestones';

const { width } = Dimensions.get('window');

export default function JournalScreen() {
  const { user } = useAuthStore();
  const { worldXp, githubStats, leetcodeStats, isGithubConnected } = useProgressStore();
  const { worldState } = useWorldStore();
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const xpProgress = getXPProgress(worldXp);
  const level = getLevelFromXP(worldXp);
  const title = levelTitles[level] || 'Wanderer';
  const unlockedCount = worldState?.unlockedLocations?.length || 1;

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
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Journal</Text>
            <Text style={styles.headerSubtitle}>Your journey, chronicled in starlight</Text>
          </View>

          {/* Level Card */}
          <View style={styles.card}>
            <LinearGradient
              colors={['rgba(244, 168, 54, 0.12)', 'rgba(20, 34, 64, 0.8)']}
              style={styles.cardGradient}
            >
              <View style={styles.levelHeader}>
                <Text style={styles.levelEmoji}>✦</Text>
                <View>
                  <Text style={styles.levelTitle}>{title}</Text>
                  <Text style={styles.levelSubtitle}>Level {level}</Text>
                </View>
                <Text style={styles.xpTotal}>{worldXp} XP</Text>
              </View>
              <View style={styles.progressBar}>
                <LinearGradient
                  colors={[colors.lanternWarm, colors.lanternGlow]}
                  style={[styles.progressFill, { width: `${xpProgress.progress * 100}%` as any }]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
              </View>
              <Text style={styles.progressText}>
                {worldXp - xpProgress.current} / {xpProgress.next - xpProgress.current} XP to next level
              </Text>
            </LinearGradient>
          </View>

          {/* Stats Grid */}
          <Text style={styles.sectionTitle}>World Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🗺️</Text>
              <Text style={styles.statValue}>{unlockedCount}</Text>
              <Text style={styles.statLabel}>Locations</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>📝</Text>
              <Text style={styles.statValue}>{githubStats?.totalCommits || 0}</Text>
              <Text style={styles.statLabel}>Commits</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>⚔️</Text>
              <Text style={styles.statValue}>{leetcodeStats?.totalSolved || 0}</Text>
              <Text style={styles.statLabel}>Problems</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🔥</Text>
              <Text style={styles.statValue}>{githubStats?.currentStreak || 0}</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
          </View>

          {/* Connections */}
          <Text style={styles.sectionTitle}>Connections</Text>
          <View style={styles.connectionCard}>
            <View style={styles.connectionRow}>
              <Text style={styles.connectionIcon}>⚡</Text>
              <View style={styles.connectionInfo}>
                <Text style={styles.connectionName}>GitHub</Text>
                <Text style={styles.connectionStatus}>
                  {isGithubConnected ? 'Connected' : 'Not connected yet'}
                </Text>
              </View>
              <View
                style={[
                  styles.connectionBadge,
                  isGithubConnected && styles.connectionBadgeActive,
                ]}
              >
                <Text style={styles.connectionBadgeText}>
                  {isGithubConnected ? '✓' : '→'}
                </Text>
              </View>
            </View>
          </View>

          {/* Discovered Locations */}
          <Text style={styles.sectionTitle}>Discovered Locations</Text>
          {locations
            .filter((loc) => worldState?.unlockedLocations?.includes(loc.id))
            .map((loc) => (
              <View key={loc.id} style={styles.locationEntry}>
                <Text style={styles.locationEntryEmoji}>
                  {loc.unlockRequirement.icon}
                </Text>
                <View style={styles.locationEntryInfo}>
                  <Text style={styles.locationEntryName}>{loc.name}</Text>
                  <Text style={styles.locationEntryDesc} numberOfLines={1}>
                    {loc.description}
                  </Text>
                </View>
              </View>
            ))}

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

  header: { marginBottom: spacing['2xl'] },
  headerTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['4xl'],
    color: colors.starlight,
  },
  headerSubtitle: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  card: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(244, 168, 54, 0.15)',
    marginBottom: spacing.xl,
  },
  cardGradient: { padding: spacing.xl },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  levelEmoji: { fontSize: 32, color: colors.lanternGlow },
  levelTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.xl,
    color: colors.starlight,
  },
  levelSubtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  xpTotal: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.lg,
    color: colors.lanternGlow,
    marginLeft: 'auto',
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(232, 220, 200, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },

  sectionTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.xl,
    color: colors.starlight,
    marginBottom: spacing.base,
    marginTop: spacing.lg,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  statCard: {
    width: (width - spacing.xl * 2 - spacing.md) / 2,
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statEmoji: { fontSize: 24 },
  statValue: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['2xl'],
    color: colors.starlight,
  },
  statLabel: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  connectionCard: {
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  connectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  connectionIcon: { fontSize: 24 },
  connectionInfo: { flex: 1 },
  connectionName: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.starlight,
  },
  connectionStatus: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
  },
  connectionBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectionBadgeActive: { backgroundColor: 'rgba(76, 175, 80, 0.2)' },
  connectionBadgeText: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  locationEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  locationEntryEmoji: { fontSize: 28 },
  locationEntryInfo: { flex: 1 },
  locationEntryName: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.md,
    color: colors.starlight,
  },
  locationEntryDesc: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },

  bottomPadding: { height: 120 },
});

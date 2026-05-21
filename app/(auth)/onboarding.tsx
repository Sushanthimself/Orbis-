/**
 * Orbis Onboarding Screen
 * Cinematic character selection and world introduction.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  ScrollView,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius, shadows } from '../../src/theme/spacing';
import { characters } from '../../src/data/characters';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useWorldStore } from '../../src/stores/useWorldStore';
import { CharacterId } from '../../src/types';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.7;
const CARD_HEIGHT = height * 0.45;

type OnboardingStep = 'welcome' | 'character' | 'ready';

export default function OnboardingScreen() {
  const router = useRouter();
  const { user, setUser, setOnboardingComplete } = useAuthStore();
  const { setWorldState } = useWorldStore();
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId>('quiet-archivist');

  // Animations
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;
  const contentFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideUp, { toValue: 0, duration: 1000, useNativeDriver: true }),
    ]).start(() => {
      Animated.timing(contentFade, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    });
  }, []);

  const transitionTo = (nextStep: OnboardingStep) => {
    Animated.timing(contentFade, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
      setStep(nextStep);
      Animated.timing(contentFade, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    });
  };

  const handleComplete = () => {
    if (user) {
      setUser({ ...user, characterId: selectedCharacter });
    }
    setWorldState({
      id: 'world-1',
      userId: user?.id || 'demo',
      unlockedLocations: ['sleeping-dragon-lecture-hall'],
      activeLocation: 'sleeping-dragon-lecture-hall',
      fogRevealed: { 'sleeping-dragon-lecture-hall': true },
      dayNightCycle: 'night',
      weather: 'fireflies',
    });
    setOnboardingComplete(true);
    router.replace('/(tabs)/world');
  };

  const renderWelcome = () => (
    <View style={styles.stepContainer}>
      <View style={styles.welcomeContent}>
        <Text style={styles.welcomeEmoji}>🌙</Text>
        <Text style={styles.welcomeTitle}>Welcome, Wanderer</Text>
        <Text style={styles.welcomeSubtitle}>
          A world awaits — one that grows{'\n'}with your real learning journey.
        </Text>
        <View style={styles.welcomeLoreBox}>
          <Text style={styles.loreDivider}>✦ ✦ ✦</Text>
          <Text style={styles.welcomeLore}>
            Every commit you make builds a structure.{'\n'}
            Every problem you solve reveals a path.{'\n'}
            Every streak you maintain restores an ancient land.
          </Text>
          <Text style={styles.loreDivider}>✦ ✦ ✦</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => transitionTo('character')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.surfaceLight, colors.surface]}
          style={styles.nextButtonGradient}
        >
          <Text style={styles.nextButtonText}>Choose Your Path</Text>
          <Text style={styles.nextButtonArrow}>→</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const renderCharacterSelection = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Who Are You?</Text>
      <Text style={styles.stepSubtitle}>Choose the archetype that speaks to your soul</Text>

      <FlatList
        data={characters}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + spacing.base}
        decelerationRate="fast"
        contentContainerStyle={styles.characterList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isSelected = selectedCharacter === item.id;
          return (
            <TouchableOpacity
              onPress={() => setSelectedCharacter(item.id)}
              activeOpacity={0.9}
              style={[
                styles.characterCard,
                isSelected && styles.characterCardSelected,
              ]}
            >
              <LinearGradient
                colors={
                  isSelected
                    ? ['rgba(244, 168, 54, 0.15)', 'rgba(20, 34, 64, 0.9)']
                    : ['rgba(20, 34, 64, 0.8)', 'rgba(20, 34, 64, 0.4)']
                }
                style={styles.characterCardInner}
              >
                <Text style={styles.characterEmoji}>{item.emoji}</Text>
                <Text style={styles.characterName}>{item.name}</Text>
                <Text style={styles.characterTitle}>{item.title}</Text>
                <View style={styles.characterDivider} />
                <Text style={styles.characterDesc}>{item.description}</Text>
                <Text style={styles.characterPersonality}>{item.personality}</Text>
                {isSelected && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedBadgeText}>✦ Chosen</Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => transitionTo('ready')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.surfaceLight, colors.surface]}
          style={styles.nextButtonGradient}
        >
          <Text style={styles.nextButtonText}>This Is Me</Text>
          <Text style={styles.nextButtonArrow}>→</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  const selectedChar = characters.find((c) => c.id === selectedCharacter);

  const renderReady = () => (
    <View style={styles.stepContainer}>
      <View style={styles.readyContent}>
        <Text style={styles.readyEmoji}>{selectedChar?.emoji || '✨'}</Text>
        <Text style={styles.readyTitle}>
          {selectedChar?.name || 'Wanderer'}
        </Text>
        <Text style={styles.readySubtitle}>Your world is being woven...</Text>

        <View style={styles.readyLoreBox}>
          <Text style={styles.readyLore}>
            The fog parts slowly.{'\n'}
            A lecture hall appears — ancient, warm.{'\n'}
            A sleeping dragon guards the knowledge within.{'\n\n'}
            Your journey begins here.
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.enterButton}
        onPress={handleComplete}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.lanternWarm, colors.lanternDeep]}
          style={styles.enterButtonGradient}
        >
          <Text style={styles.enterButtonText}>Enter Your World</Text>
          <Text style={styles.enterButtonIcon}>✦</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#060D1A', '#0B1628', '#142240']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Step indicators */}
      <Animated.View style={[styles.stepIndicators, { opacity: fadeIn }]}>
        {(['welcome', 'character', 'ready'] as const).map((s, i) => (
          <View
            key={s}
            style={[
              styles.stepDot,
              step === s && styles.stepDotActive,
              (['welcome', 'character', 'ready'].indexOf(step) > i) && styles.stepDotComplete,
            ]}
          />
        ))}
      </Animated.View>

      <Animated.View
        style={[styles.mainContent, { opacity: contentFade, transform: [{ translateY: slideUp }] }]}
      >
        {step === 'welcome' && renderWelcome()}
        {step === 'character' && renderCharacterSelection()}
        {step === 'ready' && renderReady()}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stepIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingTop: height * 0.07,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceLight,
  },
  stepDotActive: {
    backgroundColor: colors.lanternWarm,
    width: 24,
    ...shadows.glow,
  },
  stepDotComplete: {
    backgroundColor: colors.lanternGlow,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing['2xl'],
  },
  // Welcome
  welcomeContent: { alignItems: 'center', gap: spacing.lg },
  welcomeEmoji: { fontSize: 56 },
  welcomeTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['4xl'],
    color: colors.starlight,
    textAlign: 'center',
    letterSpacing: 2,
  },
  welcomeSubtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fontSizes.lg * 1.6,
  },
  welcomeLoreBox: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  welcomeLore: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.md,
    color: colors.lanternGlow,
    textAlign: 'center',
    lineHeight: fontSizes.md * 1.8,
    letterSpacing: 0.5,
  },
  loreDivider: {
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    letterSpacing: 8,
  },
  // Character
  stepTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['3xl'],
    color: colors.starlight,
    textAlign: 'center',
  },
  stepSubtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  characterList: {
    paddingHorizontal: (width - CARD_WIDTH) / 2 - spacing.xl,
    gap: spacing.base,
  },
  characterCard: {
    width: CARD_WIDTH,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  characterCardSelected: {
    borderColor: colors.borderGlow,
    ...shadows.glow,
  },
  characterCardInner: {
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
    minHeight: CARD_HEIGHT,
    justifyContent: 'center',
  },
  characterEmoji: { fontSize: 48 },
  characterName: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.xl,
    color: colors.starlight,
    textAlign: 'center',
  },
  characterTitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.lanternGlow,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  characterDivider: {
    width: 40,
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.xs,
  },
  characterDesc: {
    fontFamily: fontFamilies.body,
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: fontSizes.md * 1.5,
  },
  characterPersonality: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  selectedBadge: {
    marginTop: spacing.sm,
    backgroundColor: 'rgba(244, 168, 54, 0.2)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.lanternWarm,
  },
  selectedBadgeText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.xs,
    color: colors.lanternWarm,
    letterSpacing: 1,
  },
  // Ready
  readyContent: { alignItems: 'center', gap: spacing.lg },
  readyEmoji: { fontSize: 64 },
  readyTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['3xl'],
    color: colors.starlight,
    textAlign: 'center',
  },
  readySubtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.base,
    color: colors.textSecondary,
  },
  readyLoreBox: {
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },
  readyLore: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.md,
    color: colors.lanternGlow,
    textAlign: 'center',
    lineHeight: fontSizes.md * 1.8,
  },
  // Buttons
  nextButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  nextButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.base,
    gap: spacing.sm,
  },
  nextButtonText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.starlight,
    letterSpacing: 0.5,
  },
  nextButtonArrow: {
    fontSize: fontSizes.lg,
    color: colors.lanternGlow,
  },
  enterButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.glow,
  },
  enterButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  enterButtonText: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.lg,
    color: colors.nightSky,
    letterSpacing: 1,
  },
  enterButtonIcon: {
    fontSize: fontSizes.lg,
    color: colors.nightSky,
  },
});

/**
 * Orbis Login Screen
 * Cinematic, atmospheric login with GitHub OAuth.
 */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius } from '../../src/theme/spacing';
import { useAuthStore } from '../../src/stores/useAuthStore';

const { width, height } = Dimensions.get('window');

// Firefly particle component
const Firefly = ({ delay, startX, startY }: { delay: number; startX: number; startY: number }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    const animate = () => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.sequence([
              Animated.timing(opacity, { toValue: 0.8, duration: 1500, useNativeDriver: true }),
              Animated.timing(opacity, { toValue: 0.2, duration: 2000, useNativeDriver: true }),
              Animated.timing(opacity, { toValue: 0.6, duration: 1000, useNativeDriver: true }),
              Animated.timing(opacity, { toValue: 0, duration: 1500, useNativeDriver: true }),
            ]),
            Animated.timing(translateY, {
              toValue: -60 - Math.random() * 80,
              duration: 6000,
              useNativeDriver: true,
            }),
            Animated.timing(translateX, {
              toValue: (Math.random() - 0.5) * 100,
              duration: 6000,
              useNativeDriver: true,
            }),
            Animated.sequence([
              Animated.timing(scale, { toValue: 1, duration: 2000, useNativeDriver: true }),
              Animated.timing(scale, { toValue: 0.3, duration: 4000, useNativeDriver: true }),
            ]),
          ]),
          Animated.parallel([
            Animated.timing(translateY, { toValue: 0, duration: 0, useNativeDriver: true }),
            Animated.timing(translateX, { toValue: 0, duration: 0, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 0.5, duration: 0, useNativeDriver: true }),
          ]),
        ]),
      ).start();
    };
    animate();
  }, []);

  return (
    <Animated.View
      style={[
        styles.firefly,
        {
          left: startX,
          top: startY,
          opacity,
          transform: [{ translateX }, { translateY }, { scale }],
        },
      ]}
    >
      <View style={styles.fireflyCore} />
      <View style={styles.fireflyGlow} />
    </Animated.View>
  );
};

// Stars component
const Star = ({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(opacity, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.2, duration: 2000, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.star,
        { left: x, top: y, width: size, height: size, borderRadius: size / 2, opacity },
      ]}
    />
  );
};

export default function LoginScreen() {
  const router = useRouter();
  const { setUser, setOnboardingComplete } = useAuthStore();

  // Fade-in animations
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(30)).current;
  const subtitleOpacity = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const buttonTranslateY = useRef(new Animated.Value(20)).current;
  const loreOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(400, [
      Animated.parallel([
        Animated.timing(titleOpacity, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(titleTranslateY, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ]),
      Animated.timing(subtitleOpacity, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(loreOpacity, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(buttonOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.timing(buttonTranslateY, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  // Generate random fireflies
  const fireflies = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: Math.random() * 4000,
    startX: Math.random() * width,
    startY: height * 0.4 + Math.random() * height * 0.4,
  }));

  // Generate random stars
  const stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * width,
    y: Math.random() * height * 0.45,
    size: Math.random() * 2.5 + 0.5,
    delay: Math.random() * 3000,
  }));

  const handleGitHubLogin = () => {
    // For MVP, simulate login and go to onboarding
    setUser({
      id: 'demo-user',
      displayName: 'Wanderer',
      characterId: 'quiet-archivist',
      worldXp: 0,
      currentLevel: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    router.replace('/(auth)/onboarding');
  };

  const handleExploreDemo = () => {
    setUser({
      id: 'demo-user',
      displayName: 'Wanderer',
      characterId: 'quiet-archivist',
      worldXp: 150,
      currentLevel: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setOnboardingComplete(true);
    router.replace('/(tabs)/world');
  };

  return (
    <View style={styles.container}>
      {/* Background gradient - night sky */}
      <LinearGradient
        colors={['#060D1A', '#0B1628', '#142240', '#1A3048']}
        locations={[0, 0.3, 0.7, 1]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Stars */}
      {stars.map((star) => (
        <Star key={star.id} x={star.x} y={star.y} size={star.size} delay={star.delay} />
      ))}

      {/* Distant city glow at horizon */}
      <LinearGradient
        colors={['transparent', 'rgba(244, 168, 54, 0.06)', 'rgba(244, 168, 54, 0.15)', 'transparent']}
        locations={[0, 0.4, 0.7, 1]}
        style={styles.horizonGlow}
      />

      {/* Fireflies */}
      {fireflies.map((f) => (
        <Firefly key={f.id} delay={f.delay} startX={f.startX} startY={f.startY} />
      ))}

      {/* Content */}
      <View style={styles.content}>
        {/* Title section */}
        <View style={styles.titleSection}>
          <Animated.Text
            style={[
              styles.title,
              { opacity: titleOpacity, transform: [{ translateY: titleTranslateY }] },
            ]}
          >
            Orbis
          </Animated.Text>
          <Animated.Text style={[styles.subtitle, { opacity: subtitleOpacity }]}>
            Your world grows with you
          </Animated.Text>
        </View>

        {/* Lore text */}
        <Animated.Text style={[styles.loreText, { opacity: loreOpacity }]}>
          A magical world built from{'\n'}your real learning journey
        </Animated.Text>

        {/* Buttons */}
        <Animated.View
          style={[
            styles.buttonSection,
            { opacity: buttonOpacity, transform: [{ translateY: buttonTranslateY }] },
          ]}
        >
          <TouchableOpacity
            style={styles.githubButton}
            onPress={handleGitHubLogin}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.surfaceLight, colors.surface]}
              style={styles.githubButtonGradient}
            >
              <Text style={styles.githubIcon}>⚡</Text>
              <Text style={styles.githubButtonText}>Continue with GitHub</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.exploreButton}
            onPress={handleExploreDemo}
            activeOpacity={0.7}
          >
            <Text style={styles.exploreButtonText}>Explore the World ✦</Text>
          </TouchableOpacity>

          <Text style={styles.privacyText}>
            Your journey is private. We only read public activity.
          </Text>
        </Animated.View>
      </View>

      {/* Bottom gradient */}
      <LinearGradient
        colors={['transparent', 'rgba(11, 22, 40, 0.8)']}
        style={styles.bottomGradient}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: height * 0.15,
    paddingBottom: height * 0.08,
    paddingHorizontal: spacing['2xl'],
  },
  titleSection: {
    alignItems: 'center',
  },
  title: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.hero,
    color: colors.starlight,
    textAlign: 'center',
    letterSpacing: 6,
    textShadowColor: 'rgba(244, 168, 54, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 30,
  },
  subtitle: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
    letterSpacing: 3,
  },
  loreText: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.xl,
    color: colors.lanternGlow,
    textAlign: 'center',
    lineHeight: fontSizes.xl * 1.6,
    letterSpacing: 0.5,
    textShadowColor: 'rgba(244, 168, 54, 0.2)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  buttonSection: {
    alignItems: 'center',
    gap: spacing.base,
  },
  githubButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderGlow,
  },
  githubButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  githubIcon: {
    fontSize: 22,
  },
  githubButtonText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.starlight,
    letterSpacing: 0.5,
  },
  exploreButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  exploreButtonText: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    letterSpacing: 1,
  },
  privacyText: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.sm,
    letterSpacing: 0.5,
  },
  // Stars
  star: {
    position: 'absolute',
    backgroundColor: colors.starlight,
  },
  // Fireflies
  firefly: {
    position: 'absolute',
    width: 8,
    height: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fireflyCore: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.fireflyGold,
  },
  fireflyGlow: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 224, 102, 0.15)',
  },
  // Background effects
  horizonGlow: {
    position: 'absolute',
    bottom: height * 0.25,
    left: 0,
    right: 0,
    height: height * 0.2,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
});

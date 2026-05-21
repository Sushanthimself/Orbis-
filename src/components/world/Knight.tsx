/**
 * Knight Character Component
 * A pixel-art knight that walks on the fantasy map.
 * Supports arrow key movement and click-to-travel.
 */
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { colors } from '../../theme/colors';

export type KnightGender = 'male' | 'female';
export type KnightDirection = 'up' | 'down' | 'left' | 'right';

interface KnightProps {
  x: number;
  y: number;
  gender: KnightGender;
  direction: KnightDirection;
  isWalking: boolean;
}

// Pixel art knight sprites using emoji + styled views
const KNIGHT_SPRITES: Record<KnightGender, Record<KnightDirection, string>> = {
  male: { down: '🧝‍♂️', up: '🧝‍♂️', left: '🧝‍♂️', right: '🧝‍♂️' },
  female: { down: '🧝‍♀️', up: '🧝‍♀️', left: '🧝‍♀️', right: '🧝‍♀️' },
};

export default function Knight({ x, y, gender, direction, isWalking }: KnightProps) {
  const animX = useRef(new Animated.Value(x)).current;
  const animY = useRef(new Animated.Value(y)).current;
  const bobAnim = useRef(new Animated.Value(0)).current;
  const shadowScale = useRef(new Animated.Value(1)).current;

  // Smooth movement to new position
  useEffect(() => {
    Animated.parallel([
      Animated.timing(animX, {
        toValue: x,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(animY, {
        toValue: y,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, [x, y]);

  // Walking bob animation
  useEffect(() => {
    if (isWalking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bobAnim, { toValue: -4, duration: 200, useNativeDriver: true }),
          Animated.timing(bobAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
        ]),
      ).start();
      Animated.loop(
        Animated.sequence([
          Animated.timing(shadowScale, { toValue: 0.8, duration: 200, useNativeDriver: true }),
          Animated.timing(shadowScale, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]),
      ).start();
    } else {
      bobAnim.setValue(0);
      shadowScale.setValue(1);
    }
  }, [isWalking]);

  const flipStyle = direction === 'left' ? { transform: [{ scaleX: -1 }] } : {};

  return (
    <Animated.View
      style={[
        styles.container,
        { transform: [{ translateX: animX }, { translateY: animY }] },
      ]}
    >
      {/* Shadow */}
      <Animated.View
        style={[styles.shadow, { transform: [{ scaleX: shadowScale }] }]}
      />
      {/* Knight body */}
      <Animated.View
        style={[
          styles.knightBody,
          { transform: [{ translateY: bobAnim }] },
        ]}
      >
        <View style={flipStyle}>
          <Text style={styles.knightSprite}>
            {KNIGHT_SPRITES[gender][direction]}
          </Text>
        </View>
        {/* Lantern glow */}
        <View style={styles.lanternGlow} />
      </Animated.View>
      {/* Name tag */}
      <View style={styles.nameTag}>
        <Text style={styles.nameText}>You</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width: 48,
    height: 64,
    alignItems: 'center',
    zIndex: 100,
  },
  shadow: {
    position: 'absolute',
    bottom: 0,
    width: 24,
    height: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  knightBody: {
    alignItems: 'center',
  },
  knightSprite: {
    fontSize: 36,
  },
  lanternGlow: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(244, 168, 54, 0.1)',
    top: -2,
  },
  nameTag: {
    backgroundColor: 'rgba(11, 22, 40, 0.7)',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(232, 220, 200, 0.15)',
    marginTop: 2,
  },
  nameText: {
    fontSize: 8,
    color: colors.starlight,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

/**
 * Orbis World Screen
 * The main fantasy map view with interactive locations.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  ScrollView,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius, shadows } from '../../src/theme/spacing';
import { locations, getLocation } from '../../src/data/locations';
import { useWorldStore } from '../../src/stores/useWorldStore';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useProgressStore } from '../../src/stores/useProgressStore';
import { getXPProgress, getLevelFromXP, levelTitles } from '../../src/data/milestones';
import { LocationId } from '../../src/types';

const { width, height } = Dimensions.get('window');
const MAP_SIZE = width * 1.5;

// Animated star for the map background
const MapStar = ({ x, y, size }: { x: number; y: number; size: number }) => {
  const opacity = useRef(new Animated.Value(Math.random())).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.2 + Math.random() * 0.8,
          duration: 1500 + Math.random() * 2000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.1,
          duration: 1500 + Math.random() * 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.starlight,
        opacity,
      }}
    />
  );
};

// Location node on the map
const LocationNode = ({
  location,
  isUnlocked,
  isActive,
  onPress,
}: {
  location: (typeof locations)[0];
  isUnlocked: boolean;
  isActive: boolean;
  onPress: () => void;
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    if (isUnlocked) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 0.8,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.3,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    }
  }, [isUnlocked]);

  const x = location.mapPosition.x * (MAP_SIZE - 80);
  const y = location.mapPosition.y * (MAP_SIZE - 80);

  return (
    <TouchableOpacity
      style={[styles.locationNode, { left: x, top: y }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!isUnlocked}
    >
      {/* Glow ring for unlocked */}
      {isUnlocked && (
        <Animated.View
          style={[
            styles.locationGlow,
            {
              opacity: glowAnim,
              transform: [{ scale: pulseAnim }],
              backgroundColor: location.colorPalette.primary + '30',
              borderColor: location.colorPalette.primary + '50',
            },
          ]}
        />
      )}

      {/* Node circle */}
      <Animated.View
        style={[
          styles.locationCircle,
          isUnlocked
            ? {
                backgroundColor: location.colorPalette.primary,
                borderColor: location.colorPalette.accent,
                transform: [{ scale: pulseAnim }],
              }
            : styles.locationCircleLocked,
          isActive && styles.locationCircleActive,
        ]}
      >
        <Text style={styles.locationEmoji}>
          {isUnlocked ? location.unlockRequirement.icon : '🔒'}
        </Text>
      </Animated.View>

      {/* Label */}
      {isUnlocked && (
        <View style={styles.locationLabelContainer}>
          <Text style={styles.locationLabel} numberOfLines={2}>
            {location.name}
          </Text>
        </View>
      )}

      {/* Locked fog overlay */}
      {!isUnlocked && (
        <View style={styles.lockedOverlay}>
          <Text style={styles.lockedText}>?</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default function WorldScreen() {
  const { user } = useAuthStore();
  const { worldState } = useWorldStore();
  const { worldXp } = useProgressStore();
  const [selectedLocation, setSelectedLocation] = useState<LocationId | null>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const headerFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerFade, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const unlockedLocations = worldState?.unlockedLocations || ['sleeping-dragon-lecture-hall'];
  const xpProgress = getXPProgress(worldXp);
  const level = getLevelFromXP(worldXp);
  const title = levelTitles[level] || 'Wanderer';

  // Map background stars
  const mapStars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * MAP_SIZE,
    y: Math.random() * MAP_SIZE,
    size: Math.random() * 2 + 0.5,
  }));

  const handleLocationPress = (id: LocationId) => {
    setSelectedLocation(id);
    setShowLocationModal(true);
  };

  const selectedLoc = selectedLocation ? getLocation(selectedLocation) : null;
  const isSelectedUnlocked = selectedLocation
    ? unlockedLocations.includes(selectedLocation)
    : false;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#060D1A', '#0B1628', '#0F1E38']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Header overlay */}
      <Animated.View style={[styles.header, { opacity: headerFade }]}>
        <LinearGradient
          colors={['rgba(6, 13, 26, 0.95)', 'rgba(6, 13, 26, 0.6)', 'transparent']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerGreeting}>
                {getTimeGreeting()}, {user?.displayName || 'Wanderer'}
              </Text>
              <Text style={styles.headerTitle}>{title}</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={styles.xpBadge}>
                <Text style={styles.xpText}>✦ {worldXp} XP</Text>
              </View>
              <Text style={styles.levelText}>Level {level}</Text>
            </View>
          </View>

          {/* XP Progress bar */}
          <View style={styles.xpBarContainer}>
            <View style={styles.xpBarBg}>
              <LinearGradient
                colors={[colors.lanternWarm, colors.lanternGlow]}
                style={[styles.xpBarFill, { width: `${xpProgress.progress * 100}%` as any }]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            </View>
          </View>

          {/* Location counter */}
          <View style={styles.statsRow}>
            <Text style={styles.statText}>
              🗺️ {unlockedLocations.length}/{locations.length} locations discovered
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Fantasy Map - Scrollable */}
      <ScrollView
        style={styles.mapScrollView}
        contentContainerStyle={styles.mapContainer}
        horizontal
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        bounces
        bouncesZoom
        maximumZoomScale={2}
        minimumZoomScale={0.7}
      >
        <ScrollView
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ width: MAP_SIZE, height: MAP_SIZE }}
        >
          <View style={styles.mapWorld}>
            {/* Map background */}
            <LinearGradient
              colors={['#060D1A', '#0B1628', '#0F1E38', '#142240']}
              style={[StyleSheet.absoluteFillObject, { borderRadius: borderRadius['2xl'] }]}
            />

            {/* Stars */}
            {mapStars.map((star) => (
              <MapStar key={star.id} x={star.x} y={star.y} size={star.size} />
            ))}

            {/* Connection lines between locations */}
            {locations.map((loc) =>
              loc.connections.map((connId) => {
                const connLoc = getLocation(connId);
                if (!connLoc) return null;
                const bothUnlocked =
                  unlockedLocations.includes(loc.id) && unlockedLocations.includes(connId);
                
                // Simplified line (use SVG for better lines later)
                const x1 = loc.mapPosition.x * (MAP_SIZE - 80) + 28;
                const y1 = loc.mapPosition.y * (MAP_SIZE - 80) + 28;
                const x2 = connLoc.mapPosition.x * (MAP_SIZE - 80) + 28;
                const y2 = connLoc.mapPosition.y * (MAP_SIZE - 80) + 28;
                const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
                const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

                return (
                  <View
                    key={`${loc.id}-${connId}`}
                    style={[
                      styles.connectionLine,
                      {
                        left: x1,
                        top: y1,
                        width: length,
                        transform: [{ rotate: `${angle}deg` }],
                        backgroundColor: bothUnlocked
                          ? 'rgba(244, 168, 54, 0.2)'
                          : 'rgba(232, 220, 200, 0.05)',
                      },
                    ]}
                  />
                );
              }),
            )}

            {/* Location nodes */}
            {locations.map((loc) => (
              <LocationNode
                key={loc.id}
                location={loc}
                isUnlocked={unlockedLocations.includes(loc.id)}
                isActive={worldState?.activeLocation === loc.id}
                onPress={() => handleLocationPress(loc.id)}
              />
            ))}
          </View>
        </ScrollView>
      </ScrollView>

      {/* Location Detail Modal */}
      <Modal
        visible={showLocationModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowLocationModal(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalDismiss}
            onPress={() => setShowLocationModal(false)}
            activeOpacity={1}
          />
          <View style={styles.modalContent}>
            <LinearGradient
              colors={[
                selectedLoc?.colorPalette.primary + '20' || colors.surface,
                colors.nightSky,
              ]}
              style={styles.modalGradient}
            >
              {/* Handle bar */}
              <View style={styles.modalHandle} />

              {selectedLoc && (
                <>
                  <Text style={styles.modalEmoji}>
                    {selectedLoc.unlockRequirement.icon}
                  </Text>
                  <Text style={styles.modalTitle}>{selectedLoc.name}</Text>
                  <Text style={styles.modalDescription}>{selectedLoc.description}</Text>

                  <View style={styles.modalDivider} />

                  <Text style={styles.modalLoreLabel}>✦ Lore</Text>
                  <Text style={styles.modalLore}>{selectedLoc.lore}</Text>

                  <View style={styles.modalMeta}>
                    <View style={styles.modalMetaItem}>
                      <Text style={styles.modalMetaLabel}>Weather</Text>
                      <Text style={styles.modalMetaValue}>{selectedLoc.weather}</Text>
                    </View>
                    <View style={styles.modalMetaItem}>
                      <Text style={styles.modalMetaLabel}>Time</Text>
                      <Text style={styles.modalMetaValue}>{selectedLoc.dayNightDefault}</Text>
                    </View>
                    <View style={styles.modalMetaItem}>
                      <Text style={styles.modalMetaLabel}>Status</Text>
                      <Text
                        style={[
                          styles.modalMetaValue,
                          { color: isSelectedUnlocked ? colors.success : colors.textMuted },
                        ]}
                      >
                        {isSelectedUnlocked ? 'Discovered' : 'Hidden'}
                      </Text>
                    </View>
                  </View>

                  {!isSelectedUnlocked && (
                    <View style={styles.unlockReqBox}>
                      <Text style={styles.unlockReqLabel}>To discover this place:</Text>
                      <Text style={styles.unlockReqText}>
                        {selectedLoc.unlockRequirement.description}
                      </Text>
                    </View>
                  )}

                  {isSelectedUnlocked && (
                    <TouchableOpacity
                      style={styles.visitButton}
                      activeOpacity={0.8}
                      onPress={() => setShowLocationModal(false)}
                    >
                      <LinearGradient
                        colors={[
                          selectedLoc.colorPalette.primary,
                          selectedLoc.colorPalette.accent,
                        ]}
                        style={styles.visitButtonGradient}
                      >
                        <Text style={styles.visitButtonText}>Visit Location</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </LinearGradient>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'Night owls unite';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Night owls unite';
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  // Header
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerGradient: {
    paddingTop: 60,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: { flex: 1 },
  headerGreeting: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['2xl'],
    color: colors.starlight,
    marginTop: 2,
  },
  headerRight: { alignItems: 'flex-end' },
  xpBadge: {
    backgroundColor: 'rgba(244, 168, 54, 0.15)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(244, 168, 54, 0.3)',
  },
  xpText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.lanternGlow,
  },
  levelText: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    marginTop: 4,
  },
  xpBarContainer: { marginTop: spacing.md },
  xpBarBg: {
    height: 3,
    backgroundColor: 'rgba(232, 220, 200, 0.1)',
    borderRadius: 1.5,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    borderRadius: 1.5,
  },
  statsRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
  },
  statText: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },

  // Map
  mapScrollView: { flex: 1 },
  mapContainer: {
    paddingTop: 160,
    paddingBottom: 100,
  },
  mapWorld: {
    width: MAP_SIZE,
    height: MAP_SIZE,
    position: 'relative',
  },
  connectionLine: {
    position: 'absolute',
    height: 1,
    transformOrigin: 'left center',
  },

  // Location nodes
  locationNode: {
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationGlow: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
  },
  locationCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  locationCircleLocked: {
    backgroundColor: 'rgba(20, 34, 64, 0.6)',
    borderColor: 'rgba(232, 220, 200, 0.1)',
  },
  locationCircleActive: {
    ...shadows.glow,
  },
  locationEmoji: { fontSize: 18 },
  locationLabelContainer: {
    position: 'absolute',
    top: 56,
    width: 100,
    alignItems: 'center',
  },
  locationLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.xs - 1,
    color: colors.starlight,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  lockedOverlay: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedText: {
    fontSize: 16,
    color: colors.textMuted,
    fontFamily: fontFamilies.heading,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    overflow: 'hidden',
    maxHeight: height * 0.7,
  },
  modalGradient: {
    padding: spacing.xl,
    paddingTop: spacing.md,
    alignItems: 'center',
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
    marginBottom: spacing.xl,
  },
  modalEmoji: { fontSize: 48, marginBottom: spacing.md },
  modalTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['3xl'],
    color: colors.starlight,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  modalDescription: {
    fontFamily: fontFamilies.body,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: fontSizes.md * 1.6,
  },
  modalDivider: {
    width: 60,
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.lg,
  },
  modalLoreLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.lanternGlow,
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  modalLore: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.md,
    color: colors.parchment,
    textAlign: 'center',
    lineHeight: fontSizes.md * 1.7,
    paddingHorizontal: spacing.md,
  },
  modalMeta: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  modalMetaItem: { alignItems: 'center', gap: 4 },
  modalMetaLabel: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  modalMetaValue: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.sm,
    color: colors.starlight,
    textTransform: 'capitalize',
  },
  unlockReqBox: {
    backgroundColor: 'rgba(244, 168, 54, 0.08)',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(244, 168, 54, 0.15)',
    alignItems: 'center',
    gap: spacing.sm,
    width: '100%',
  },
  unlockReqLabel: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  unlockReqText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.lanternGlow,
    textAlign: 'center',
  },
  visitButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginTop: spacing.lg,
    ...shadows.glow,
  },
  visitButtonGradient: {
    paddingVertical: spacing.base,
    alignItems: 'center',
  },
  visitButtonText: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.base,
    color: colors.nightSky,
    letterSpacing: 1,
  },
});

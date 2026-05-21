/**
 * Orbis Settings Screen
 */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius } from '../../src/theme/spacing';
import { useAuthStore } from '../../src/stores/useAuthStore';
import { useAudioStore } from '../../src/stores/useAudioStore';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { isMusicEnabled, isAmbientEnabled, setMusicEnabled, setAmbientEnabled } = useAudioStore();
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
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
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Customize your world experience</Text>

          {/* Audio Section */}
          <Text style={styles.sectionTitle}>🎵 Audio</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Music</Text>
                <Text style={styles.settingDesc}>Ambient background music</Text>
              </View>
              <Switch
                value={isMusicEnabled}
                onValueChange={setMusicEnabled}
                trackColor={{ false: colors.surfaceLight, true: colors.lanternWarm + '60' }}
                thumbColor={isMusicEnabled ? colors.lanternWarm : colors.stoneGrey}
              />
            </View>
            <View style={styles.settingDivider} />
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Ambient Sounds</Text>
                <Text style={styles.settingDesc}>Rain, wind, fireplace, etc.</Text>
              </View>
              <Switch
                value={isAmbientEnabled}
                onValueChange={setAmbientEnabled}
                trackColor={{ false: colors.surfaceLight, true: colors.lanternWarm + '60' }}
                thumbColor={isAmbientEnabled ? colors.lanternWarm : colors.stoneGrey}
              />
            </View>
          </View>

          {/* Account Section */}
          <Text style={styles.sectionTitle}>👤 Account</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>{user?.displayName || 'Wanderer'}</Text>
                <Text style={styles.settingDesc}>
                  {user?.githubUsername ? `@${user.githubUsername}` : 'Demo account'}
                </Text>
              </View>
            </View>
          </View>

          {/* About Section */}
          <Text style={styles.sectionTitle}>✦ About</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Version</Text>
              <Text style={styles.settingValue}>1.0.0</Text>
            </View>
            <View style={styles.settingDivider} />
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Made with</Text>
              <Text style={styles.settingValue}>🌙 & ☕</Text>
            </View>
          </View>

          {/* Logout */}
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          {/* Footer lore */}
          <Text style={styles.footerLore}>
            "The world remembers your journey,{'\n'}even when you step away."
          </Text>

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
    marginBottom: spacing.xl,
  },

  sectionTitle: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.lg,
    color: colors.starlight,
    marginBottom: spacing.md,
    marginTop: spacing.xl,
  },

  settingsCard: {
    backgroundColor: colors.surfaceGlass,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  settingLabel: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.base,
    color: colors.starlight,
  },
  settingDesc: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  settingValue: {
    fontFamily: fontFamilies.body,
    fontSize: fontSizes.md,
    color: colors.textSecondary,
  },
  settingDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },

  logoutButton: {
    marginTop: spacing['2xl'],
    alignItems: 'center',
    padding: spacing.base,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(232, 90, 90, 0.2)',
    backgroundColor: 'rgba(232, 90, 90, 0.05)',
  },
  logoutText: {
    fontFamily: fontFamilies.bodySemiBold,
    fontSize: fontSizes.md,
    color: colors.error,
  },

  footerLore: {
    fontFamily: fontFamilies.headingItalic,
    fontSize: fontSizes.sm,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing['3xl'],
    lineHeight: fontSizes.sm * 1.8,
  },

  bottomPadding: { height: 120 },
});

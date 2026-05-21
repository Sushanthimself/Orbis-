/**
 * Tabs Layout
 * Custom atmospheric tab bar for the main app.
 */
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Tabs } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../../src/theme/colors';
import { fontFamilies, fontSizes } from '../../src/theme/typography';
import { spacing, borderRadius } from '../../src/theme/spacing';

const { width } = Dimensions.get('window');

const tabConfig = [
  { name: 'world', label: 'World', icon: '🌍', activeIcon: '✨' },
  { name: 'journal', label: 'Journal', icon: '📜', activeIcon: '📖' },
  { name: 'character', label: 'Me', icon: '🧙', activeIcon: '⚡' },
  { name: 'settings', label: 'Settings', icon: '⚙️', activeIcon: '🔮' },
];

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="world" />
      <Tabs.Screen name="journal" />
      <Tabs.Screen name="character" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={styles.tabBarContainer}>
      <LinearGradient
        colors={['transparent', 'rgba(11, 22, 40, 0.95)', colors.nightSkyDeep]}
        style={styles.tabBarGradient}
      />
      <View style={styles.tabBar}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const config = tabConfig[index];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.7}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              <Text style={styles.tabIcon}>
                {isFocused ? config.activeIcon : config.icon}
              </Text>
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {config.label}
              </Text>
              {isFocused && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarGradient: {
    position: 'absolute',
    top: -30,
    left: 0,
    right: 0,
    height: 30,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.nightSkyDeep,
    paddingBottom: 30,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(232, 220, 200, 0.05)',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xxs,
    paddingVertical: spacing.xs,
  },
  tabItemActive: {},
  tabIcon: {
    fontSize: 22,
  },
  tabLabel: {
    fontFamily: fontFamilies.bodyLight,
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: colors.lanternGlow,
    fontFamily: fontFamilies.bodySemiBold,
  },
  tabIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.lanternWarm,
    marginTop: 2,
  },
});

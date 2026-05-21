/**
 * Compass Rose - Decorative cartographic element
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontFamilies } from '../../theme/typography';

export default function CompassRose({ size = 80 }: { size?: number }) {
  const s = size;
  return (
    <View style={[styles.container, { width: s, height: s }]}>
      {/* Outer ring */}
      <View style={[styles.ring, { width: s, height: s, borderRadius: s / 2 }]} />
      {/* Inner ring */}
      <View style={[styles.innerRing, { width: s * 0.6, height: s * 0.6, borderRadius: s * 0.3 }]} />
      {/* Cardinal directions */}
      <Text style={[styles.cardinal, styles.north, { top: 2 }]}>N</Text>
      <Text style={[styles.cardinal, styles.south, { bottom: 2 }]}>S</Text>
      <Text style={[styles.cardinal, styles.east, { right: 4 }]}>E</Text>
      <Text style={[styles.cardinal, styles.west, { left: 4 }]}>W</Text>
      {/* Center dot */}
      <View style={styles.centerDot} />
      {/* Cross lines */}
      <View style={[styles.lineV, { height: s * 0.4 }]} />
      <View style={[styles.lineH, { width: s * 0.4 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 115, 85, 0.5)',
  },
  innerRing: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: 'rgba(139, 115, 85, 0.3)',
  },
  cardinal: {
    position: 'absolute',
    fontFamily: fontFamilies.heading,
    fontSize: 10,
    color: '#8B7355',
    fontWeight: '700',
  },
  north: { top: 2, alignSelf: 'center' },
  south: { bottom: 2, alignSelf: 'center' },
  east: { right: 4 },
  west: { left: 4 },
  centerDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#8B7355',
  },
  lineV: {
    position: 'absolute',
    width: 1,
    backgroundColor: 'rgba(139, 115, 85, 0.3)',
  },
  lineH: {
    position: 'absolute',
    height: 1,
    backgroundColor: 'rgba(139, 115, 85, 0.3)',
  },
});

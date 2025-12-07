import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { SensorData } from '@/utils/types';

interface SensorCardProps {
  data: SensorData;
}

import { Colors } from '@/constants/theme';

export default function SensorCard({ data }: SensorCardProps) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle">Sensor Readings</ThemedText>
      <View style={styles.row}>
        <View style={styles.item}>
          <ThemedText type="defaultSemiBold">Temp</ThemedText>
          <ThemedText>{data.temperature.toFixed(1)}°C</ThemedText>
        </View>
        <View style={styles.item}>
          <ThemedText type="defaultSemiBold">Vibration</ThemedText>
          <ThemedText>{data.vibration.toFixed(2)} G</ThemedText>
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.item}>
          <ThemedText type="defaultSemiBold">Pressure</ThemedText>
          <ThemedText>{data.pressure.toFixed(2)} bar</ThemedText>
        </View>
        <View style={styles.item}>
          <ThemedText type="defaultSemiBold">Quality</ThemedText>
          <ThemedText>{data.qualityScore.toFixed(0)}%</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    backgroundColor: Colors.dark.surface,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  item: {
    alignItems: 'center',
    flex: 1,
  },
});

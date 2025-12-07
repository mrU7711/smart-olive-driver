import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from './themed-text';
import { Ionicons } from '@expo/vector-icons';

interface WarningBannerProps {
  message: string;
  visible: boolean;
  onDismiss?: () => void;
}

export default function WarningBanner({ message, visible, onDismiss }: WarningBannerProps) {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <ThemedText style={styles.text}>⚠️ {message}</ThemedText>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss}>
          <Ionicons name="close-circle" size={20} color="#D32F2F" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#D32F2F',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    color: '#D32F2F',
    flex: 1,
    marginRight: 8,
    fontWeight: 'bold',
  },
});

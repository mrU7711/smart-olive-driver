import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

const CHECKLIST_ITEMS = [
  { id: 'paperwork', label: 'Verify Transport Documents' },
  { id: 'cleanliness', label: 'Inspect Tank Cleanliness' },
  { id: 'sensors', label: 'Connect IoT Sensors' },
  { id: 'seals', label: 'Seal Tank Valves' },
  { id: 'temp', label: 'Verify Initial Temperature (< 25°C)' },
];

export default function LoadScreen() {
  const router = useRouter();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const allChecked = CHECKLIST_ITEMS.every(item => checkedItems.has(item.id));

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={styles.title}>Pre-Departure Check</ThemedText>
        <ThemedText style={styles.subtitle}>
          Complete the following safety and quality checks before starting the engine.
        </ThemedText>

        <View style={styles.checklist}>
          {CHECKLIST_ITEMS.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={[
                styles.checkItem, 
                checkedItems.has(item.id) && styles.checkItemActive
              ]}
              onPress={() => toggleItem(item.id)}
            >
              <Ionicons 
                name={checkedItems.has(item.id) ? "checkbox" : "square-outline"} 
                size={24} 
                color={checkedItems.has(item.id) ? Colors.dark.primary : Colors.dark.textSecondary} 
              />
              <ThemedText style={[
                styles.checkLabel,
                checkedItems.has(item.id) && styles.checkLabelActive
              ]}>
                {item.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={[styles.button, !allChecked && styles.buttonDisabled]} 
          onPress={() => router.push('/transport/dashboard')}
          disabled={!allChecked}
        >
          <ThemedText style={styles.buttonText}>
            {allChecked ? "Start Journey" : "Complete Checks to Continue"}
          </ThemedText>
          {allChecked && <Ionicons name="arrow-forward" size={20} color="#000" />}
        </TouchableOpacity>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    marginBottom: 10,
  },
  subtitle: {
    color: Colors.dark.textSecondary,
    marginBottom: 30,
  },
  checklist: {
    gap: 16,
    marginBottom: 40,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.dark.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    gap: 12,
  },
  checkItemActive: {
    borderColor: Colors.dark.primary,
    backgroundColor: 'rgba(118, 255, 3, 0.05)',
  },
  checkLabel: {
    fontSize: 16,
    color: Colors.dark.textSecondary,
  },
  checkLabelActive: {
    color: '#fff',
    fontWeight: '600',
  },
  button: {
    backgroundColor: Colors.dark.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  buttonDisabled: {
    backgroundColor: '#333',
    opacity: 0.7,
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

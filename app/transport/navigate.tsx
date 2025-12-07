import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTransport } from '@/context/TransportContext';
import { DepartureAdvisor } from '@/services/DepartureAdvisor';
import { Colors } from '@/constants/theme';

export default function NavigateScreen() {
  const { activeTransport } = useTransport();
  const router = useRouter();
  const [advice, setAdvice] = useState<any>(null);

  useEffect(() => {
    setAdvice(DepartureAdvisor.getRecommendation());
  }, []);

  if (!activeTransport) return null;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title">Navigation</ThemedText>
        <ThemedText style={styles.subtitle}>Head to Pickup Point</ThemedText>
        
        <View style={styles.card}>
          <ThemedText type="defaultSemiBold">Destination</ThemedText>
          <ThemedText>{activeTransport.pickup.address}</ThemedText>
        </View>

        {advice && (
          <View style={styles.adviceCard}>
            <ThemedText type="defaultSemiBold">Departure Advisor</ThemedText>
            <ThemedText>Traffic: {advice.traffic}</ThemedText>
            <ThemedText>Weather: {advice.weather}</ThemedText>
            <ThemedText style={styles.recommendation}>💡 {advice.recommendation}</ThemedText>
          </View>
        )}

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.push('/transport/load')}
        >
          <ThemedText style={styles.buttonText}>Arrived at Pickup</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  subtitle: {
    marginBottom: 30,
    fontSize: 18,
    color: '#666',
  },
  card: {
    backgroundColor: Colors.dark.surface,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  adviceCard: {
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
    padding: 20,
    borderRadius: 12,
    marginBottom: 40,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  recommendation: {
    marginTop: 10,
    fontWeight: 'bold',
    color: '#64B5F6',
  },
  button: {
    backgroundColor: Colors.dark.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

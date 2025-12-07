import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Animated, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTransport } from '@/context/TransportContext';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function SummaryScreen() {
  const params = useLocalSearchParams();
  const { activeTransport, completeTransport } = useTransport();
  const router = useRouter();
  const [animation] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.spring(animation, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleFinish = () => {
    completeTransport();
    router.replace('/offers');
  };

  if (!activeTransport) return null;

  const score = Number(params.score) || 100;
  const quality = Number(params.quality) || 100;
  const grade = params.grade || 'Extra Virgin';
  const acidity = Number(params.acidity) || 0.2;

  const isSuccess = grade === 'Extra Virgin';

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="checkmark-circle" size={80} color={Colors.dark.primary} />
          </View>
          <ThemedText type="title" style={styles.title}>Delivery Complete</ThemedText>
          <ThemedText style={styles.subtitle}>Trip Analysis Report</ThemedText>
        </View>

        <Animated.View style={[styles.card, { transform: [{ scale: animation }] }]}>
          <View style={styles.cardHeader}>
            <ThemedText type="subtitle" style={styles.cardTitle}>Digital Quality Certificate</ThemedText>
            <Ionicons name="shield-checkmark" size={24} color={Colors.dark.primary} />
          </View>
          
          <View style={styles.gradeContainer}>
            <ThemedText style={styles.gradeLabel}>Final Oil Grade</ThemedText>
            <ThemedText style={[styles.gradeValue, { color: isSuccess ? '#76FF03' : '#FF3D00' }]}>
              {grade}
            </ThemedText>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Acidity</ThemedText>
              <ThemedText style={styles.statValue}>{acidity.toFixed(2)}%</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Quality</ThemedText>
              <ThemedText style={styles.statValue}>{quality.toFixed(0)}%</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>Driver Score</ThemedText>
              <ThemedText style={styles.statValue}>{score.toFixed(0)}</ThemedText>
            </View>
          </View>

          <View style={styles.blockchainSection}>
            <ThemedText style={styles.hashLabel}>Blockchain Proof Hash:</ThemedText>
            <View style={styles.qrContainer}>
              <Image 
                source={{ uri: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=0x7f169f28e21a336f08dbd8fcc332' }} 
                style={styles.qrCode} 
              />
            </View>
            <ThemedText style={styles.hashValue}>
              0x7f16...9f28e21a336f08dbd8fcc332
            </ThemedText>
            <View style={styles.verifiedBadge}>
              <Ionicons name="lock-closed" size={12} color="#000" />
              <ThemedText style={styles.verifiedText}>VERIFIED IMMUTABLE</ThemedText>
            </View>
          </View>
        </Animated.View>

        <View style={styles.detailsCard}>
          <ThemedText type="defaultSemiBold" style={{ marginBottom: 10 }}>Trip Summary</ThemedText>
          <View style={styles.row}>
            <ThemedText style={styles.label}>Distance Covered</ThemedText>
            <ThemedText>{activeTransport.distance} km</ThemedText>
          </View>
          <View style={styles.row}>
            <ThemedText style={styles.label}>Duration</ThemedText>
            <ThemedText>1h 42m</ThemedText>
          </View>
          <View style={styles.row}>
            <ThemedText style={styles.label}>Earned</ThemedText>
            <ThemedText style={{ color: Colors.dark.primary, fontWeight: 'bold' }}>
              {activeTransport.remuneration} TND
            </ThemedText>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleFinish}>
          <ThemedText style={styles.buttonText}>Back to Offers</ThemedText>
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
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  iconContainer: {
    marginBottom: 10,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    marginBottom: 5,
  },
  subtitle: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
  },
  card: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.dark.primary,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    paddingBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
  },
  gradeContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  gradeLabel: {
    color: Colors.dark.textSecondary,
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 12,
  },
  gradeValue: {
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 15,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statLabel: {
    color: Colors.dark.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  blockchainSection: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  qrContainer: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  qrCode: {
    width: 100,
    height: 100,
  },
  hashLabel: {
    color: Colors.dark.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  hashValue: {
    color: Colors.dark.primary,
    fontFamily: 'monospace',
    fontSize: 12,
    marginBottom: 8,
  },
  verifiedBadge: {
    flexDirection: 'row',
    backgroundColor: Colors.dark.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
  },
  detailsCard: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    color: Colors.dark.textSecondary,
  },
  button: {
    backgroundColor: Colors.dark.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

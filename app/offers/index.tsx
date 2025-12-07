import React from 'react';
import { StyleSheet, FlatList, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useOffers } from '@/context/OffersContext';
import { Colors } from '@/constants/theme';

export default function OffersListScreen() {
  const { offers } = useOffers();
  const router = useRouter();

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => router.push(`/offers/${item.id}`)}
    >
      <View style={styles.header}>
        <ThemedText type="defaultSemiBold">{item.loadType}</ThemedText>
        <ThemedText style={styles.price}>{item.remuneration} TND</ThemedText>
      </View>
      
      <View style={styles.details}>
        <ThemedText>📍 {item.pickup.address}</ThemedText>
        <ThemedText>🏁 {item.delivery.address}</ThemedText>
        <ThemedText style={styles.meta}>{item.distance} km • {item.date}</ThemedText>
      </View>
      
      <View style={styles.statusBadge}>
        <ThemedText style={styles.statusText}>{item.status.toUpperCase()}</ThemedText>
      </View>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={offers}
        renderItem={renderItem}
        keyExtractor={(item: any) => item.id}
        contentContainerStyle={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: Colors.dark.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  price: {
    color: Colors.dark.primary,
    fontWeight: 'bold',
    fontSize: 18,
  },
  details: {
    gap: 4,
  },
  meta: {
    marginTop: 8,
    color: '#666',
    fontSize: 14,
  },
  statusBadge: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(118, 255, 3, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.dark.primary,
  },
  statusText: {
    color: Colors.dark.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

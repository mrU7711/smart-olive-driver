import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useOffers } from '@/context/OffersContext';
import { useTransport } from '@/context/TransportContext';
import MapViewComponent from '@/components/MapViewComponent';
import RouteCalculationModal from '@/components/RouteCalculationModal';
import { Colors } from '@/constants/theme';

export default function OfferDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { getOfferById, acceptOffer } = useOffers();
  const { startTransport } = useTransport();
  const router = useRouter();

  const offer = getOfferById(id as string);

  if (!offer) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Offer not found</ThemedText>
      </ThemedView>
    );
  }

  const handleAccept = () => {
    acceptOffer(offer.id);
    startTransport(offer);
    router.push('/transport/dashboard');
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title">{offer.loadType}</ThemedText>
        <ThemedText type="subtitle" style={styles.price}>{offer.remuneration} TND</ThemedText>

        <View style={styles.section}>
          <ThemedText type="defaultSemiBold">Route Details</ThemedText>
          <ThemedText>From: {offer.pickup.address}</ThemedText>
          <ThemedText>To: {offer.delivery.address}</ThemedText>
          <ThemedText>Distance: {offer.distance} km</ThemedText>
        </View>

        {/* Simple straight line for offer preview */}
        <MapViewComponent 
          pickup={offer.pickup} 
          delivery={offer.delivery} 
        />

        <TouchableOpacity style={styles.button} onPress={handleAccept}>
          <ThemedText style={styles.buttonText}>Accept Offer</ThemedText>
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
  price: {
    color: Colors.dark.primary,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
    gap: 8,
  },
  button: {
    backgroundColor: Colors.dark.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#000000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

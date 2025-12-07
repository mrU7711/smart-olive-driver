import React from 'react';
import { StyleSheet, View, Dimensions, ViewStyle } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';

interface MapViewComponentProps {
  pickup: { lat: number; lon: number };
  delivery: { lat: number; lon: number };
  routeCoordinates?: { latitude: number; longitude: number }[];
  style?: ViewStyle;
}

export default function MapViewComponent({ pickup, delivery, routeCoordinates, style }: MapViewComponentProps) {
  const initialRegion = {
    latitude: (pickup.lat + delivery.lat) / 2,
    longitude: (pickup.lon + delivery.lon) / 2,
    latitudeDelta: Math.abs(pickup.lat - delivery.lat) * 1.5,
    longitudeDelta: Math.abs(pickup.lon - delivery.lon) * 1.5,
  };

  const polylineCoords = routeCoordinates || [
    { latitude: pickup.lat, longitude: pickup.lon },
    { latitude: delivery.lat, longitude: delivery.lon },
  ];

  return (
    <View style={[styles.container, style]}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={initialRegion}
      >
        <Marker 
          coordinate={{ latitude: pickup.lat, longitude: pickup.lon }}
          title="Pickup"
          pinColor="green"
        />
        <Marker 
          coordinate={{ latitude: delivery.lat, longitude: delivery.lon }}
          title="Delivery"
          pinColor="red"
        />
        <Polyline
          coordinates={polylineCoords}
          strokeColor="#000"
          strokeWidth={3}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 10,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});

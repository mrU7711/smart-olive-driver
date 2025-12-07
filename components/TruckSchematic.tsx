import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from './themed-text';
import { Colors } from '@/constants/theme';

export default function TruckSchematic() {
  return (
    <View style={styles.container}>
      <ThemedText type="defaultSemiBold" style={styles.title}>Smart Tanker Architecture</ThemedText>
      
      <View style={styles.schematicArea}>
        
        {/* Truck Cab */}
        <View style={styles.cabSection}>
            <View style={styles.cabBody} />
            <View style={styles.cabWindow} />
        </View>

        {/* Connector */}
        <View style={styles.connector} />

        {/* The Tank */}
        <View style={styles.tankSection}>
            <View style={styles.tankBody}>
                <View style={styles.liquid} />
                
                {/* Sensor: Smart Lid */}
                <View style={[styles.sensorNode, { top: -15, left: '45%' }]}>
                    <View style={styles.sensorDot} />
                    <View style={styles.sensorLineVertical} />
                    <View style={styles.sensorLabelBox}>
                        <Ionicons name="lock-closed" size={12} color="#FFD700" />
                        <ThemedText style={styles.sensorText}>Smart Lid</ThemedText>
                    </View>
                </View>

                {/* Sensor: Temperature */}
                <View style={[styles.sensorNode, { top: '30%', left: '20%' }]}>
                    <View style={styles.sensorDot} />
                    <View style={styles.sensorLabelBox}>
                        <Ionicons name="thermometer" size={12} color="#FF3D00" />
                        <ThemedText style={styles.sensorText}>Temp</ThemedText>
                    </View>
                </View>

                {/* Sensor: Quality */}
                <View style={[styles.sensorNode, { top: '50%', left: '60%' }]}>
                    <View style={styles.sensorDot} />
                    <View style={styles.sensorLabelBox}>
                        <Ionicons name="water" size={12} color="#00E5FF" />
                        <ThemedText style={styles.sensorText}>Quality</ThemedText>
                    </View>
                </View>
            </View>
        </View>

        {/* Wheels */}
        <View style={[styles.wheel, { left: 20 }]} />
        <View style={[styles.wheel, { left: 140 }]} />
        <View style={[styles.wheel, { left: 190 }]} />

        {/* Sensor: Vibration (Suspension) */}
        <View style={[styles.sensorNode, { bottom: 0, left: 165 }]}>
            <View style={styles.sensorDot} />
            <View style={styles.sensorLabelBox}>
                <Ionicons name="pulse" size={12} color="#76FF03" />
                <ThemedText style={styles.sensorText}>Vibration</ThemedText>
            </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.dark.border,
    overflow: 'hidden',
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  schematicArea: {
    height: 180,
    position: 'relative',
    marginTop: 10,
  },
  cabSection: {
    position: 'absolute',
    left: 0,
    bottom: 30,
    width: 60,
    height: 70,
    zIndex: 2,
  },
  cabBody: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.dark.primary,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 5,
    borderRadius: 4,
  },
  cabWindow: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: 35,
    height: 25,
    backgroundColor: '#333',
    borderTopLeftRadius: 10,
  },
  connector: {
    position: 'absolute',
    left: 55,
    bottom: 40,
    width: 30,
    height: 10,
    backgroundColor: '#555',
    zIndex: 1,
  },
  tankSection: {
    position: 'absolute',
    left: 80,
    bottom: 35,
    width: 200,
    height: 90,
    zIndex: 2,
  },
  tankBody: {
    width: '100%',
    height: '100%',
    backgroundColor: '#333',
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#555',
    overflow: 'hidden',
    position: 'relative',
  },
  liquid: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    backgroundColor: 'rgba(118, 255, 3, 0.2)', // Olive oil color hint
  },
  wheel: {
    position: 'absolute',
    bottom: 0,
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: '#111',
    borderWidth: 3,
    borderColor: '#444',
    zIndex: 3,
  },
  sensorNode: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 10,
  },
  sensorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
  },
  sensorLineVertical: {
    width: 1,
    height: 10,
    backgroundColor: '#fff',
  },
  sensorLabelBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 4,
    marginTop: 2,
  },
  sensorText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
});

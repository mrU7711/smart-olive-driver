import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View, Dimensions, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTransport } from '@/context/TransportContext';
import { useAuth } from '@/context/AuthContext';
import { sensorSimulator } from '@/services/SensorSimulator';
import { DepartureAdvisor } from '@/services/DepartureAdvisor';
import WarningBanner from '@/components/WarningBanner';
import MapViewComponent from '@/components/MapViewComponent';
import RouteCalculationModal from '@/components/RouteCalculationModal';
import TruckSchematic from '@/components/TruckSchematic';
import { SensorData } from '@/utils/types';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { ROUTE_TUNIS_TO_SOUSSE } from '../../data/realRoutes';

// Visual Gauge Component
const VisualGauge = ({ label, value, max, unit, color }: { label: string, value: number, max: number, unit: string, color: string }) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  return (
    <View style={styles.gaugeContainer}>
      <View style={styles.gaugeHeader}>
        <ThemedText style={styles.gaugeLabel}>{label}</ThemedText>
        <ThemedText style={[styles.gaugeValue, { color }]}>{value.toFixed(1)}{unit}</ThemedText>
      </View>
      <View style={styles.gaugeBarBg}>
        <View style={[styles.gaugeBarFill, { width: `${percentage}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
};

export default function DashboardScreen() {
  const { activeTransport, transportState, arriveAtPickup, startJourney, completeTransport } = useTransport();
  const { user } = useAuth();
  const router = useRouter();
  
  // Dashboard State
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [lastWarningTime, setLastWarningTime] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'monitor' | 'map'>('monitor');
  
  // Pre-Departure State
  const [checklist, setChecklist] = useState({ documents: false, sensors: false, cargo: false });
  const [advisorData, setAdvisorData] = useState<any>(null);
  const [showRouteModal, setShowRouteModal] = useState(false);

  // Refs
  const warningRef = useRef(warning);
  const lastWarningTimeRef = useRef(lastWarningTime);

  useEffect(() => {
    warningRef.current = warning;
    lastWarningTimeRef.current = lastWarningTime;
  }, [warning, lastWarningTime]);

  useEffect(() => {
    if (!activeTransport) {
      router.replace('/offers');
      return;
    }

    if (transportState === 'pre_departure_check') {
      setAdvisorData(DepartureAdvisor.getRecommendation());
    }

    if (transportState === 'in_transit') {
      const subscription = sensorSimulator.subscribe((data) => {
        setSensorData(data);

        // Check for warnings
        const now = Date.now();
        if (now - lastWarningTimeRef.current > 10000) { // 10 seconds cooldown
          if (data.temperature > 28) {
            setWarning('High Oil Temperature Detected!');
            setLastWarningTime(now);
          } else if (data.vibration > 6) {
            setWarning('Excessive Vibration - Check Suspension');
            setLastWarningTime(now);
          } else if (data.qualityScore < 80) {
            setWarning('Quality Dropping - Reduce Speed');
            setLastWarningTime(now);
          }
        }
      });

      sensorSimulator.startSimulation();

      return () => {
        subscription();
        sensorSimulator.stopSimulation();
      };
    }
  }, [activeTransport, transportState]);

  const handleComplete = () => {
    router.replace('/transport/summary');
  };

  const handleStartJourney = () => {
    setShowRouteModal(true);
  };

  const onRouteCalculationComplete = () => {
    setShowRouteModal(false);
    startJourney();
  };

  if (!activeTransport) return null;

  // --- STATE 1: HEADING TO PICKUP ---
  if (transportState === 'heading_to_pickup') {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="title">Heading to Pickup</ThemedText>
          <ThemedText style={styles.subtitle}>{activeTransport.pickup.address}</ThemedText>
        </View>
        <View style={styles.mapContainer}>
          <MapViewComponent 
            pickup={activeTransport.pickup} 
            delivery={activeTransport.pickup} // Just show pickup point
            style={{ flex: 1 }}
          />
          <View style={styles.mapOverlay}>
            <TouchableOpacity style={styles.button} onPress={arriveAtPickup}>
              <ThemedText style={styles.buttonText}>Arrived at Pickup</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ThemedView>
    );
  }

  // --- STATE 2: PRE-DEPARTURE CHECK ---
  if (transportState === 'pre_departure_check') {
    const allChecked = checklist.documents && checklist.sensors && checklist.cargo;

    return (
      <ThemedView style={styles.container}>
        <RouteCalculationModal 
          visible={showRouteModal} 
          onComplete={onRouteCalculationComplete} 
        />
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <ThemedText type="title" style={{ marginBottom: 20 }}>Pre-Departure Check</ThemedText>
          
          {/* Departure Advisor */}
          {advisorData && (
            <View style={styles.advisorCard}>
              <View style={styles.advisorHeader}>
                <Ionicons name="bulb" size={24} color="#FFD700" />
                <ThemedText type="defaultSemiBold">Departure Advisor</ThemedText>
              </View>
              <View style={styles.advisorRow}>
                <ThemedText>Traffic:</ThemedText>
                <ThemedText style={{ fontWeight: 'bold', color: advisorData.traffic === 'High' ? '#FF3D00' : '#76FF03' }}>{advisorData.traffic}</ThemedText>
              </View>
              <View style={styles.advisorRow}>
                <ThemedText>Weather:</ThemedText>
                <ThemedText style={{ fontWeight: 'bold', color: advisorData.weather === 'Rainy' ? '#FF3D00' : '#76FF03' }}>{advisorData.weather}</ThemedText>
              </View>
              <View style={styles.recommendationBox}>
                <ThemedText style={styles.recommendationText}>{advisorData.recommendation}</ThemedText>
              </View>
            </View>
          )}

          {/* Checklist */}
          <View style={styles.checklistContainer}>
            <ThemedText type="subtitle" style={{ marginBottom: 10 }}>Safety Checks</ThemedText>
            
            <TouchableOpacity style={styles.checkItem} onPress={() => setChecklist(p => ({ ...p, documents: !p.documents }))}>
              <Ionicons name={checklist.documents ? "checkbox" : "square-outline"} size={24} color={Colors.dark.primary} />
              <ThemedText>Documents Verified</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkItem} onPress={() => setChecklist(p => ({ ...p, sensors: !p.sensors }))}>
              <Ionicons name={checklist.sensors ? "checkbox" : "square-outline"} size={24} color={Colors.dark.primary} />
              <ThemedText>Sensors Calibrated</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity style={styles.checkItem} onPress={() => setChecklist(p => ({ ...p, cargo: !p.cargo }))}>
              <Ionicons name={checklist.cargo ? "checkbox" : "square-outline"} size={24} color={Colors.dark.primary} />
              <ThemedText>Cargo Secured</ThemedText>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={[styles.button, !allChecked && { opacity: 0.5 }]} 
            onPress={handleStartJourney}
            disabled={!allChecked}
          >
            <ThemedText style={styles.buttonText}>Complete Check & Start</ThemedText>
          </TouchableOpacity>
        </ScrollView>
      </ThemedView>
    );
  }

  // --- STATE 3: IN TRANSIT (DASHBOARD) ---
  return (
    <ThemedView style={styles.container}>
      {/* Driver & Truck Info Header */}
      <View style={styles.driverHeader}>
        <View>
          <ThemedText type="defaultSemiBold" style={{ fontSize: 18 }}>{user?.name || 'Driver'}</ThemedText>
          <ThemedText style={styles.subtitle}>{user?.vehicleModel} • {user?.licensePlate}</ThemedText>
        </View>
        <View style={styles.scoreBadge}>
          <Ionicons name="star" size={16} color="#FFD700" />
          <ThemedText style={{ fontWeight: 'bold', color: '#000' }}>{user?.rating?.toFixed(1)}</ThemedText>
        </View>
      </View>

      {warning && (
        <WarningBanner 
          message={warning} 
          visible={!!warning}
          onDismiss={() => setWarning(null)} 
        />
      )}

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'monitor' && styles.activeTab]}
          onPress={() => setActiveTab('monitor')}
        >
          <Ionicons name="speedometer-outline" size={20} color={activeTab === 'monitor' ? '#000' : Colors.dark.textSecondary} />
          <ThemedText style={[styles.tabText, activeTab === 'monitor' && styles.activeTabText]}>Monitor</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'map' && styles.activeTab]}
          onPress={() => setActiveTab('map')}
        >
          <Ionicons name="map-outline" size={20} color={activeTab === 'map' ? '#000' : Colors.dark.textSecondary} />
          <ThemedText style={[styles.tabText, activeTab === 'map' && styles.activeTabText]}>Navigation</ThemedText>
        </TouchableOpacity>
      </View>

      <View style={{ flex: 1 }}>
        {activeTab === 'monitor' ? (
          <ScrollView style={{ flex: 1, padding: 20 }}>
            {/* AI Prediction Card */}
            {sensorData && (
              <View style={styles.aiCard}>
                <View style={styles.aiHeader}>
                  <Ionicons name="sparkles" size={24} color={Colors.dark.primary} />
                  <ThemedText type="defaultSemiBold">AI Quality Predictor</ThemedText>
                </View>
                
                <View style={styles.aiGrid}>
                  <View style={styles.aiItem}>
                    <ThemedText style={styles.aiLabel}>Predicted Grade</ThemedText>
                    <ThemedText style={styles.aiValue}>Extra Virgin</ThemedText>
                  </View>
                  <View style={styles.aiItem}>
                    <ThemedText style={styles.aiLabel}>Acidity</ThemedText>
                    <ThemedText style={styles.aiValue}>0.4%</ThemedText>
                  </View>
                  <View style={styles.aiItem}>
                    <ThemedText style={styles.aiLabel}>Quality Score</ThemedText>
                    <ThemedText style={[styles.aiValue, { color: Colors.dark.primary }]}>{sensorData.qualityScore.toFixed(1)}%</ThemedText>
                  </View>
                </View>

                <ThemedText style={styles.aiFooter}>
                  Based on real-time transport conditions
                </ThemedText>
              </View>
            )}

            {/* Truck Architecture Schematic */}
            <TruckSchematic />

            {/* Visual Gauges */}
            {sensorData && (
              <View style={styles.gaugesSection}>
                <VisualGauge 
                  label="Oil Temperature" 
                  value={sensorData.temperature} 
                  max={40} 
                  unit="°C" 
                  color={sensorData.temperature > 28 ? '#FF3D00' : Colors.dark.primary} 
                />
                <VisualGauge 
                  label="Vibration Level" 
                  value={sensorData.vibration} 
                  max={10} 
                  unit="G" 
                  color={sensorData.vibration > 6 ? '#FF3D00' : '#00E5FF'} 
                />
                <VisualGauge 
                  label="Oil Quality" 
                  value={sensorData.qualityScore} 
                  max={100} 
                  unit="%" 
                  color={sensorData.qualityScore < 80 ? '#FF3D00' : '#76FF03'} 
                />
              </View>
            )}

            <View style={styles.statusCard}>
              <ThemedText type="defaultSemiBold">Status: In Transit</ThemedText>
              <ThemedText>ETA: 2 hours 15 mins</ThemedText>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleComplete}>
              <ThemedText style={styles.buttonText}>Complete Delivery</ThemedText>
            </TouchableOpacity>
          </ScrollView>
        ) : (
          <View style={styles.mapContainer}>
            <MapViewComponent 
              pickup={activeTransport.pickup} 
              delivery={activeTransport.delivery} 
              routeCoordinates={ROUTE_TUNIS_TO_SOUSSE}
              style={{ flex: 1, height: '100%' }}
            />
            <View style={styles.mapOverlay}>
               <View style={styles.externalMapButtons}>
                  <TouchableOpacity style={styles.mapButton} onPress={() => {}}>
                    <Ionicons name="logo-google" size={20} color="#fff" />
                    <ThemedText style={styles.mapButtonText}>Google Maps</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.mapButton} onPress={() => {}}>
                    <Ionicons name="logo-apple" size={20} color="#fff" />
                    <ThemedText style={styles.mapButtonText}>Apple Maps</ThemedText>
                  </TouchableOpacity>
               </View>
               <TouchableOpacity style={styles.button} onPress={handleComplete}>
                <ThemedText style={styles.buttonText}>Complete Delivery</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  driverHeader: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
    marginBottom: 10,
  },
  scoreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  subtitle: {
    color: Colors.dark.textSecondary,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: Colors.dark.surface,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  activeTab: {
    backgroundColor: Colors.dark.primary,
  },
  tabText: {
    color: Colors.dark.textSecondary,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#000',
  },
  aiCard: {
    backgroundColor: Colors.dark.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  aiGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  aiItem: {
    alignItems: 'center',
  },
  aiLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginBottom: 4,
  },
  aiValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  aiFooter: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    textAlign: 'center',
    marginTop: 16,
  },
  gaugesSection: {
    gap: 16,
    marginBottom: 20,
  },
  gaugeContainer: {
    backgroundColor: Colors.dark.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  gaugeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  gaugeLabel: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
  },
  gaugeValue: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  gaugeBarBg: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  gaugeBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statusCard: {
    backgroundColor: 'rgba(118, 255, 3, 0.1)',
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: Colors.dark.primary,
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
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapOverlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    gap: 10,
  },
  externalMapButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  mapButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  mapButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  advisorCard: {
    backgroundColor: Colors.dark.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  advisorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  advisorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  recommendationBox: {
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  recommendationText: {
    color: '#FFD700',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  checklistContainer: {
    backgroundColor: Colors.dark.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
});

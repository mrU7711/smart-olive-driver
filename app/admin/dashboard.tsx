import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, TouchableOpacity, Modal, ScrollView, Dimensions, Switch, TextInput, Alert, Animated } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT, Polyline, Circle } from 'react-native-maps';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import { getRouteForTruck } from '@/data/realRoutes';

// Mock Data for Active Trucks with Routes and History
const ACTIVE_TRUCKS = [
  {
    id: 'T1',
    driver: 'Ahmed Ben Ali',
    lat: 36.4500, // Hammamet
    lon: 10.5500,
    destination: 'Sousse Port',
    destLat: 35.8256,
    destLon: 10.6084,
    eta: '45 mins',
    status: 'Moving',
    cargo: 'Extra Virgin Oil',
    temp: 24.5,
    vibration: 1.2,
    score: 92,
    quality: 98,
    route: getRouteForTruck('T1'),
    history: [22, 22.5, 23, 24, 24.5, 24.5]
  },
  {
    id: 'T2',
    driver: 'Zeineb Tounsi',
    lat: 37.0000, // Utique
    lon: 10.0500,
    destination: 'Tunis Hub',
    destLat: 36.8065,
    destLon: 10.1815,
    eta: '2h 10m',
    status: 'Stopped',
    cargo: 'Lampante Oil',
    temp: 28.1,
    vibration: 0.5,
    score: 78,
    quality: 85,
    route: getRouteForTruck('T2'),
    history: [26, 27, 27.5, 28, 28.1, 28.1]
  },
  {
    id: 'T3',
    driver: 'Khalid Gabsi',
    lat: 34.2000, // Skhira
    lon: 10.2000,
    destination: 'Gabes Port',
    destLat: 33.8815,
    destLon: 10.0982,
    eta: '15 mins',
    status: 'Moving',
    cargo: 'Organic Virgin',
    temp: 22.0,
    vibration: 2.5,
    score: 96,
    quality: 99,
    route: getRouteForTruck('T3'),
    history: [21, 21.5, 22, 22, 22, 22]
  },
  {
    id: 'T4',
    driver: 'Sami Jendoubi',
    lat: 36.6000, // Bou Salem
    lon: 8.9000,
    destination: 'Beja Storage',
    destLat: 36.7256,
    destLon: 9.1817,
    eta: '30 mins',
    status: 'Moving',
    cargo: 'Chemlali Oil',
    temp: 23.5,
    vibration: 1.8,
    score: 88,
    quality: 95,
    route: getRouteForTruck('T4'),
    history: [23, 23, 23.5, 23.5, 23.5, 23.5]
  },
  {
    id: 'T5',
    driver: 'Karim Kairouani',
    lat: 35.7500, // Msaken
    lon: 10.3000,
    destination: 'Sousse Port',
    destLat: 35.8256,
    destLon: 10.6084,
    eta: '20 mins',
    status: 'Moving',
    cargo: 'Extra Virgin',
    temp: 25.0,
    vibration: 1.1,
    score: 94,
    quality: 97,
    route: getRouteForTruck('T5'),
    history: [24, 24.5, 25, 25, 25, 25]
  }
];

const EVENTS = [
  { id: 1, time: '10:42', text: 'Truck T1 entered Sousse Geofence', type: 'info' },
  { id: 2, time: '10:38', text: 'Truck T2 High Temp Warning (28°C)', type: 'alert' },
  { id: 3, time: '10:15', text: 'Truck T3 Vibration Spike Detected', type: 'warning' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  const [selectedTruck, setSelectedTruck] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, health, controls
  const [message, setMessage] = useState('');
  const [valveLocked, setValveLocked] = useState(true);
  
  const [region, setRegion] = useState({
    latitude: 35.5,
    longitude: 9.5, // Centered more centrally to show all of Tunisia
    latitudeDelta: 5, // Zoomed out to see the whole country
    longitudeDelta: 5,
  });

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const renderTabContent = () => {
    if (!selectedTruck) return null;

    switch (activeTab) {
      case 'overview':
        return (
          <>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <ThemedText style={styles.detailLabel}>Destination</ThemedText>
                <ThemedText style={styles.detailValue}>{selectedTruck.destination}</ThemedText>
              </View>
              <View style={styles.detailItem}>
                <ThemedText style={styles.detailLabel}>ETA</ThemedText>
                <ThemedText style={styles.detailValue}>{selectedTruck.eta}</ThemedText>
              </View>
            </View>
            <View style={styles.detailRow}>
               <View style={styles.detailItem}>
                <ThemedText style={styles.detailLabel}>Cargo Type</ThemedText>
                <ThemedText style={styles.detailValue}>{selectedTruck.cargo}</ThemedText>
              </View>
               <View style={styles.detailItem}>
                <ThemedText style={styles.detailLabel}>Driver Score</ThemedText>
                <ThemedText style={[styles.detailValue, { color: Colors.dark.primary }]}>{selectedTruck.score}/100</ThemedText>
              </View>
            </View>
            <View style={styles.divider} />
            <ThemedText type="defaultSemiBold" style={{ marginBottom: 10 }}>Current Status</ThemedText>
            <View style={styles.statusGrid}>
                <View style={styles.statusItem}>
                    <Ionicons name="speedometer-outline" size={24} color={Colors.dark.text} />
                    <ThemedText>65 km/h</ThemedText>
                </View>
                <View style={styles.statusItem}>
                    <Ionicons name="battery-charging-outline" size={24} color={Colors.dark.text} />
                    <ThemedText>88%</ThemedText>
                </View>
                <View style={styles.statusItem}>
                    <Ionicons name="wifi-outline" size={24} color={Colors.dark.text} />
                    <ThemedText>5G</ThemedText>
                </View>
            </View>
          </>
        );
      case 'health':
        return (
          <>
             <View style={styles.sensorGrid}>
                  <View style={[styles.sensorCard, selectedTruck.temp > 25 && styles.alertCard]}>
                    <Ionicons name="thermometer-outline" size={20} color="#fff" />
                    <ThemedText style={styles.sensorValue}>{selectedTruck.temp}°C</ThemedText>
                    <ThemedText style={styles.sensorLabel}>Temp</ThemedText>
                  </View>
                  <View style={styles.sensorCard}>
                    <Ionicons name="pulse-outline" size={20} color="#fff" />
                    <ThemedText style={styles.sensorValue}>{selectedTruck.vibration}G</ThemedText>
                    <ThemedText style={styles.sensorLabel}>Vibration</ThemedText>
                  </View>
                  <View style={styles.sensorCard}>
                    <Ionicons name="water-outline" size={20} color="#fff" />
                    <ThemedText style={styles.sensorValue}>{selectedTruck.quality}%</ThemedText>
                    <ThemedText style={styles.sensorLabel}>Quality</ThemedText>
                  </View>
            </View>
            <View style={styles.chartContainer}>
                <ThemedText style={styles.chartTitle}>Temperature History (Last Hour)</ThemedText>
                <View style={styles.chartWrapper}>
                    {/* Y-Axis Labels */}
                    <View style={styles.yAxis}>
                        <ThemedText style={styles.axisLabel}>30°</ThemedText>
                        <ThemedText style={styles.axisLabel}>25°</ThemedText>
                        <ThemedText style={styles.axisLabel}>20°</ThemedText>
                    </View>
                    
                    {/* Chart Area */}
                    <View style={styles.chart}>
                        {/* Grid Lines */}
                        <View style={styles.gridLine} />
                        <View style={styles.gridLine} />
                        <View style={styles.gridLine} />

                        {selectedTruck.history.map((val: number, idx: number) => {
                            // Normalize value for height (assuming range 20-30 for demo)
                            // Height = (val - 20) * 10 (scale factor)
                            const barHeight = Math.max((val - 18) * 8, 4); 
                            return (
                                <View key={idx} style={styles.chartBarContainer}>
                                    <View style={[
                                        styles.chartBar, 
                                        { 
                                            height: barHeight, 
                                            backgroundColor: val > 25 ? '#FF3D00' : Colors.dark.primary 
                                        }
                                    ]} />
                                    <ThemedText style={styles.chartLabel}>-{60 - (idx * 10)}m</ThemedText>
                                </View>
                            );
                        })}
                    </View>
                </View>
            </View>
          </>
        );
      case 'controls':
        return (
            <View style={styles.controlsContainer}>
                <View style={styles.controlRow}>
                    <View>
                        <ThemedText type="defaultSemiBold">Remote Valve Lock</ThemedText>
                        <ThemedText style={styles.controlDesc}>Secure cargo remotely</ThemedText>
                    </View>
                    <Switch 
                        value={valveLocked} 
                        onValueChange={setValveLocked}
                        trackColor={{ false: "#767577", true: Colors.dark.primary }}
                    />
                </View>
                
                <View style={styles.controlRow}>
                    <View>
                        <ThemedText type="defaultSemiBold">Speed Limiter (80km/h)</ThemedText>
                        <ThemedText style={styles.controlDesc}>Force max speed</ThemedText>
                    </View>
                    <Switch 
                        value={false} 
                        trackColor={{ false: "#767577", true: Colors.dark.primary }}
                    />
                </View>

                <View style={styles.divider} />
                
                <ThemedText type="defaultSemiBold" style={{marginBottom: 8}}>Message Driver</ThemedText>
                <View style={styles.messageInputContainer}>
                    <TextInput 
                        style={styles.messageInput} 
                        placeholder="Type alert message..." 
                        placeholderTextColor="#666"
                        value={message}
                        onChangeText={setMessage}
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={() => {
                        Alert.alert("Sent", "Message sent to driver dashboard.");
                        setMessage('');
                    }}>
                        <Ionicons name="send" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.emergencyButton} onPress={() => Alert.alert("Emergency", "Emergency protocols initiated. Authorities notified.")}>
                    <ThemedText style={styles.emergencyText}>INITIATE EMERGENCY STOP</ThemedText>
                </TouchableOpacity>
            </View>
        );
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <ThemedText type="title" style={styles.headerTitle}>Fleet Command</ThemedText>
          <ThemedText style={styles.headerSubtitle}>Real-time Monitoring • Tunisia</ThemedText>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={24} color={Colors.dark.primary} />
        </TouchableOpacity>
      </View>

      {/* Map View */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          initialRegion={region}
        >
          {ACTIVE_TRUCKS.map((truck) => (
            <React.Fragment key={truck.id}>
                <Marker
                coordinate={{ latitude: truck.lat, longitude: truck.lon }}
                onPress={() => setSelectedTruck(truck)}
                >
                <View style={[styles.marker, truck.status === 'Stopped' && styles.markerStopped]}>
                    <Ionicons name="bus" size={20} color="#fff" />
                </View>
                </Marker>
                {/* Route Line */}
                <Polyline 
                    coordinates={truck.route}
                    strokeColor={truck.status === 'Stopped' ? '#FF3D00' : Colors.dark.primary}
                    strokeWidth={3}
                    lineDashPattern={truck.status === 'Stopped' ? [5,5] : undefined}
                />
                {/* Destination Geofence */}
                <Circle 
                    center={{ latitude: truck.destLat, longitude: truck.destLon }}
                    radius={2000}
                    fillColor="rgba(10, 132, 255, 0.1)"
                    strokeColor="rgba(10, 132, 255, 0.5)"
                />
            </React.Fragment>
          ))}
        </MapView>
        
        {/* Analytics Overlay */}
        <View style={styles.analyticsOverlay}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>Active Trucks</ThemedText>
            <ThemedText style={styles.statValue}>{ACTIVE_TRUCKS.length}</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>Avg Quality</ThemedText>
            <ThemedText style={styles.statValue}>94%</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLabel}>Alerts</ThemedText>
            <ThemedText style={[styles.statValue, { color: '#FF3D00' }]}>1</ThemedText>
          </View>
        </View>

        {/* Live Event Log */}
        <View style={styles.eventLog}>
            <ThemedText style={styles.eventLogTitle}>Live Feed</ThemedText>
            {EVENTS.map(event => (
                <View key={event.id} style={styles.eventRow}>
                    <ThemedText style={styles.eventTime}>{event.time}</ThemedText>
                    <ThemedText style={[styles.eventText, event.type === 'alert' && { color: '#FF3D00' }]}>
                        {event.text}
                    </ThemedText>
                </View>
            ))}
        </View>
      </View>

      {/* Truck Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={!!selectedTruck}
        onRequestClose={() => setSelectedTruck(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {selectedTruck && (
              <>
                <View style={styles.modalHeader}>
                  <View>
                    <ThemedText type="subtitle">{selectedTruck.driver}</ThemedText>
                    <ThemedText style={styles.truckId}>ID: {selectedTruck.id} • {selectedTruck.status}</ThemedText>
                  </View>
                  <TouchableOpacity onPress={() => setSelectedTruck(null)}>
                    <Ionicons name="close-circle" size={30} color={Colors.dark.textSecondary} />
                  </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'overview' && styles.activeTab]} 
                        onPress={() => setActiveTab('overview')}
                    >
                        <ThemedText style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>Overview</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'health' && styles.activeTab]} 
                        onPress={() => setActiveTab('health')}
                    >
                        <ThemedText style={[styles.tabText, activeTab === 'health' && styles.activeTabText]}>Health</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.tab, activeTab === 'controls' && styles.activeTab]} 
                        onPress={() => setActiveTab('controls')}
                    >
                        <ThemedText style={[styles.tabText, activeTab === 'controls' && styles.activeTabText]}>Controls</ThemedText>
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.tabContent}>
                    {renderTabContent()}
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.dark.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.dark.border,
  },
  headerTitle: {
    fontSize: 24,
  },
  headerSubtitle: {
    color: Colors.dark.textSecondary,
    fontSize: 12,
  },
  logoutButton: {
    padding: 8,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  marker: {
    backgroundColor: Colors.dark.primary,
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#fff',
  },
  markerStopped: {
    backgroundColor: '#FF3D00',
  },
  analyticsOverlay: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statLabel: {
    color: Colors.dark.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  statValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  eventLog: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.85)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  eventLogTitle: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  eventRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  eventTime: {
    color: Colors.dark.primary,
    fontSize: 12,
    marginRight: 8,
    fontWeight: 'bold',
  },
  eventText: {
    color: '#fff',
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: Colors.dark.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    height: 500, // Fixed height for consistency
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  truckId: {
    color: Colors.dark.textSecondary,
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: Colors.dark.primary,
  },
  tabText: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#fff',
  },
  tabContent: {
    flex: 1,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 20,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: Colors.dark.textSecondary,
    fontSize: 12,
  },
  detailValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.dark.border,
    marginVertical: 20,
  },
  statusGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statusItem: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 12,
    borderRadius: 12,
    width: '30%',
  },
  sensorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  sensorCard: {
    width: '31%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  alertCard: {
    backgroundColor: 'rgba(255, 61, 0, 0.2)',
    borderWidth: 1,
    borderColor: '#FF3D00',
  },
  sensorValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 4,
  },
  sensorLabel: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
  },
  chartContainer: {
    marginTop: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 16,
    borderRadius: 12,
  },
  chartTitle: {
    fontSize: 14,
    marginBottom: 12,
    color: Colors.dark.textSecondary,
  },
  chartWrapper: {
    flexDirection: 'row',
    height: 120,
  },
  yAxis: {
    justifyContent: 'space-between',
    paddingRight: 8,
    paddingBottom: 20, // Align with bars
  },
  axisLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
  },
  chart: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.dark.border,
    paddingBottom: 4,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: '33%', // Approximate grid lines
  },
  chartBarContainer: {
    alignItems: 'center',
    width: 30,
  },
  chartBar: {
    width: 12,
    borderRadius: 4,
    marginBottom: 4,
  },
  chartLabel: {
    fontSize: 10,
    color: Colors.dark.textSecondary,
    position: 'absolute',
    bottom: -20,
    width: 40,
    textAlign: 'center',
  },
  controlsContainer: {
    paddingTop: 10,
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 12,
  },
  controlDesc: {
    fontSize: 12,
    color: Colors.dark.textSecondary,
    marginTop: 2,
  },
  messageInputContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  messageInput: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 12,
    color: '#fff',
  },
  sendButton: {
    backgroundColor: Colors.dark.primary,
    width: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyButton: {
    backgroundColor: 'rgba(255, 61, 0, 0.1)',
    borderWidth: 1,
    borderColor: '#FF3D00',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  emergencyText: {
    color: '#FF3D00',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
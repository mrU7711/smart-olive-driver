export interface Offer {
  id: string;
  pickup: { lat: number; lon: number; address: string };
  delivery: { lat: number; lon: number; address: string };
  distance: number;
  remuneration: number;
  loadType: string;
  status: "available" | "accepted" | "completed";
  date: string;
}

export interface SensorData {
  temperature: number;
  vibration: number;
  pressure: number;
  qualityScore: number;
  drivingScore: number;
  predictedAcidity: number;
  predictedGrade: string;
  timestamp: number;
}

export interface User {
  name: string;
  isAuthenticated: boolean;
  driverId: string;
  vehicleModel: string;
  licensePlate: string;
  rating: number;
  role: 'driver' | 'admin';
}

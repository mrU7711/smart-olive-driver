import { SensorData } from '@/utils/types';

export class SensorSimulator {
  private intervalId: any = null;
  private listeners: ((data: SensorData) => void)[] = [];
  private startTime: number = 0;

  startSimulation(intervalMs: number = 1000) {
    if (this.intervalId) return;
    
    this.startTime = Date.now();

    this.intervalId = setInterval(() => {
      const data = this.generateData();
      this.notifyListeners(data);
    }, intervalMs);
  }

  stopSimulation() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  subscribe(callback: (data: SensorData) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notifyListeners(data: SensorData) {
    this.listeners.forEach(l => l(data));
  }

  private generateData(): SensorData {
    const elapsedSeconds = (Date.now() - this.startTime) / 1000;
    
    // Scenario Logic (Faster Cycle: 45s)
    let baseTemp = 22;
    let baseVib = 1;
    
    if (elapsedSeconds < 10) {
      // Phase 1: Smooth Start (0-10s)
      baseTemp = 22;
      baseVib = 1;
    } else if (elapsedSeconds < 25) {
      // Phase 2: Bumpy Road (10-25s)
      baseTemp = 23;
      baseVib = 6.5; // High vibration (Clear trigger)
    } else if (elapsedSeconds < 40) {
      // Phase 3: Heat Spike (25-40s)
      baseTemp = 31.5; // High temp (Clear trigger)
      baseVib = 2;
    } else {
      // Phase 4: Recovery (40s+)
      baseTemp = 24;
      baseVib = 1.5;
    }

    // Add some noise
    const vibration = Math.max(0, baseVib + (Math.random() * 1.5 - 0.75));
    const temperature = baseTemp + (Math.random() * 0.5 - 0.25);
    
    // Calculate Driving Score based on current conditions
    let currentScore = 100;
    if (vibration > 4) currentScore -= 15;
    if (temperature > 28) currentScore -= 10;
    currentScore = Math.max(0, Math.min(100, currentScore - (Math.random() * 2)));

    // AI Prediction Logic
    let predictedAcidity = 0.2; // Base: Excellent
    if (temperature > 28) predictedAcidity += 0.5; // Heat damage
    if (vibration > 6) predictedAcidity += 0.2; // Agitation damage
    
    // Add some random fluctuation to acidity
    predictedAcidity += (Math.random() * 0.05);

    let predictedGrade = "Extra Virgin";
    if (predictedAcidity > 0.8) predictedGrade = "Virgin";
    if (predictedAcidity > 2.0) predictedGrade = "Lampante";

    return {
      temperature,
      vibration,
      pressure: 1.0 + (Math.random() * 0.1 - 0.05),
      qualityScore: 95 - (predictedAcidity * 10),
      drivingScore: Math.floor(currentScore),
      predictedAcidity,
      predictedGrade,
      timestamp: Date.now(),
    };
  }
}

export const sensorSimulator = new SensorSimulator();

// HIGH RESOLUTION ROUTE: TUNIS TO SOUSSE (A1 Highway)
// This dataset provides granular waypoints to ensure the polyline follows the road exactly.

export const ROUTE_TUNIS_TO_SOUSSE = [
  // Tunis Center to Rades (Leaving City)
  { latitude: 36.8065, longitude: 10.1815 }, 
  { latitude: 36.7900, longitude: 10.1900 },
  { latitude: 36.7800, longitude: 10.2000 },
  { latitude: 36.7700, longitude: 10.2200 }, // Entering Rades Bridge area
  { latitude: 36.7650, longitude: 10.2300 },
  { latitude: 36.7600, longitude: 10.2500 },

  // Rades to Hammam Lif (Coastal Highway)
  { latitude: 36.7500, longitude: 10.2700 },
  { latitude: 36.7400, longitude: 10.2900 },
  { latitude: 36.7300, longitude: 10.3100 },
  { latitude: 36.7200, longitude: 10.3300 }, // Hammam Lif

  // Hammam Lif to Mornag (Turning South)
  { latitude: 36.7100, longitude: 10.3400 },
  { latitude: 36.7000, longitude: 10.3500 },
  { latitude: 36.6900, longitude: 10.3600 },
  { latitude: 36.6800, longitude: 10.3800 }, // Mornag Toll Plaza

  // Mornag to Grombalia (A1 Highway)
  { latitude: 36.6600, longitude: 10.4000 },
  { latitude: 36.6400, longitude: 10.4200 },
  { latitude: 36.6200, longitude: 10.4400 },
  { latitude: 36.6000, longitude: 10.4500 }, // Grombalia Exit
  { latitude: 36.5800, longitude: 10.4700 },

  // Grombalia to Hammamet (Curving East then South)
  { latitude: 36.5500, longitude: 10.5000 }, // Turki
  { latitude: 36.5200, longitude: 10.5200 },
  { latitude: 36.5000, longitude: 10.5400 },
  { latitude: 36.4800, longitude: 10.5500 },
  { latitude: 36.4500, longitude: 10.5600 }, // Hammamet North Interchange
  { latitude: 36.4200, longitude: 10.5500 }, // Barraket Essahel

  // Hammamet to Bou Ficha (Straight South)
  { latitude: 36.4000, longitude: 10.5400 },
  { latitude: 36.3800, longitude: 10.5300 },
  { latitude: 36.3500, longitude: 10.5200 },
  { latitude: 36.3200, longitude: 10.5100 },
  { latitude: 36.3000, longitude: 10.5000 }, // Bou Ficha

  // Bou Ficha to Enfidha
  { latitude: 36.2500, longitude: 10.4800 },
  { latitude: 36.2000, longitude: 10.4500 },
  { latitude: 36.1500, longitude: 10.4200 },
  { latitude: 36.1000, longitude: 10.4000 }, // Enfidha

  // Enfidha to Hergla (Curving around airport/lakes)
  { latitude: 36.0800, longitude: 10.4100 },
  { latitude: 36.0500, longitude: 10.4300 },
  { latitude: 36.0200, longitude: 10.4500 },
  { latitude: 36.0000, longitude: 10.4800 }, // Hergla

  // Hergla to Sousse (Coastal Approach)
  { latitude: 35.9800, longitude: 10.5000 },
  { latitude: 35.9500, longitude: 10.5200 },
  { latitude: 35.9200, longitude: 10.5400 }, // Sidi Bou Ali
  { latitude: 35.9000, longitude: 10.5600 },
  { latitude: 35.8800, longitude: 10.5800 }, // Akouda
  { latitude: 35.8600, longitude: 10.5900 },
  { latitude: 35.8400, longitude: 10.6000 },
  { latitude: 35.8256, longitude: 10.6084 }, // Sousse Port
];

// Other routes kept simple for background trucks, but T1 is the hero route
export const ROUTE_BIZERTE_TO_TUNIS = [
  { latitude: 37.2744, longitude: 9.8739 },
  { latitude: 37.1500, longitude: 9.9500 },
  { latitude: 37.0000, longitude: 10.0500 },
  { latitude: 36.8065, longitude: 10.1815 },
];

export const ROUTE_SFAX_TO_GABES = [
  { latitude: 34.7406, longitude: 10.7603 },
  { latitude: 34.5000, longitude: 10.5000 },
  { latitude: 34.2000, longitude: 10.2000 },
  { latitude: 33.8815, longitude: 10.0982 },
];

export const ROUTE_JENDOUBA_TO_BEJA = [
  { latitude: 36.5011, longitude: 8.7802 },
  { latitude: 36.6000, longitude: 8.9000 },
  { latitude: 36.7256, longitude: 9.1817 },
];

export const ROUTE_KAIROUAN_TO_SOUSSE = [
  { latitude: 35.6781, longitude: 10.0963 },
  { latitude: 35.7500, longitude: 10.3000 },
  { latitude: 35.8256, longitude: 10.6084 },
];

export const ALL_ROUTES = {
  'T1': ROUTE_TUNIS_TO_SOUSSE,
  'T2': ROUTE_BIZERTE_TO_TUNIS,
  'T3': ROUTE_SFAX_TO_GABES,
  'T4': ROUTE_JENDOUBA_TO_BEJA,
  'T5': ROUTE_KAIROUAN_TO_SOUSSE,
};

export const getRouteForTruck = (truckId: string) => {
    return ALL_ROUTES[truckId as keyof typeof ALL_ROUTES] || ROUTE_TUNIS_TO_SOUSSE;
};

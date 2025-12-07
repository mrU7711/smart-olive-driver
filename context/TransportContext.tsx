import React, { createContext, useState, useContext } from 'react';
import { Offer } from '@/utils/types';

export type TransportState = 'heading_to_pickup' | 'pre_departure_check' | 'in_transit';

interface TransportContextType {
  activeTransport: Offer | null;
  transportState: TransportState;
  startTransport: (offer: Offer) => void;
  arriveAtPickup: () => void;
  startJourney: () => void;
  completeTransport: () => void;
  isTransportActive: boolean;
}

const TransportContext = createContext<TransportContextType | undefined>(undefined);

export function TransportProvider({ children }: { children: React.ReactNode }) {
  const [activeTransport, setActiveTransport] = useState<Offer | null>(null);
  const [transportState, setTransportState] = useState<TransportState>('heading_to_pickup');

  const startTransport = (offer: Offer) => {
    setActiveTransport(offer);
    setTransportState('heading_to_pickup');
  };

  const arriveAtPickup = () => {
    setTransportState('pre_departure_check');
  };

  const startJourney = () => {
    setTransportState('in_transit');
  };

  const completeTransport = () => {
    setActiveTransport(null);
    setTransportState('heading_to_pickup');
  };

  return (
    <TransportContext.Provider value={{ 
      activeTransport, 
      transportState,
      startTransport, 
      arriveAtPickup,
      startJourney,
      completeTransport,
      isTransportActive: !!activeTransport 
    }}>
      {children}
    </TransportContext.Provider>
  );
}

export function useTransport() {
  const context = useContext(TransportContext);
  if (context === undefined) {
    throw new Error('useTransport must be used within a TransportProvider');
  }
  return context;
}

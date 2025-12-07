import React, { createContext, useState, useContext, useEffect } from 'react';
import { Offer } from '@/utils/types';
import offersData from '@/data/offers.json';

interface OffersContextType {
  offers: Offer[];
  acceptOffer: (id: string) => void;
  getOfferById: (id: string) => Offer | undefined;
}

const OffersContext = createContext<OffersContextType | undefined>(undefined);

export function OffersProvider({ children }: { children: React.ReactNode }) {
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    // Load initial data
    // In a real app, this might come from an API or local DB
    setOffers(offersData as Offer[]);
  }, []);

  const acceptOffer = (id: string) => {
    setOffers((prevOffers: Offer[]) => 
      prevOffers.map((offer: Offer) => 
        offer.id === id ? { ...offer, status: 'accepted' } : offer
      )
    );
  };

  const getOfferById = (id: string) => {
    return offers.find((o: Offer) => o.id === id);
  };

  return (
    <OffersContext.Provider value={{ offers, acceptOffer, getOfferById }}>
      {children}
    </OffersContext.Provider>
  );
}

export function useOffers() {
  const context = useContext(OffersContext);
  if (context === undefined) {
    throw new Error('useOffers must be used within an OffersProvider');
  }
  return context;
}

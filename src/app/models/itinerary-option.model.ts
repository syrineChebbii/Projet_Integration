import { Flight } from './flight.model';

export interface Hotel {
  id?: number;
  nom: string;  // Votre backend utilise 'nom' pas 'name'
  address?: string;
  city?: string;
  country?: string;
  description?: string;
  rating?: number;
  pricePerNight: number;
  imageUrl?: string;
  availableRooms?: number;
}

export interface Circuit {
  id?: number;
  nom: string;
  description: string;
  duree: number;
  prix: number;
  typeCircuit: 'CULTUREL' | 'AVENTURE' | 'DETENTE';
  itineraires?: Array<{
    id?: number;
    ville: string;
    lieu: string;
    ordre: number;
    jour: number;
    description?: string;
  }>;
}
export interface ItineraryOption {
  flight: Flight;
  hotel: Hotel;
  circuit: Circuit;
  score: number;
}

export interface ItineraryOption {
  flight?: Flight;
  hotel?: Hotel;
  circuit?: Circuit;
  score: number;
}

export interface UserPreferences {
  maxBudget: number;
  startDate: string;
  endDate: string;
  circuitType: string;
}

export interface Flight {
  id?: number;
  flightNumber: string;
  airline: Airline;
  departureAirport: Airport;
  arrivalAirport: Airport;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  price: number;
  availableSeats: number;
  aircraftType: string;
}

export interface Airline {
  id?: number;
  name: string;
  code: string;
}

export interface Airport {
  id?: number;
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Hotel {
  id?: number;
  nom: string;
  pricePerNight: number;
  rating?: number;
  // autres champs de votre modèle Hotel
}

export interface Circuit {
  id?: number;
  nom: string;
  description: string;
  duree: number;
  prix: number;
  typeCircuit: string;
  itineraires?: Itineraire[];
}

export interface Itineraire {
  id?: number;
  ville: string;
  lieu: string;
  ordre: number;
  jour: number;
  description: string;
}

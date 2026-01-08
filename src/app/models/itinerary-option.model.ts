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
  createdAt?: string;
}

export interface Airport {
  id?: number;
  code: string;
  name: string;
  city: string;
  country: string;
}

export interface Airline {
  id?: number;
  name: string;
  code: string;
}

export interface Hotel {
  nom: string;
  pricePerNight: number;
  rating?: number;
}

export interface Circuit {
  nom: string;
  duree: number;
  prix: number;
  itineraires: any[];
}

export interface ItineraryOption {
  flight: Flight;
  hotel: Hotel;
  circuit: Circuit;
  score: number;
}

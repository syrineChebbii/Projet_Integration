export interface Flight {
  id?: number;
  flightNumber: string;
  airline: {
    id?: number;
    name: string;
    code: string;
  };
  departureAirport: {
    id?: number;
    code: string;
    name: string;
    city: string;
    country: string;
  };
  arrivalAirport: {
    id?: number;
    code: string;
    name: string;
    city: string;
    country: string;
  };
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  price: number;
  availableSeats: number;
  aircraftType: string;
  createdAt?: string;
}

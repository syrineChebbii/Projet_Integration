export interface AdminFlight {
  id?: number;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  airlineId: number;
  airlineName?: string;
  airlineCode?: string;
  departureAirportId: number;
  departureAirportCode?: string;
  departureCity?: string;
  arrivalAirportId: number;
  arrivalAirportCode?: string;
  arrivalCity?: string;
  durationMinutes?: number;
  availableSeats?: number;
  totalSeats?: number;
  aircraftType?: string;
  status?: 'active' | 'pending' | 'cancelled';
  createdAt?: string;
}

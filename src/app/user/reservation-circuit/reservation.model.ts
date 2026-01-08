// reservation.model.ts
export interface Reservation {
  circuitId: number;
  startDate: string; // Format: "YYYY-MM-DD"
  travelers: number;
  notes?: string;
  pricePerPerson: number; // Obligatoire
}

export interface ReservationResponse {
  id: number;
  circuitId: number;
  startDate: string;
  travelers: number;
  notes?: string;
  pricePerPerson: number;
  userId: number;
}

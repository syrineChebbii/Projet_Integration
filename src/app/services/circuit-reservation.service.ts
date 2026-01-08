// src/app/services/circuit-reservation.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// src/app/services/circuit-reservation.service.ts (ajouter à la fin)


// Mettez à jour l'interface Circuit pour inclure les itinéraires
export interface Circuit {
  id: number;
  nom: string;
  description: string;
  duree: number;
  prix: number;
  typeCircuit: string;
  itineraires?: Itineraire[]; // Ajoutez ceci
}
export interface Itineraire {
  id?: number;
  jour: number;
  ordre: number;
  lieu: string;
  description?: string;
  ville?: string;
  heureDebut?: string;
  heureFin?: string;
  circuit?: Circuit;
}
export interface CircuitReservationRequest {
  circuitId: number;
  departureDate: string;
  participants: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  pickupPoint?: string;
  pickupZone?: string;
  promoCode?: string;
  participantsList: ParticipantInfo[];
}


export interface ParticipantInfo {
  firstName: string;
  lastName: string;
  idType?: string;
  idNumber?: string;
  userId?: number;
}

export interface CircuitReservationResponse {
  id: number;
  reservationNumber: string;
  circuit: {
    id: number;
    nom: string;
    description: string;
    duree: number;
    prix: number;
    typeCircuit: string;
  };
  departureDate: string;
  participants: number;
  duration: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  pickupPoint?: string;
  pickupZone?: string;
  promoCode?: string;
  totalPrice: number;
  discountAmount: number;
  finalPrice: number;
  status: string;
  createdAt: string;
  participantsList: {
    firstName: string;
    lastName: string;
    idType?: string;
    idNumber?: string;
  }[];
}

export interface CircuitReservationSummary {
  id: number;
  reservationNumber: string;
  circuitName: string;
  departureDate: string;
  participants: number;
  finalPrice: number;
  status: string;
  contactName: string;
  contactEmail: string;
}



export interface StripeCheckoutRequest {
  amount: number;
  currency: string;
  customerEmail: string;
  successUrl?: string;
  cancelUrl?: string;
  reservationId: number;
}

export interface StripeCheckoutResponse {
  success: boolean;
  sessionId: string;
  checkoutUrl: string;
  publicKey: string;
  amount: number;
  currency: string;
  reservationId: number;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class CircuitReservationService {
  private apiUrl = 'http://localhost:8081/api';
  private circuitApiUrl = 'http://localhost:8081/api/admin/circuits';

  constructor(private http: HttpClient) {}

  // Circuits
  getAllCircuits(): Observable<Circuit[]> {
    return this.http.get<Circuit[]>(this.circuitApiUrl);
  }

  getCircuitById(id: number): Observable<Circuit> {
    return this.http.get<Circuit>(`${this.circuitApiUrl}/${id}`);
  }

  // Réservations
  createReservation(request: CircuitReservationRequest, userId?: number): Observable<CircuitReservationResponse> {
    let url = `${this.apiUrl}/circuit-reservations`;
    if (userId) {
      url += `?userId=${userId}`;
    }
    return this.http.post<CircuitReservationResponse>(url, request);
  }

  getReservation(id: number): Observable<CircuitReservationResponse> {
    return this.http.get<CircuitReservationResponse>(`${this.apiUrl}/circuit-reservations/${id}`);
  }

  getReservationByNumber(reservationNumber: string): Observable<CircuitReservationResponse> {
    return this.http.get<CircuitReservationResponse>(`${this.apiUrl}/circuit-reservations/number/${reservationNumber}`);
  }

  getUserReservations(userId: number): Observable<CircuitReservationSummary[]> {
    return this.http.get<CircuitReservationSummary[]>(`${this.apiUrl}/circuit-reservations/user/${userId}`);
  }

  getReservationsByEmail(email: string): Observable<CircuitReservationSummary[]> {
    return this.http.get<CircuitReservationSummary[]>(`${this.apiUrl}/circuit-reservations/email/${email}`);
  }

  cancelReservation(id: number, reason: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/circuit-reservations/${id}/cancel`, null, {
      params: { reason }
    });
  }

  checkAvailability(circuitId: number, departureDate: string, participants: number): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/circuit-reservations/check-availability`, {
      params: {
        circuitId: circuitId.toString(),
        departureDate,
        participants: participants.toString()
      }
    });
  }

  // Stripe
  createStripeSession(request: StripeCheckoutRequest): Observable<StripeCheckoutResponse> {
    return this.http.post<StripeCheckoutResponse>(`${this.apiUrl}/circuit-stripe/create-checkout`, request);
  }

  checkPaymentStatus(sessionId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/circuit-stripe/check-payment/${sessionId}`);
  }

  verifyAndSendEmail(sessionId: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/circuit-stripe/verify-and-send-email/${sessionId}`, {});
  }
}

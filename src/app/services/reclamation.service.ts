import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// INTERFACE CORRECTE POUR LE BACKEND SPRING BOOT
export interface ReclamationRequest {
  serviceType: string;           // OBLIGATOIRE
  fullName: string;              // OBLIGATOIRE
  email: string;                 // OBLIGATOIRE
  phone: string;                 // OBLIGATOIRE
  reservationNumber?: string;    // OPTIONNEL
  hotelName?: string;            // OPTIONNEL
  checkInDate?: string;          // OPTIONNEL (format: "2024-12-15")
  checkOutDate?: string;         // OPTIONNEL (format: "2024-12-20")
  subject: string;               // OBLIGATOIRE
  description: string;           // OBLIGATOIRE
  priority: string;              // OBLIGATOIRE ("LOW", "MEDIUM", "HIGH")
}

export interface ReclamationResponse {
  success: boolean;
  message: string;
  referenceNumber?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReclamationService {
  private apiUrl = 'http://localhost:8081/api/reclamations';

  constructor(private http: HttpClient) {}

  // ENVOIE DIRECTEMENT L'OBJET JSON (pas de FormData)
  submitReclamation(reclamation: ReclamationRequest): Observable<ReclamationResponse> {
    return this.http.post<ReclamationResponse>(this.apiUrl, reclamation);
  }

  // MÉTHODES SUPPLEMENTAIRES
  getAllReclamations(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getReclamationByReference(referenceNumber: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${referenceNumber}`);
  }

  updateStatus(referenceNumber: string, status: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${referenceNumber}/status?status=${status}`, {});
  }
}
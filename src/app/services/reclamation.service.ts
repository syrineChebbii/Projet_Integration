import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ReclamationRequest {
  serviceType: string;
  fullName: string;
  email: string;
  phone: string;
  reservationNumber?: string;
  hotelName?: string;
  checkInDate?: string;
  checkOutDate?: string;
  subject: string;
  description: string;
  priority: string;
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

  submitReclamation(reclamation: ReclamationRequest): Observable<ReclamationResponse> {
    return this.http.post<ReclamationResponse>(this.apiUrl, reclamation);
  }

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

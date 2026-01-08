// itinerary.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ItineraryResponse {
  circuit: any; // ou définir une interface plus précise
  itineraires: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ItineraryService {
  private apiUrl = 'http://localhost:8081/api/itinerary/optimized';

  constructor(private http: HttpClient) {}

  getOptimizedItinerary(data: {startDate: string, endDate: string, typeCircuit: string}): Observable<ItineraryResponse> {
    return this.http.post<ItineraryResponse>(this.apiUrl, data);
  }
}

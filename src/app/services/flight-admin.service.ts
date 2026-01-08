import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AdminFlight } from '../admin/flight/flight.model';

@Injectable({
  providedIn: 'root'
})
export class FlightAdminService {

  private apiUrl = 'http://localhost:8081/api/admin/flights';

  constructor(private http: HttpClient) {}

  getAllFlights(): Observable<AdminFlight[]> {
    return this.http.get<AdminFlight[]>(this.apiUrl);
  }

  getFlightById(id: number): Observable<AdminFlight> {
    return this.http.get<AdminFlight>(`${this.apiUrl}/${id}`);
  }

  createFlight(flight: AdminFlight): Observable<AdminFlight> {
    return this.http.post<AdminFlight>(this.apiUrl, flight);
  }

  updateFlight(id: number, flight: AdminFlight): Observable<AdminFlight> {
    return this.http.put<AdminFlight>(`${this.apiUrl}/${id}`, flight);
  }

  deleteFlight(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

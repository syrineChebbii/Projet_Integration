import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Flight {
  id: number;
  from: string;
  to: string;
  departureDate: string;
  returnDate?: string;
  airline: string;
  price: number;
  duration: string;
}

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  constructor() { }

  // Pour commencer, on renvoie des données fictives
  searchFlights(params: any): Observable<Flight[]> {
    const mockFlights: Flight[] = [
      { id: 1, from: 'CDG', to: 'JFK', departureDate: params.departureDate, airline: 'Air France', price: 450, duration: '8h30' },
      { id: 2, from: 'CDG', to: 'JFK', departureDate: params.departureDate, airline: 'Delta', price: 470, duration: '8h45' }
    ];
    return of(mockFlights);
  }
}

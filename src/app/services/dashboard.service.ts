// src/app/services/dashboard.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

export interface DashboardStats {
  totalFlights: number;
  totalHotels: number;
  totalCars: number;
  totalTrains: number;
  totalUsers: number;
  totalBookings: number;
  revenueTotal: number;
  occupancyRate: number;
  monthlyRevenue?: number[];
  topAirlines?: AirlineStats[];
  topHotels?: HotelStats[];
}

export interface AirlineStats {
  name: string;
  flightsCount: number;
  totalRevenue: number;
  occupancyRate: number;
}

export interface HotelStats {
  name: string;
  city: string;
  occupancyRate: number;
  totalRevenue: number;
  rating: number;
}

export interface RecentBooking {
  id: number;
  type: 'FLIGHT' | 'HOTEL' | 'CAR' | 'TRAIN';
  description: string;
  customerName: string;
  date: string;
  amount: number;
  status: string;
}

export interface PopularDestination {
  growthRate: any;
  trend: any;
  city: string;
  country: string;
  bookingsCount: number;
  averageRating: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {
    console.log('DashboardService initialisé avec URL:', this.apiUrl);
  }

  // Récupère toutes les statistiques en un seul appel
  getDashboardStats(): Observable<DashboardStats> {
    console.log('Appel API: getDashboardStats()');

    return forkJoin({
      flights: this.http.get<number>(`${this.apiUrl}/flights/count`),
      hotels: this.http.get<number>(`${this.apiUrl}/hotels/count`),
      cars: this.http.get<number>(`${this.apiUrl}/cars/count`),
      trains: this.http.get<number>(`${this.apiUrl}/trains/count`),
      users: this.http.get<number>(`${this.apiUrl}/users/count`),
      bookings: this.http.get<number>(`${this.apiUrl}/bookings/count`),
      revenue: this.http.get<number>(`${this.apiUrl}/revenue/total`),
      occupancy: this.http.get<number>(`${this.apiUrl}/hotels/occupancy/average`),
      airlineStats: this.http.get<AirlineStats[]>(`${this.apiUrl}/flights/stats/airlines`),
      hotelStats: this.http.get<HotelStats[]>(`${this.apiUrl}/hotels/stats/top`),
      monthlyRevenue: this.http.get<number[]>(`${this.apiUrl}/revenue/monthly/2024`)
    }).pipe(
      map(response => {
        console.log('Réponse API Dashboard:', response);
        return {
          totalFlights: response.flights || 0,
          totalHotels: response.hotels || 0,
          totalCars: response.cars || 0,
          totalTrains: response.trains || 0,
          totalUsers: response.users || 0,
          totalBookings: response.bookings || 0,
          revenueTotal: response.revenue || 0,
          occupancyRate: response.occupancy || 0,
          monthlyRevenue: response.monthlyRevenue || [],
          topAirlines: response.airlineStats || [],
          topHotels: response.hotelStats || []
        };
      })
    );
  }

  // Récupère les réservations récentes
  getRecentBookings(): Observable<RecentBooking[]> {
    console.log('Appel API: getRecentBookings()');
    return this.http.get<RecentBooking[]>(`${this.apiUrl}/bookings/recent`);
  }

  // Récupère les destinations populaires
  getPopularDestinations(): Observable<PopularDestination[]> {
    console.log('Appel API: getPopularDestinations()');
    return this.http.get<PopularDestination[]>(`${this.apiUrl}/destinations/popular`);
  }

  // Récupère le revenu mensuel par année
  getMonthlyRevenue(year: string): Observable<number[]> {
    console.log('Appel API: getMonthlyRevenue() pour année', year);
    return this.http.get<number[]>(`${this.apiUrl}/revenue/monthly/${year}`);
  }

  // Récupère les statistiques par compagnie aérienne
  getAirlineStats(): Observable<AirlineStats[]> {
    console.log('Appel API: getAirlineStats()');
    return this.http.get<AirlineStats[]>(`${this.apiUrl}/flights/stats/airlines`);
  }

  // Récupère les statistiques des hôtels
  getHotelStats(): Observable<HotelStats[]> {
    console.log('Appel API: getHotelStats()');
    return this.http.get<HotelStats[]>(`${this.apiUrl}/hotels/stats/top`);
  }

  // Méthode de test de connexion
  testConnection(): Observable<string> {
    console.log('Test de connexion API');
    return this.http.get(`${this.apiUrl}/flights/count`, { responseType: 'text' });
  }
}

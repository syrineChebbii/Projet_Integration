import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = 'http://localhost:8081/api/cars';

  constructor(private http: HttpClient) { }

  // Récupérer toutes les voitures
  getAllCars(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Rechercher des voitures
  searchCars(searchRequest: any): Observable<any[]> {
    return this.http.post<any[]>(`${this.apiUrl}/search`, searchRequest);
  }

  // Récupérer une voiture par ID
  getCarById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Test de l'API
  testApi(): Observable<string> {
    return this.http.get(`${this.apiUrl}/test`, { responseType: 'text' });
  }
}
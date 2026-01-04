// src/app/services/train.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Station {
  id: number;
  code: string;
  name: string;
  city: string;
  address: string;
}

export interface SearchRequestDTO {
  from: string;
  to: string;
  passengers: number;
  date?: string;
}

export interface TrainResponseDTO {
  id: number;
  number: string;
  departureStation: string;
  arrivalStation: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  class: string;
  availableSeats: number;
  type: string;
  departureStationCode: string;
  arrivalStationCode: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrainService {
  // CORRECTION : Port 8081 au lieu de 8080
  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  // Récupérer toutes les stations
  getAllStations(): Observable<Station[]> {
    return this.http.get<Station[]>(`${this.apiUrl}/stations`);
  }

  // Rechercher des trains
  searchTrains(searchRequest: SearchRequestDTO): Observable<TrainResponseDTO[]> {
    return this.http.post<TrainResponseDTO[]>(`${this.apiUrl}/trains/search`, searchRequest);
  }

  getAllTrains(): Observable<TrainResponseDTO[]> {
    return this.http.get<TrainResponseDTO[]>(`${this.apiUrl}/trains`);
  }

  getTrainById(id: number): Observable<TrainResponseDTO> {
    return this.http.get<TrainResponseDTO>(`${this.apiUrl}/trains/${id}`);
  }
}
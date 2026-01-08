import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HotelDTO {
  id?: number;
  name: string;
  address: string;
  city: string;
  country: string;
  description?: string;
  rating?: number;
  pricePerNight: number;
  imageUrl?: string;
  amenities?: string[];
  availableRooms?: number;
}

@Injectable({
  providedIn: 'root'
})
export class HotelService {

  private baseUrl = 'http://localhost:8081/api/admin/hotels'; // adapte le port si nécessaire

  constructor(private http: HttpClient) {}

  getAllHotels(): Observable<HotelDTO[]> {
    return this.http.get<HotelDTO[]>(this.baseUrl);
  }

  getHotelById(id: number): Observable<HotelDTO> {
    return this.http.get<HotelDTO>(`${this.baseUrl}/${id}`);
  }

  createHotel(hotel: HotelDTO): Observable<HotelDTO> {
    return this.http.post<HotelDTO>(this.baseUrl, hotel);
  }

  updateHotel(id: number, hotel: HotelDTO): Observable<HotelDTO> {
    return this.http.put<HotelDTO>(`${this.baseUrl}/${id}`, hotel);
  }

  deleteHotel(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoriService {

  private apiUrl = 'http://localhost:8081/api/favoris';

  constructor(private http: HttpClient) {}

  toggleFavori(userId: number, circuitId: number): Observable<void> {
    const params = new HttpParams().set('userId', userId);
    return this.http.post<void>(`${this.apiUrl}/${circuitId}`, null, { params });
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserPreferences } from '../models/user-preferences.model';
import { ItineraryOption } from '../models/itinerary-option.model';

@Injectable({
  providedIn: 'root'
})
export class AiService {

  private baseUrl = 'http://localhost:8081/api/ai';

  constructor(private http: HttpClient) {}

  getTopItineraries(prefs: UserPreferences): Observable<ItineraryOption[]> {
    return this.http.post<ItineraryOption[]>(`${this.baseUrl}/top-suggestions`, prefs);
  }
}

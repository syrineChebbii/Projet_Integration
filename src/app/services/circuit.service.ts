import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Observable} from 'rxjs';


export enum TypeCircuit {
  CULTUREL = 'CULTUREL',
  AVENTURE = 'AVENTURE',
  DETENTE = 'DETENTE'
}

export interface Itineraire {
  id?: number;
  ville: string;
  lieu: string;
  ordre: number;
  jour: number;        // Ajoutez jour
  description: string;
}

export interface Circuit {
  id?: number;
  nom: string;
  description: string;
  duree: number;
  prix: number;
  typeCircuit: TypeCircuit;
  itineraires: Itineraire[];
}

@Injectable({
  providedIn: 'root'
})
export class CircuitService {

  private baseUrl = 'http://localhost:8081/api/admin/circuits';

  constructor(private http: HttpClient) {
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('token'); // ou là où tu stockes le JWT
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      })
    };
  }

  getAllCircuits(): Observable<Circuit[]> {
    return this.http.get<Circuit[]>(this.baseUrl, this.getAuthHeaders());
  }

  getCircuitById(id: number): Observable<Circuit> {
    return this.http.get<Circuit>(`${this.baseUrl}/${id}`, this.getAuthHeaders());
  }

  createCircuit(circuit: Circuit): Observable<Circuit> {
    return this.http.post<Circuit>(this.baseUrl, circuit, this.getAuthHeaders());
  }

  updateCircuit(id: number, circuit: Circuit): Observable<Circuit> {
    return this.http.put<Circuit>(`${this.baseUrl}/${id}`, circuit, this.getAuthHeaders());
  }

  deleteCircuit(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, this.getAuthHeaders());
  }

  getRecommendedCircuits(userId: number): Observable<Circuit[]> {
    return this.http.get<Circuit[]>(`http://localhost:8081/api/circuits/recommendations?userId=${userId}`, this.getAuthHeaders());
  }

}

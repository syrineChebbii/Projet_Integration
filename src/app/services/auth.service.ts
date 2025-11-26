import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface User {
  id?: number;
  nom?: string;
  prenom?: string;
  email?: string;
  sexe?: string;
  nationalite?: string;
  dateNaissance?: string;
  typePieceIdentite?: string;
  numeroPieceIdentite?: string;
  motDePasse?: string; // pour l'inscription et login
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authUrl = 'http://localhost:8081/api/auth'; // Inscription & login
  private userUrl = 'http://localhost:8081/api/user'; // Profil

  constructor(private http: HttpClient) {}

  // -------------------
  // Inscription
  // -------------------
  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.authUrl}/register`, user);
  }

  // -------------------
  // Login
  // -------------------
  login(email: string, motDePasse: string): Observable<any> {
    return this.http.post<any>(`${this.authUrl}/login`, { email, motDePasse }).pipe(
      tap(response => {
        // Stocker des informations dans le localStorage si nécessaire
        if (response) {
          localStorage.setItem('currentUser', JSON.stringify(response));
        }
      })
    );
  }

  // -------------------
  // Profil - SUPPRIMER withCredentials: true
  // -------------------
  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/me`);
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.userUrl}/update`, user);
  }

  // -------------------
  // Logout - MODIFIÉ car pas d'endpoint logout dans votre backend
  // -------------------
  logout(): void {
    // Supprimer les données du localStorage
    localStorage.removeItem('currentUser');
    // Rediriger vers la page de login
    window.location.href = '/login';
  }

  // -------------------
  // Vérifier si l'utilisateur est connecté
  // -------------------
  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  // -------------------
  // Récupérer l'utilisateur courant depuis le localStorage
  // -------------------
  getCurrentUserFromStorage(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  // -------------------
  // Login Google - CORRIGÉ (bonne URL)
  // -------------------
  loginWithGoogle(): void {
    window.location.href = 'http://localhost:8081/oauth2/authorization/google';
  }
}
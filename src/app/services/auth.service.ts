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

export interface LoginResponse {
  email: string;
  role: string;
  token: string;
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
  login(email: string, motDePasse: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/login`, { email, motDePasse }).pipe(
      tap(response => {
        this.storeAuthData(response);
      })
    );
  }

  private storeAuthData(authData: LoginResponse): void {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('auth_token', authData.token);
    localStorage.setItem('user_email', authData.email);
    localStorage.setItem('user_role', authData.role);
    localStorage.setItem('auth_data', JSON.stringify(authData));
  }

  // -------------------
  // Profil - SUPPRIMER withCredentials: true
  // -------------------
  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.userUrl}/me`, { headers: this.getAuthHeaders() });
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.userUrl}/update`, user, { headers: this.getAuthHeaders() });
  }

  // -------------------
  // Logout - MODIFIÉ car pas d'endpoint logout dans votre backend
  // -------------------
  logout(): void {
    // Supprimer les données du localStorage
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_role');
    localStorage.removeItem('auth_data');
    // Rediriger vers la page de login
    window.location.href = '/login';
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

  // -------------------
  // Récupérer le token
  // -------------------
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // -------------------
  // Récupérer le rôle
  // -------------------
  getRole(): string | null {
    return localStorage.getItem('user_role');
  }

  // -------------------
  // Récupérer l'email
  // -------------------
  getEmail(): string | null {
    return localStorage.getItem('user_email');
  }

  // -------------------
  // Récupérer toutes les données d'authentification
  // -------------------
  getAuthData(): LoginResponse | null {
    const authData = localStorage.getItem('auth_data');
    return authData ? JSON.parse(authData) : null;
  }

  // -------------------
  // Vérifier si l'utilisateur est connecté
  // -------------------
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // -------------------
  // Vérifier si l'utilisateur est admin
  // -------------------
  isAdmin(): boolean {
    return this.getRole() === 'ROLE_ADMIN';
  }

  // -------------------
  // Profil utilisateur avec en-têtes d'authentification
  // -------------------
  private getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    if (token) {
      return new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      });
    }
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }
}
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8081/api/admin/users';

  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Admin-Email': 'rihabchourou55@gmail.com'
    });
  }

  // GET all users
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  // GET user by id
  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // ========== MÉTHODES DE MISE À JOUR ==========

  // Méthode UPDATE user existante (conservée pour la compatibilité)
  updateUser(id: number, user: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, user, { headers: this.getHeaders() });
  }

  // Nouvelle méthode UPDATE avec notification
  updateUserWithNotification(id: number, user: any, sendNotification: boolean = true): Observable<any> {
    const requestData = {
      ...user,
      metadata: {
        sendNotification,
        updatedAt: new Date().toISOString(),
        notifyUser: sendNotification
      }
    };

    return this.http.put<any>(`${this.apiUrl}/${id}`, requestData, {
      headers: this.getHeaders()
    });
  }

  // DELETE user
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // ========== MÉTHODES DE NOTIFICATION ==========

  // Nouvelle méthode pour envoyer une notification de mise à jour
  sendUpdateNotification(userId: number, notificationData: any): Observable<any> {
    const headers = this.getHeaders();

    // Si vous avez un endpoint spécifique pour les notifications
    // return this.http.post(`${this.apiUrl}/${userId}/notify-update`, notificationData, { headers });

    // Sinon, utilisez l'endpoint d'email existant
    const emailData = {
      toEmail: notificationData.userEmail, // Assurez-vous d'avoir l'email dans notificationData
      subject: 'Modification de votre compte',
      message: this.formatNotificationMessage(notificationData)
    };

    return this.sendEmailToUser(emailData, 'rihabchourou55@gmail.com');
  }

  // Méthode helper pour formater le message de notification
  private formatNotificationMessage(notificationData: any): string {
    const { changes, updatedAt } = notificationData;

    let message = `<h2>Modification de votre compte</h2>
                  <p>Bonjour,</p>
                  <p>Vos informations de compte ont été mises à jour :</p><ul>`;

    if (changes && Object.keys(changes).length > 0) {
      Object.entries(changes).forEach(([field, data]: [string, any]) => {
        message += `<li><strong>${this.getFieldLabel(field)}</strong> :
                   ${data.oldValue || 'Non défini'} → ${data.newValue || 'Non défini'}</li>`;
      });
    } else {
      message += `<li>Des modifications ont été apportées à votre profil</li>`;
    }

    message += `</ul>
               <p>Date de modification : ${new Date(updatedAt).toLocaleDateString('fr-FR')}</p>
               <p>Si vous n'avez pas effectué ces modifications, veuillez contacter le support.</p>
               <p>Cordialement,<br>L'équipe de support</p>`;

    return message;
  }

  // Helper pour les labels des champs
  private getFieldLabel(field: string): string {
    const labels: { [key: string]: string } = {
      nom: 'Nom',
      prenom: 'Prénom',
      email: 'Email',
      sexe: 'Sexe',
      date_naissance: 'Date de naissance',
      nationalite: 'Nationalité',
      role: 'Rôle',
      actif: 'Statut du compte',
      type_piece_identite: 'Type de pièce d\'identité',
      numero_piece_identite: 'Numéro de pièce d\'identité'
    };

    return labels[field] || field;
  }

  // Méthode pour envoyer une notification de confirmation de changement
  sendChangeConfirmationNotification(userId: number, changes: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/${userId}/confirm-changes`,
      {
        changes,
        timestamp: new Date().toISOString(),
        action: 'PROFILE_UPDATE'
      },
      { headers: this.getHeaders() }
    );
  }

  // ========== MÉTHODES D'EMAIL EXISTANTES ==========

  sendEmailToUser(emailData: any, adminEmail: string) {
    const headers = this.getHeaders()
      .set('X-Admin-Email', adminEmail);

    return this.http.post(
      `http://localhost:8081/api/admin/send-email`,
      emailData,
      { headers }
    );
  }

  sendEmailToUserSimulation(emailData: any) {
    // Version simulation sans appel API
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({
          success: true,
          message: 'Email simulé envoyé avec succès',
          data: {
            to: emailData.toEmail,
            subject: emailData.subject,
            sentAt: new Date().toISOString()
          }
        });
        observer.complete();
      }, 1000);
    });
  }

  // ========== MÉTHODE DE SIMULATION DE NOTIFICATION ==========

  // Méthode de simulation pour tester sans backend
  simulateNotification(userId: number, notificationData: any): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        console.log('Notification simulée:', {
          userId,
          notificationData,
          timestamp: new Date().toISOString()
        });

        observer.next({
          success: true,
          message: 'Notification simulée envoyée avec succès',
          notificationId: `sim-${Date.now()}`,
          sentAt: new Date().toISOString()
        });
        observer.complete();
      }, 1500);
    });
  }

  // Méthode combinée qui essaie d'abord la vraie notification, puis la simulation
  sendNotificationSafe(userId: number, notificationData: any): Observable<any> {
    // Si vous voulez toujours utiliser la simulation d'abord
    return this.simulateNotification(userId, notificationData);

    // Ou pour essayer la vraie API et fallback sur simulation
    /*
    return this.sendUpdateNotification(userId, notificationData).pipe(
      catchError(error => {
        console.warn('API de notification échouée, utilisation de la simulation', error);
        return this.simulateNotification(userId, notificationData);
      })
    );
    */
  }

  createUser(user: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}`,
      user,
      { headers: this.getHeaders() }
    );
  }


}

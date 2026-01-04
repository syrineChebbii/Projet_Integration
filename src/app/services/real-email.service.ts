import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RealEmailService {

  private apiUrl = 'http://localhost:8081/api/emails';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // Envoyer une notification de modification de profil
  sendProfileUpdateNotification(userEmail: string, changes: any): Observable<any> {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    const emailData = {
      toEmail: userEmail,
      subject: 'Modification de votre compte VoyageApp',
      message: this.formatEmailContent(changes)
    };

    return this.http.post(
      'http://localhost:8081/api/emails/send-profile-update',
      emailData,
      { headers }
    );
  }

  // Tester la configuration email
  testEmailConfiguration(): Observable<any> {
    return this.http.get(`${this.apiUrl}/test-config`);
  }

  // Formater le contenu HTML de l'email
  private formatEmailContent(changes: any): string {
    const changesTable = Object.entries(changes)
      .map(([field, data]: [string, any]) => `
        <tr style="border-bottom: 1px solid #e0e0e0;">
          <td style="padding: 12px 0; font-weight: bold; color: #333;">
            ${this.getFieldLabel(field)}
          </td>
          <td style="padding: 12px 15px; color: #666;">
            ${data.oldValue || 'Non défini'}
          </td>
          <td style="padding: 12px 15px; color: #2c3e50; font-weight: bold;">
            ${data.newValue || 'Non défini'}
          </td>
        </tr>
      `).join('');

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Notification de modification de compte</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th { background: #f8f9fa; padding: 15px; text-align: left; color: #495057; }
          .footer { background: #f8f9fa; padding: 20px; text-align: center; color: #6c757d; font-size: 14px; }
          .alert { background: #fff3cd; border: 1px solid #ffeaa7; color: #856404; padding: 15px; border-radius: 5px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Modification de votre compte</h1>
            <p>VoyageApp - Notification de sécurité</p>
          </div>

          <div class="content">
            <p>Bonjour,</p>

            <p>Votre compte VoyageApp a été mis à jour avec les informations suivantes :</p>

            <table>
              <thead>
                <tr>
                  <th>Information</th>
                  <th>Ancienne valeur</th>
                  <th>Nouvelle valeur</th>
                </tr>
              </thead>
              <tbody>
                ${changesTable}
              </tbody>
            </table>

            <div class="alert">
              <strong>Date de modification :</strong> ${new Date().toLocaleDateString('fr-FR')}<br>
              <strong>Heure :</strong> ${new Date().toLocaleTimeString('fr-FR')}
            </div>

            <p>Si vous n'avez pas effectué ces modifications, veuillez :</p>
            <ol>
              <li>Changer immédiatement votre mot de passe</li>
              <li>Contacter notre support à support@voyageapp.com</li>
              <li>Signaler cette activité suspecte</li>
            </ol>

            <p>Pour des raisons de sécurité, nous vous recommandons de :</p>
            <ul>
              <li>Activer l'authentification à deux facteurs</li>
              <li>Vérifier régulièrement votre activité de compte</li>
              <li>Ne jamais partager vos identifiants</li>
            </ul>

            <p>Merci,<br>L'équipe VoyageApp</p>
          </div>

          <div class="footer">
            <p>© ${new Date().getFullYear()} VoyageApp. Tous droits réservés.</p>
            <p>Cette notification est envoyée automatiquement pour votre sécurité.</p>
            <p>Support : support@voyageapp.com | Tél : +33 1 23 45 67 89</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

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
      numero_piece_identite: 'Numéro de pièce'
    };
    return labels[field] || field;
  }
}

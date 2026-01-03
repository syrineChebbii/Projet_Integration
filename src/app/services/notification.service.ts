import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  // Pour les notifications toast (style snackbar)
  private toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    background: '#ffffff',
    color: '#2c3e50',
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    }
  });

  constructor() {}

  // Notification de succès (remplace le snackbar)
  showSuccess(message: string): void {
    this.toast.fire({
      icon: 'success',
      title: message,
      iconColor: '#4CAF50',
      background: '#f8f9fa'
    });
  }

  // Notification d'erreur (remplace le snackbar)
  showError(message: string): void {
    this.toast.fire({
      icon: 'error',
      title: message,
      iconColor: '#F44336',
      background: '#f8f9fa'
    });
  }

  // NOUVELLES MÉTHODES POUR LES EMAILS

  // Demander confirmation pour envoyer un email
  async confirmEmailNotification(changesCount: number): Promise<boolean> {
    const result = await Swal.fire({
      title: 'Notification par email',
      html: `
        <div style="text-align: center; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
            <i class="fas fa-envelope" style="color: white; font-size: 28px;"></i>
          </div>
          <h3 style="color: #2c3e50; margin-bottom: 10px;">${changesCount} modification(s)</h3>
          <p style="color: #666; margin-bottom: 20px;">Voulez-vous notifier l'utilisateur par email ?</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonColor: '#667eea',
      cancelButtonColor: '#718096',
      confirmButtonText: 'Envoyer l\'email',
      cancelButtonText: 'Sauvegarder seulement',
      showDenyButton: true,
      denyButtonText: 'Voir les détails',
      denyButtonColor: '#ff9800',
      width: 450,
      backdrop: 'rgba(0,0,0,0.4)'
    });

    // Retourne vrai si l'utilisateur confirme l'envoi d'email
    return result.isConfirmed;
  }

  // Afficher les détails des modifications
  async showChangesDetails(changes: any): Promise<boolean> {
    const changesList = Object.entries(changes)
      .map(([field, data]: [string, any]) =>
        `<div style="margin-bottom: 12px; padding: 12px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #667eea;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
            <strong style="color: #2c3e50;">${this.getFieldLabel(field)}</strong>
            <span style="color: #667eea; font-size: 12px;">
              <i class="fas fa-arrow-right"></i>
            </span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 14px;">
            <span style="color: #718096; background: #e2e8f0; padding: 4px 8px; border-radius: 4px; flex: 1; margin-right: 5px;">
              ${data.oldValue || 'Non défini'}
            </span>
            <span style="color: #2c3e50; background: #dbeafe; padding: 4px 8px; border-radius: 4px; flex: 1; margin-left: 5px;">
              ${data.newValue || 'Non défini'}
            </span>
          </div>
        </div>`
      )
      .join('');

    const result = await Swal.fire({
      title: '<i class="fas fa-list" style="color: #667eea; margin-right: 10px;"></i>Détail des modifications',
      html: `
        <div style="max-height: 350px; overflow-y: auto; padding: 10px;">
          ${changesList}
        </div>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#667eea',
      cancelButtonColor: '#718096',
      confirmButtonText: 'Envoyer l\'email',
      cancelButtonText: 'Sauvegarder seulement',
      width: 500,
      backdrop: 'rgba(0,0,0,0.4)'
    });

    return result.isConfirmed;
  }

  // Notification quand l'email est envoyé
  showEmailSentSuccess(email: string): void {
    Swal.fire({
      icon: 'success',
      title: '<i class="fas fa-paper-plane" style="margin-right: 10px;"></i>Email envoyé !',
      html: `
        <div style="text-align: center; padding: 20px;">
          <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
            <i class="fas fa-check" style="color: white; font-size: 32px;"></i>
          </div>
          <h3 style="color: #2c3e50; margin-bottom: 10px;">Notification envoyée</h3>
          <p style="color: #666; margin-bottom: 20px;">L'utilisateur a été notifié par email :</p>
          <div style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%); padding: 15px; border-radius: 10px; border: 2px solid #c3dafe;">
            <i class="fas fa-envelope" style="color: #667eea; margin-right: 10px;"></i>
            <span style="font-family: 'Courier New', monospace; font-weight: bold; color: #2c3e50;">${email}</span>
          </div>
        </div>
      `,
      timer: 4000,
      showConfirmButton: false,
      background: '#ffffff'
    });
  }

  // Notification de sauvegarde réussie sans email
  showSaveSuccess(message: string = 'Modifications sauvegardées'): void {
    Swal.fire({
      icon: 'success',
      title: 'Succès',
      text: message,
      timer: 2000,
      showConfirmButton: false,
      position: 'center'
    });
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
      type_piece_identite: 'Type de pièce',
      numero_piece_identite: 'Numéro de pièce'
    };
    return labels[field] || field;
  }
}

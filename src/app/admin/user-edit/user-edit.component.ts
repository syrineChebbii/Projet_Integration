import {Component, OnInit, ViewChild} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { RealEmailService } from '../../services/real-email.service'; // SERVICE D'EMAIL RÉEL
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-user-edit',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './user-edit.component.html'
})
export class UserEditComponent implements OnInit {

  user: any = {};
  id!: number;
  today: Date = new Date();
  isSaving: boolean = false;
  @ViewChild('userForm') userForm: any;
  currentDateTime = new Date();
  // NOUVELLES PROPRIÉTÉS AJOUTÉES
  originalUserData: any = {}; // Pour stocker les données originales

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private realEmailService: RealEmailService, // NOUVEAU SERVICE D'EMAIL RÉEL
    public router: Router
  ) {}

  // ========== MÉTHODE EXISTANTE (NE PAS MODIFIER) ==========
  updateUser() {
    this.userService.updateUser(this.id, this.user).subscribe(() => {
      alert('Utilisateur modifié');
      this.router.navigate(['/admin/users']);
    });
  }

  // ========== NOUVELLE MÉTHODE AVEC NOTIFICATION ==========
  updateUserWithNotification() {
    // 1. Détecter les changements
    const changes = this.detectChanges(this.originalUserData, this.user);
    const changeCount = Object.keys(changes).length;

    // 2. Si aucun changement, utiliser la méthode normale
    if (changeCount === 0) {
      this.updateUser();
      return;
    }

    // 3. Demander confirmation avec SweetAlert2
    Swal.fire({
      title: 'Confirmer les modifications',
      html: `
        <div style="text-align: left;">
          <p>Vous avez apporté <strong>${changeCount}</strong> modification(s) :</p>
          <div style="max-height: 200px; overflow-y: auto; border: 1px solid #e0e0e0; padding: 10px; border-radius: 5px; background: #f9f9f9;">
            ${Object.entries(changes).map(([key, value]: [string, any]) =>
        `<div style="margin-bottom: 8px;">
                <strong>${this.getFieldLabel(key)}</strong><br>
                <span style="color: #666; font-size: 0.9em;">
                  ${value.oldValue || 'Vide'} → ${value.newValue || 'Vide'}
                </span>
              </div>`
      ).join('')}
          </div>
          <p style="margin-top: 15px;">Voulez-vous notifier l'utilisateur par email ?</p>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, notifier',
      cancelButtonText: 'Non, sauvegarder seulement',
      showDenyButton: true,
      denyButtonText: 'Annuler',
      denyButtonColor: '#6c757d',
      width: 600
    }).then((result) => {
      if (result.isConfirmed) {
        // Oui, notifier l'utilisateur
        this.saveUserWithNotification(changes);
      } else if (result.isDismissed && result.dismiss === Swal.DismissReason.cancel) {
        // Non, sauvegarder seulement
        this.saveUserWithoutNotification();
      }
      // Sinon (bouton Annuler), ne rien faire
    });
  }

  // ========== MÉTHODES PRIVÉES POUR LA NOTIFICATION ==========
  private saveUserWithNotification(changes: any) {
    this.isSaving = true;

    // 1. D'abord sauvegarder l'utilisateur
    this.userService.updateUser(this.id, this.user).subscribe({
      next: (response) => {
        console.log('✅ Utilisateur sauvegardé, envoi de l\'email...');

        // 2. Envoyer un VRAI email via le nouveau service
        this.realEmailService.sendProfileUpdateNotification(this.user.email, changes).subscribe({
          next: (emailResponse) => {
            this.isSaving = false;

            if (emailResponse.success) {
              // SUCCÈS : Email envoyé
              Swal.fire({
                icon: 'success',
                title: 'Succès complet !',
                html: `
                  <div style="text-align: center; padding: 20px;">
                    <div style="width: 80px; height: 80px; background: #4CAF50; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                      <i class="fas fa-check" style="color: white; font-size: 32px;"></i>
                    </div>
                    <h3 style="color: #2c3e50;">✅ Modifications enregistrées</h3>
                    <p>📧 <strong>Email envoyé avec succès</strong></p>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
                      <i class="fas fa-envelope" style="color: #667eea; margin-right: 10px;"></i>
                      ${this.user.email}
                    </div>
                    <p style="color: #666; font-size: 0.9em;">
                      L'utilisateur recevra une notification dans sa boîte email.
                    </p>
                  </div>
                `,
                timer: 5000,
                showConfirmButton: false
              });
            } else {
              // Échec d'envoi d'email
              this.showEmailError(emailResponse.error);
            }

            // Redirection après délai
            setTimeout(() => {
              this.router.navigate(['/admin/users']);
            }, 5000);
          },
          error: (emailError) => {
            this.isSaving = false;
            console.error('❌ Erreur API email:', emailError);

            Swal.fire({
              icon: 'error',
              title: 'Erreur d\'envoi',
              html: `
                <div style="text-align: center;">
                  <p>✅ Utilisateur modifié</p>
                  <p>❌ Échec d'envoi de l'email</p>
                  <p style="color: #666; font-size: 0.9em; margin-top: 15px;">
                    Erreur : ${emailError.statusText || 'Serveur indisponible'}<br>
                    Code : ${emailError.status}
                  </p>
                  <p style="font-size: 0.8em; color: #999; margin-top: 20px;">
                    Contactez l'administrateur système.
                  </p>
                </div>
              `,
              confirmButtonText: 'OK'
            });

            setTimeout(() => {
              this.router.navigate(['/admin/users']);
            }, 3000);
          }
        });
      },
      error: (error) => {
        this.isSaving = false;
        console.error('Erreur sauvegarde:', error);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Échec de la modification de l\'utilisateur',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  private saveUserWithoutNotification() {
    this.isSaving = true;

    this.userService.updateUser(this.id, this.user).subscribe({
      next: (response) => {
        this.isSaving = false;

        Swal.fire({
          icon: 'success',
          title: 'Succès !',
          text: 'Utilisateur modifié sans notification',
          timer: 2000,
          showConfirmButton: false
        });

        setTimeout(() => {
          this.router.navigate(['/admin/users']);
        }, 2000);
      },
      error: (error) => {
        this.isSaving = false;
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Échec de la modification',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  private showEmailError(error: string) {
    Swal.fire({
      icon: 'warning',
      title: 'Email non envoyé',
      html: `
        <div style="text-align: center;">
          <p>✅ Utilisateur modifié avec succès</p>
          <p>⚠️ L'email n'a pas pu être envoyé</p>
          <p style="color: #666; font-size: 0.9em; margin-top: 15px;">
            Raison : ${error || 'Configuration SMTP incorrecte'}
          </p>
          <p style="font-size: 0.8em; color: #999; margin-top: 20px;">
            Vérifiez la configuration du serveur de messagerie.
          </p>
        </div>
      `,
      confirmButtonText: 'Compris'
    });
  }

  // ========== MÉTHODE POUR DÉTECTER LES CHANGEMENTS ==========
  private detectChanges(original: any, updated: any): any {
    const changes: any = {};

    // Liste des champs à surveiller
    const fieldsToCheck = [
      'nom', 'prenom', 'email', 'sexe', 'date_naissance',
      'nationalite', 'role', 'actif', 'type_piece_identite',
      'numero_piece_identite'
    ];

    fieldsToCheck.forEach(key => {
      const originalValue = original[key];
      const updatedValue = updated[key];

      // Comparaison pour les dates
      if (key === 'date_naissance') {
        const origDate = originalValue ? new Date(originalValue).toISOString().split('T')[0] : null;
        const updDate = updatedValue ? new Date(updatedValue).toISOString().split('T')[0] : null;
        if (origDate !== updDate) {
          changes[key] = {
            oldValue: originalValue ? this.formatDate(originalValue) : 'Non défini',
            newValue: updatedValue ? this.formatDate(updatedValue) : 'Non défini'
          };
        }
      }
      // Comparaison pour les booléens
      else if (key === 'actif') {
        const origBool = Boolean(originalValue);
        const updBool = Boolean(updatedValue);
        if (origBool !== updBool) {
          changes[key] = {
            oldValue: origBool ? 'Actif' : 'Inactif',
            newValue: updBool ? 'Actif' : 'Inactif'
          };
        }
      }
      // Comparaison normale
      else if (originalValue !== updatedValue) {
        changes[key] = {
          oldValue: originalValue !== undefined && originalValue !== null ? originalValue : 'Non défini',
          newValue: updatedValue !== undefined && updatedValue !== null ? updatedValue : 'Non défini'
        };
      }
    });

    return changes;
  }

  // ========== MÉTHODE POUR LES LABELS DES CHAMPS ==========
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

  // ========== MODIFICATION DU ngOnInit POUR SAUVEGARDER LES DONNÉES ORIGINALES ==========
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.userService.getUserById(this.id).subscribe(data => {
      this.user = data;
      // SAUVEGARDER LES DONNÉES ORIGINALES POUR COMPARAISON
      this.originalUserData = { ...data };

      // Formater les dates pour les inputs
      if (this.user.date_naissance) {
        this.user.date_naissance = this.formatDateForInput(this.user.date_naissance);
      }
    });
  }

  // ========== MÉTHODES EXISTANTES (NE PAS MODIFIER) ==========
  getAvatarColor(user: any): string {
    if (!user) return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    ];
    const index = user.id % colors.length;
    return colors[index];
  }

  getInitials(user: any): string {
    if (!user) return '??';
    return ((user.prenom?.[0] || '') + (user.nom?.[0] || '')).toUpperCase() || '??';
  }

  resetForm(): void {
    // Recharger les données originales
    this.userService.getUserById(this.id).subscribe(data => {
      this.user = data;
      // Mettre à jour aussi les données originales
      this.originalUserData = { ...data };
    });
  }

  formatDate(date: any): string {
    if (!date) return '';
    try {
      const dateObj = new Date(date);
      if (isNaN(dateObj.getTime())) return '';
      const day = dateObj.getDate().toString().padStart(2, '0');
      const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
      const year = dateObj.getFullYear();
      return `${day}/${month}/${year}`;
    } catch (error) {
      return '';
    }
  }

  getStatusClass(user: any): string {
    if (!user) return 'pending';
    return user.actif !== false ? 'active' : 'inactive';
  }

  getStatusText(user: any): string {
    if (!user) return 'Inconnu';
    return user.actif !== false ? 'Actif' : 'Inactif';
  }

  formatDateForInput(date: any): string {
    if (!date) return '';
    try {
      const dateObj = new Date(date);
      if (isNaN(dateObj.getTime())) return '';
      const year = dateObj.getFullYear();
      const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
      const day = dateObj.getDate().toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    } catch (error) {
      return '';
    }
  }
  getPieceIdentiteType(type: string): string {
    const types: { [key: string]: string } = {
      'CIN': 'Carte d\'identité nationale',
      'PASSPORT': 'Passeport',
      'PERMIS': 'Permis de conduire',
      'CARTE_SEJOUR': 'Carte de séjour'
    };
    return types[type] || type;
  }

  maskSensitiveInfo(text: string): string {
    if (!text) return '';
    if (text.length <= 4) return '••••';
    return '••••' + text.slice(-4);
  }

  getValidationStatus(): string {
    // Logique pour déterminer l'état de validation
    if (this.user?.email && this.user?.nom && this.user?.prenom) {
      return 'validé';
    }
    return 'en attente';
  }


  showImportantChanges(): boolean {
    // Logique pour détecter les changements importants
    return this.userForm?.dirty ||
      (this.originalUserData &&
        JSON.stringify(this.user) !== JSON.stringify(this.originalUserData));
  }






}

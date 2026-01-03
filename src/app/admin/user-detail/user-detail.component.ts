import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './user-detail.component.html'
})
export class UserDetailComponent implements OnInit {

  user: any = {};
  id!: number;
  favorites: any[] = [];
  favoriteStats: any = null;

  showHistoryModal = false;
  emailHistory: any[] = [];

  showEmailModal = false;
  sendingEmail = false;
  emailData = {
    subject: '',
    message: '',
    sendCopy: false
  };
  constructor(
    public route: ActivatedRoute,
    private userService: UserService,
    public router: Router,
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.userService.getUserById(this.id).subscribe({
      next: data => this.user = data,
      error: err => {
        alert('Utilisateur introuvable');
        this.router.navigate(['/admin/users']);
      }
    });
  }

  // === Méthodes d'affichage visuel ===
  getInitials(): string {
    if (!this.user || !this.user.prenom || !this.user.nom) return '?';
    return (this.user.prenom[0] + this.user.nom[0]).toUpperCase();
  }

  getAvatarColor(): string {
    const colors = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
      'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
      'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
      'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)'
    ];
    return colors[this.user.id % colors.length];
  }

  // === Méthodes d'informations de compte ===
  getCreationDate(): string {
    // Date fixe pour l'exemple - à remplacer par user.createdDate si disponible
    return '01/01/2024';
  }

  getLastActivityDisplay(): string {
    const dateProperties = ['lastLogin', 'lastConnection', 'updatedAt', 'modifiedDate', 'createdAt', 'createdDate'];

    for (const prop of dateProperties) {
      if (this.user[prop]) {
        try {
          const date = new Date(this.user[prop]);
          if (!isNaN(date.getTime())) {
            const now = new Date();
            const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 3600 * 24));

            if (diffDays === 0) return 'Aujourd\'hui';
            if (diffDays === 1) return 'Hier';
            if (diffDays <= 7) return `Il y a ${diffDays} jours`;
            return `Le ${date.toLocaleDateString('fr-FR')}`;
          }
        } catch (e) {
          continue;
        }
      }
    }

    return 'Information non disponible';
  }

  getAccountStatus(): string {
    // 1. Vérifier un champ de statut direct
    if (this.user.status !== undefined) {
      if (this.user.status === true || this.user.status === 'active' || this.user.status === 'actif') {
        return 'Actif';
      }
      if (this.user.status === false || this.user.status === 'inactive' || this.user.status === 'inactif') {
        return 'Inactif';
      }
    }

    // 2. Vérifier d'autres champs liés au statut
    if (this.user.enabled !== undefined) {
      return this.user.enabled ? 'Actif' : 'Inactif';
    }

    if (this.user.accountNonExpired !== undefined) {
      return this.user.accountNonExpired ? 'Actif' : 'Compte expiré';
    }

    // 3. Basé sur le rôle (logique métier)
    if (this.user.role) {
      const roleUpper = this.user.role.toUpperCase();
      if (roleUpper === 'ADMIN' || roleUpper === 'ROLE_ADMIN') {
        return 'Administrateur';
      }
      if (roleUpper === 'USER' || roleUpper === 'ROLE_USER') {
        return 'Utilisateur';
      }
    }

    // 4. Par défaut
    return 'Actif';
  }

  getStatusClass(): string {
    const status = this.getAccountStatus().toLowerCase();

    if (status.includes('actif') || status.includes('administrateur') || status.includes('utilisateur')) {
      return 'status-active';
    }
    if (status.includes('inactif')) {
      return 'status-inactive';
    }
    if (status.includes('expiré')) {
      return 'status-expired';
    }
    return 'status-neutral';
  }

  // === Méthodes d'actions ===
  confirmDelete(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      // Ajoutez ici la logique de suppression si nécessaire
      alert('Fonction de suppression à implémenter');
    }
  }

  // === Méthodes dépréciées (gardées pour compatibilité) ===
  getLastActivity(): string {
    // Méthode ancienne - utilisez getLastActivityDisplay() à la place
    return this.getLastActivityDisplay();
  }
  getActivityStats() {
    if (!this.user || !this.user.id) {
      return { sessions: 0, activities: 0 };
    }
    // Simulation basée sur l'ID de l'utilisateur
    const baseSessions = 10 + (this.user.id * 3) % 50;
    const baseActivities = 50 + (this.user.id * 7) % 200;

    return {
      sessions: baseSessions,
      activities: baseActivities
    };
  }
  getSimulatedStats() {
    if (!this.user || !this.user.id) {
      return { sessions: 0, activities: 0, completion: 0 };
    }

    const id = this.user.id;

    // Sessions : plus réaliste (entre 5 et 40)
    const sessions = 5 + (id * 7) % 35;

    // Activités : proportionnel aux sessions (environ 5-10 activités par session)
    const activities = sessions * (5 + (id % 6));

    // Taux d'achèvement (pourcentage)
    const completion = 30 + (id * 11) % 70;

    return {
      sessions: sessions,
      activities: activities,
      completion: completion
    };
  }
  loadFavorites() {
    // Charger depuis localStorage ou API
    const storedFavorites = localStorage.getItem('admin_favorites');
    this.favorites = storedFavorites ? JSON.parse(storedFavorites) : [];

    this.calculateFavoriteStats();
  }

  isFavorited(): boolean {
    return this.favorites.some(fav => fav.id === this.user.id);
  }
  toggleFavorite() {
    if (this.isFavorited()) {
      // Retirer des favoris
      this.favorites = this.favorites.filter(fav => fav.id !== this.user.id);
      this.showSuccess('Retiré des favoris');
    } else {
      // Ajouter aux favoris
      const favoriteUser = {
        id: this.user.id,
        nom: this.user.nom,
        prenom: this.user.prenom,
        email: this.user.email,
        role: this.user.role,
        addedDate: new Date().toISOString()
      };

      this.favorites.push(favoriteUser);
      this.showSuccess('Ajouté aux favoris');
    }

    // Sauvegarder dans localStorage
    localStorage.setItem('admin_favorites', JSON.stringify(this.favorites));
    this.calculateFavoriteStats();
  }

  calculateFavoriteStats() {
    this.favoriteStats = {
      totalFavorites: this.favorites.length,
      userFavoriteDate: this.getFavoriteDateObject()
    };
  }

  getFavoriteDate(): string {
    const favorite = this.favorites.find(fav => fav.id === this.user.id);
    return favorite ? favorite.addedDate : '';
  }

  getFavoriteDateObject(): Date | null {
    const favorite = this.favorites.find(fav => fav.id === this.user.id);
    return favorite ? new Date(favorite.addedDate) : null;
  }

  // === FONCTIONS EMAIL ===

  openEmailModal() {
    // Pré-remplir le sujet avec le nom de l'utilisateur
    this.emailData.subject = `Message pour ${this.user.prenom} ${this.user.nom}`;
    this.emailData.message = '';
    this.emailData.sendCopy = true;
    this.showEmailModal = true;
  }

  closeEmailModal() {
    this.showEmailModal = false;
    this.sendingEmail = false;
  }

  sendEmail() {
    this.sendingEmail = true;

    const adminEmail = 'rihabchourou55@gmail.com'; // ou récupérer depuis l’admin connecté
    this.sendEmailSimulation();
    this.userService.sendEmailToUser({
      toEmail: this.user.email,
      subject: this.emailData.subject,
      message: this.emailData.message,
      sendCopy: this.emailData.sendCopy
    }, adminEmail).subscribe({
      next: () => {
        this.sendingEmail = false;
        this.showEmailModal = false;
        this.showSuccess(`Email envoyé à ${this.user.email}`);
        this.emailData = { subject: '', message: '', sendCopy: false };
      },
      error: (err) => {
        this.sendingEmail = false;
        alert('Erreur lors de l\'envoi de l\'email');
      }
    });
  }

  sendEmailSimulation() {
    const adminEmail = 'admin@voyageapp.com'; // ou récupérer depuis l'admin connecté

    console.log('📧 Simulation d\'envoi d\'email:');
    console.log('Destinataire:', this.user.email);
    console.log('Sujet:', this.emailData.subject);
    console.log('Message:', this.emailData.message);
    console.log('Copie admin:', this.emailData.sendCopy);

    // Simuler l'envoi
    setTimeout(() => {
      this.sendingEmail = false;
      this.showEmailModal = false;

      // Afficher la confirmation
      this.showEmailConfirmation();

      // Enregistrer dans l'historique
      this.logEmailAction();

      // Réinitialiser le formulaire
      this.emailData = { subject: '', message: '', sendCopy: false };
    }, 1500);
  }
  sendEmailViaAPI() {
    const adminEmail = 'rihabchourou55@gmail.com';

    const emailPayload = {
      toEmail: this.user.email,
      subject: this.emailData.subject,
      message: this.emailData.message,
      sendCopy: this.emailData.sendCopy
    };

    this.userService.sendEmailToUser(emailPayload, adminEmail).subscribe({
      next: (response: any) => {
        this.sendingEmail = false;
        this.showEmailModal = false;

        if (response.success) {
          this.showSuccess(`Email ${response.mode === 'simulation' ? 'simulé ' : ''}envoyé à ${this.user.email}`);
        } else {
          alert('Erreur: ' + response.error);
        }

        this.emailData = { subject: '', message: '', sendCopy: false };
      },
      error: (err) => {
        this.sendingEmail = false;
        console.error('Erreur API:', err);

        // Fallback à la simulation si l'API échoue
        if (err.status === 401 || err.status === 403) {
          alert('Non autorisé. Utilisation du mode simulation...');
          this.sendEmailSimulation();
        } else if (err.status === 0) {
          alert('Serveur inaccessible. Utilisation du mode simulation...');
          this.sendEmailSimulation();
        } else {
          alert('Erreur lors de l\'envoi de l\'email: ' + err.message);
        }
      }
    });
  }

  showEmailConfirmation() {
    const modal = `
    <div style="padding: 20px; max-width: 500px;">
      <h2 style="color: #4CAF50;">✅ Email envoyé avec succès !</h2>
      <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
        <p><strong>Destinataire:</strong> ${this.user.email}</p>
        <p><strong>Sujet:</strong> ${this.emailData.subject}</p>
        <p><strong>Message:</strong> ${this.emailData.message.substring(0, 100)}...</p>
        <p><strong>Copie admin:</strong> ${this.emailData.sendCopy ? 'Oui' : 'Non'}</p>
      </div>
      <p style="color: #666; font-size: 0.9em;">
        <em>Mode simulation - L'email n'a pas été réellement envoyé</em>
      </p>
    </div>
  `;

    // Solution 1: Vérifier si window.open retourne null
    const confirmationWindow = window.open('', '_blank', 'width=600,height=400');

    if (confirmationWindow) {
      confirmationWindow.document.write(modal);
      confirmationWindow.document.close();
    } else {
      // Fallback: Afficher dans l'alerte si les popups sont bloqués
      this.showSuccess(`
      Email simulé envoyé avec succès !

      Destinataire: ${this.user.email}
      Sujet: ${this.emailData.subject}
      Message: ${this.emailData.message.substring(0, 100)}...
      Copie admin: ${this.emailData.sendCopy ? 'Oui' : 'Non'}

      (Mode simulation - L'email n'a pas été réellement envoyé)
    `);
    }
  }
  logEmailAction() {
    // Loguer l'action (pour les statistiques)
    const emailLogs = JSON.parse(localStorage.getItem('admin_email_logs') || '[]');

    emailLogs.push({
      userId: this.user.id,
      userEmail: this.user.email,
      subject: this.emailData.subject,
      messagePreview: this.emailData.message.substring(0, 100),
      sentAt: new Date().toISOString(),
      sendCopy: this.emailData.sendCopy
    });

    localStorage.setItem('admin_email_logs', JSON.stringify(emailLogs));
  }
  showSuccess(message: string) {
    // Vous pouvez utiliser un toast/snackbar ici
    alert(`✅ ${message}`);
  }

  updateCharCount(event: any) {
    // Cette méthode est appelée automatiquement par l'événement (input)
    // Le compteur se met à jour automatiquement via [(ngModel)]
    // Pas besoin de logique supplémentaire ici
    // Mais vous pouvez ajouter des validations si besoin

    // Option : Limiter à 2000 caractères
    if (this.emailData.message.length > 2000) {
      this.emailData.message = this.emailData.message.substring(0, 2000);
    }
  }
  openEmailHistory() {
    // Charger l'historique depuis localStorage
    const emailLogs = localStorage.getItem('admin_email_logs');
    this.emailHistory = emailLogs ? JSON.parse(emailLogs) : [];

    // Filtrer pour cet utilisateur
    this.emailHistory = this.emailHistory.filter(log =>
      log.userId === this.user.id
    );

    // Trier par date (du plus récent au plus ancien)
    this.emailHistory.sort((a, b) =>
      new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
    );

    this.showHistoryModal = true;
  }

// Méthode pour fermer l'historique
  closeHistoryModal() {
    this.showHistoryModal = false;
    this.emailHistory = [];
  }

// Méthode pour formater la date
  formatHistoryDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

// Méthode pour pré-remplir avec un message précédent
  usePreviousEmail(emailId: number) {
    const email = this.emailHistory.find(e => this.getEmailId(e) === emailId);
    if (email) {
      this.emailData.subject = `Re: ${email.subject}`;
      this.emailData.message = `\n\n--- Message précédent ---\n${email.messagePreview}...`;
      this.closeHistoryModal();
    }
  }

// Générer un ID unique pour l'email
  getEmailId(email: any): number {
    return new Date(email.sentAt).getTime();
  }
}

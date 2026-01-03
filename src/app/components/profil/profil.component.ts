import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService, User } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    RouterModule
  ],
  template: `
    <div class="profil-container">
      <!-- Header avec dégradé violet -->
      <header class="header">
        <div class="logo">
          <h1>TravelX</h1>
        </div>
        <nav class="nav">
          <a routerLink="/" class="home-btn">🏠 Accueil</a>
          <a routerLink="/login" class="logout-btn" (click)="onLogout()">🚪 Déconnexion</a>
        </nav>
      </header>

      <!-- Section principale -->
      <section class="profil-section">
        <div class="profil-wrapper">
          <!-- Sidebar de navigation -->
          <div class="profil-sidebar">
            <div class="user-card">
              <div class="user-avatar">
                {{ getUserInitials() }}
              </div>
              <div class="user-info">
                <h3>{{ user?.prenom }} {{ user?.nom }}</h3>
                <p>{{ user?.email }}</p>
                <div class="user-badge">Membre TravelX</div>
              </div>
            </div>

            <nav class="sidebar-nav">
              <a href="#profil" class="nav-item active" (click)="setActiveTab('profil')">
                <span class="nav-icon">👤</span>
                Informations personnelles
              </a>
              <a href="#voyages" class="nav-item" (click)="setActiveTab('voyages')">
                <span class="nav-icon">✈️</span>
                Mes voyages
              </a>
              <a href="#preferences" class="nav-item" (click)="setActiveTab('preferences')">
                <span class="nav-icon">⚙️</span>
                Préférences
              </a>
              <a href="#securite" class="nav-item" (click)="setActiveTab('securite')">
                <span class="nav-icon">🔒</span>
                Sécurité
              </a>
            </nav>
          </div>

          <!-- Contenu principal -->
          <div class="profil-content">
            <div class="content-header">
              <h2>Mon Profil</h2>
              <p>Gérez vos informations personnelles et vos préférences</p>
            </div>

            <!-- Informations personnelles -->
            <div *ngIf="activeTab === 'profil'" class="tab-content">
              <form [formGroup]="userForm" (ngSubmit)="onSave()" class="profil-form">
                <div class="form-section">
                  <h3>Informations de base</h3>
                  
                  <div class="form-row">
                    <div class="input-group">
                      <label>Prénom</label>
                      <input type="text" formControlName="prenom" class="form-input">
                    </div>
                    <div class="input-group">
                      <label>Nom</label>
                      <input type="text" formControlName="nom" class="form-input">
                    </div>
                  </div>

                  <div class="input-group">
                    <label>Email</label>
                    <input type="email" formControlName="email" class="form-input" readonly>
                    <small class="input-help">L'email ne peut pas être modifié</small>
                  </div>

                  <div class="form-row">
                    <div class="input-group">
                      <label>Genre</label>
                      <select formControlName="sexe" class="form-select">
                        <option value="">Sélectionnez</option>
                        <option value="HOMME">Homme</option>
                        <option value="FEMME">Femme</option>
                        <option value="AUTRE">Autre</option>
                      </select>
                    </div>
                    <div class="input-group">
                      <label>Date de naissance</label>
                      <input type="date" formControlName="dateNaissance" class="form-input">
                    </div>
                  </div>
                </div>

                <div class="form-section">
                  <h3>Informations complémentaires</h3>
                  
                  <div class="input-group">
                    <label>Nationalité</label>
                    <select formControlName="nationalite" class="form-select">
                      <option value="">Sélectionnez votre nationalité</option>
                      <option value="FR">Française</option>
                      <option value="BE">Belge</option>
                      <option value="CH">Suisse</option>
                      <option value="CA">Canadienne</option>
                      <option value="OTHER">Autre</option>
                    </select>
                  </div>

                  <div class="form-row">
                    <div class="input-group">
                      <label>Type de pièce d'identité</label>
                      <select formControlName="typePieceIdentite" class="form-select">
                        <option value="">Sélectionnez</option>
                        <option value="PASSEPORT">Passeport</option>
                        <option value="CARTE_IDENTITE">Carte d'identité</option>
                        <option value="PERMIS_CONDUITE">Permis de conduire</option>
                      </select>
                    </div>
                    <div class="input-group">
                      <label>Numéro de pièce</label>
                      <input type="text" formControlName="numeroPieceIdentite" class="form-input">
                    </div>
                  </div>
                </div>

                <div class="form-actions">
                  <button type="button" class="cancel-btn" (click)="onCancel()">
                    Annuler
                  </button>
                  <button type="submit" class="save-btn" [disabled]="!userForm.valid || !userForm.dirty">
                    💾 Enregistrer les modifications
                  </button>
                </div>
              </form>
            </div>

            <!-- Autres onglets (placeholder) -->
            <div *ngIf="activeTab !== 'profil'" class="tab-content">
              <div class="coming-soon">
                <div class="coming-soon-icon">🚧</div>
                <h3>Fonctionnalité en cours de développement</h3>
                <p>Cette section sera bientôt disponible. Revenez plus tard !</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="profil-footer">
        <div class="footer-content">
          <div class="footer-section">
            <h4>TravelX</h4>
            <p>Votre compagnon de voyage de confiance</p>
          </div>
          <div class="footer-section">
            <h4>Assistance</h4>
            <a href="#">Centre d'aide</a>
            <a href="#">Contact</a>
          </div>
          <div class="footer-section">
            <h4>Légal</h4>
            <a href="#">Confidentialité</a>
            <a href="#">Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    /* Container principal */
    .profil-container {
      min-height: 100vh;
      background: #f8f9fa;
      font-family: 'Poppins', sans-serif;
    }

    /* Header avec dégradé violet */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 50px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .logo h1 {
      color: white;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .nav {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .home-btn, .logout-btn {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s ease;
      font-weight: 500;
      cursor: pointer;
    }

    .home-btn:hover, .logout-btn:hover {
      background: rgba(255,255,255,0.2);
    }

    /* Section principale */
    .profil-section {
      padding: 40px 20px;
      min-height: calc(100vh - 160px);
    }

    .profil-wrapper {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 30px;
    }

    /* Sidebar */
    .profil-sidebar {
      background: white;
      border-radius: 20px;
      padding: 30px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      height: fit-content;
      position: sticky;
      top: 40px;
    }

    .user-card {
      text-align: center;
      padding-bottom: 20px;
      border-bottom: 1px solid #e1e5e9;
      margin-bottom: 20px;
    }

    .user-avatar {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      font-weight: bold;
      margin: 0 auto 15px;
    }

    .user-info h3 {
      color: #2c3e50;
      margin: 0 0 5px 0;
      font-size: 1.2rem;
    }

    .user-info p {
      color: #7f8c8d;
      margin: 0 0 10px 0;
      font-size: 0.9rem;
    }

    .user-badge {
      background: rgba(102,126,234,0.1);
      color: #667eea;
      padding: 4px 12px;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
      display: inline-block;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      color: #7f8c8d;
      text-decoration: none;
      border-radius: 10px;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .nav-item:hover, .nav-item.active {
      background: rgba(102,126,234,0.1);
      color: #667eea;
    }

    .nav-item.active {
      font-weight: 600;
    }

    .nav-icon {
      font-size: 18px;
    }

    /* Contenu principal */
    .profil-content {
      background: white;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }

    .content-header {
      margin-bottom: 40px;
    }

    .content-header h2 {
      color: #2c3e50;
      font-size: 2rem;
      margin-bottom: 8px;
      font-weight: 700;
    }

    .content-header p {
      color: #7f8c8d;
      font-size: 1rem;
      margin: 0;
    }

    /* Formulaire */
    .profil-form {
      max-width: 800px;
    }

    .form-section {
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 1px solid #e1e5e9;
    }

    .form-section:last-of-type {
      border-bottom: none;
    }

    .form-section h3 {
      color: #2c3e50;
      font-size: 1.3rem;
      margin-bottom: 20px;
      font-weight: 600;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .input-group {
      flex: 1;
      margin-bottom: 20px;
    }

    .input-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #2c3e50;
      font-size: 14px;
    }

    .form-input, .form-select {
      width: 100%;
      padding: 12px 16px;
      border: 2px solid #e1e5e9;
      border-radius: 10px;
      font-size: 14px;
      background: white;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .form-input:focus, .form-select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
    }

    .form-input:read-only {
      background-color: #f8f9fa;
      color: #7f8c8d;
      cursor: not-allowed;
    }

    .input-help {
      color: #7f8c8d;
      font-size: 12px;
      margin: 8px 0 0 0;
    }

    /* Actions du formulaire */
    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: flex-end;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e1e5e9;
    }

    .save-btn {
      padding: 12px 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .save-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102,126,234,0.4);
    }

    .save-btn:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .cancel-btn {
      padding: 12px 24px;
      background: #f8f9fa;
      color: #667eea;
      border: 2px solid #667eea;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .cancel-btn:hover {
      background: #667eea;
      color: white;
    }

    /* Section en développement */
    .coming-soon {
      text-align: center;
      padding: 60px 20px;
    }

    .coming-soon-icon {
      font-size: 4rem;
      margin-bottom: 20px;
    }

    .coming-soon h3 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .coming-soon p {
      color: #7f8c8d;
    }

    /* Footer */
    .profil-footer {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px 20px;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 40px;
    }

    .footer-section h4 {
      margin-bottom: 15px;
      color: #ecf0f1;
    }

    .footer-section a {
      display: block;
      color: #bdc3c7;
      text-decoration: none;
      margin-bottom: 8px;
      transition: color 0.3s ease;
    }

    .footer-section a:hover {
      color: white;
    }

    /* Responsive */
    @media (max-width: 968px) {
      .profil-wrapper {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .profil-sidebar {
        position: static;
      }

      .header {
        padding: 20px;
        flex-direction: column;
        gap: 15px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }
    }

    @media (max-width: 768px) {
      .profil-content {
        padding: 30px 20px;
      }

      .form-actions {
        flex-direction: column;
      }

      .save-btn, .cancel-btn {
        width: 100%;
      }
    }
  `]
})
export class ProfilComponent implements OnInit {

  userForm!: FormGroup;
  user!: User;
  activeTab: string = 'profil';

  constructor(private fb: FormBuilder, private authService: AuthService) {}

  ngOnInit(): void {
    this.userForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: [{value: '', disabled: true}],
      sexe: [''],
      nationalite: [''],
      dateNaissance: [''],
      typePieceIdentite: [''],
      numeroPieceIdentite: ['']
    });

    this.loadUser();
  }

  loadUser() {
    this.authService.getCurrentUser().subscribe({
      next: (data) => {
        this.user = data;
        this.userForm.patchValue(data);
      },
      error: (err) => {
        console.error('Erreur chargement user:', err);
        if (err.status === 401) {
          alert('Votre session a expiré. Veuillez vous reconnecter.');
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
      }
    });
  }

  onSave() {
    if (this.userForm.valid && this.userForm.dirty) {
      const updatedUser: User = this.userForm.value;
      this.authService.updateUser(updatedUser).subscribe({
        next: (data) => {
          alert('Profil mis à jour avec succès !');
          this.user = data;
          this.userForm.patchValue(data);
          this.userForm.markAsPristine();
        },
        error: (err) => {
          console.error('Erreur maj user:', err);
          alert('Erreur lors de la mise à jour du profil');
        }
      });
    }
  }

  onCancel() {
    if (this.userForm.dirty) {
      if (confirm('Voulez-vous vraiment annuler les modifications ?')) {
        this.userForm.patchValue(this.user);
        this.userForm.markAsPristine();
      }
    }
  }

  onLogout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  getUserInitials(): string {
    if (this.user?.prenom && this.user?.nom) {
      return (this.user.prenom[0] + this.user.nom[0]).toUpperCase();
    }
    return 'U';
  }
}
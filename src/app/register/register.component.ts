import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-register',
  template: `
    <div class="register-container">
      <!-- Header avec dégradé violet comme l'accueil -->
      <header class="header">
        <div class="logo">
          <h1>TravelX</h1>
        </div>
        <nav class="nav">
          <a routerLink="/" class="home-btn">🏠 Accueil</a>
          <a routerLink="/login" class="login-btn">Se connecter</a>
        </nav>
      </header>

      <!-- Section principale avec fond blanc -->
      <section class="register-section">
        <div class="register-wrapper">
          <!-- Colonne gauche - Illustration -->
          <div class="register-illustration">
            <div class="illustration-content">
              <h2>Rejoignez l'aventure TravelX</h2>
              <p>Créez votre compte et commencez à explorer le monde avec nos offres exclusives</p>
              <div class="benefits">
                <div class="benefit-item">
                  <span class="benefit-icon">🎯</span>
                  <span>Offres membres exclusives</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">⭐</span>
                  <span>Programme de fidélité premium</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">🔒</span>
                  <span>Paiements 100% sécurisés</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">🚀</span>
                  <span>Réservations prioritaires</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">🌍</span>
                  <span>Découvrez des destinations uniques</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Colonne droite - Formulaire -->
          <div class="register-form-section">
            <div class="form-container">
              <div class="form-header">
                <h3>Créer un compte</h3>
                <p>Rejoignez notre communauté de voyageurs</p>
              </div>

              <!-- Formulaire -->
              <form (ngSubmit)="onSubmit()" class="register-form">
                <!-- Informations personnelles -->
                <div class="form-section">
                  <div class="section-title">
                    <i class="fas fa-user-circle"></i>
                    <h4>Informations personnelles</h4>
                  </div>

                  <div class="form-row">
                    <div class="input-group">
                      <div class="input-wrapper">
                        <input
                          type="text"
                          [(ngModel)]="prenom"
                          name="prenom"
                          required
                          placeholder="Prénom"
                          class="form-input">
                        <span class="input-label">Prénom</span>
                      </div>
                    </div>

                    <div class="input-group">
                      <div class="input-wrapper">
                        <input
                          type="text"
                          [(ngModel)]="nom"
                          name="nom"
                          required
                          placeholder="Nom"
                          class="form-input">
                        <span class="input-label">Nom</span>
                      </div>
                    </div>
                  </div>

                  <div class="form-row">
                    <div class="input-group">
                      <label class="select-label">Genre *</label>
                      <select [(ngModel)]="sexe" name="sexe" class="form-select" required>
                        <option value="">Sélectionnez votre genre</option>
                        <option value="HOMME">Homme</option>
                        <option value="FEMME">Femme</option>
                      </select>
                    </div>

                    <div class="input-group">
                      <label class="select-label">Date de naissance *</label>
                      <div class="date-input-wrapper">
                        <input
                          type="date"
                          [(ngModel)]="dateNaissance"
                          name="dateNaissance"
                          required
                          [max]="maxDate"
                          [min]="minDate"
                          class="form-input date-input">
                        <i class="fas fa-calendar-alt date-icon"></i>
                      </div>
                      <div class="age-display" *ngIf="calculateAge()">
                        <span class="age-text">Âge : {{ calculateAge() }} ans</span>
                      </div>
                    </div>
                  </div>

                  <div class="input-group">
                    <label class="select-label">Nationalité</label>
                    <select [(ngModel)]="nationalite" name="nationalite" class="form-select">
                      <option value="">Sélectionnez votre nationalité</option>
                      <option *ngFor="let country of countries" [value]="country.name">
                        {{ country.flag }} {{ country.name }}
                      </option>
                    </select>
                    <div class="input-hint">
                      <i class="fas fa-info-circle"></i>
                      <span>Cette information nous aide à personnaliser votre expérience</span>
                    </div>
                  </div>
                </div>

                <!-- Informations du compte -->
                <div class="form-section">
                  <div class="section-title">
                    <i class="fas fa-lock"></i>
                    <h4>Informations du compte</h4>
                  </div>

                  <div class="input-group">
                    <div class="input-wrapper">
                      <input
                        type="email"
                        [(ngModel)]="email"
                        name="email"
                        required
                        placeholder="Adresse email"
                        class="form-input">
                      <span class="input-label">Email *</span>
                    </div>
                  </div>

                  <div class="input-group">
                    <div class="input-wrapper">
                      <input
                        type="password"
                        [(ngModel)]="motDePasse"
                        name="motDePasse"
                        required
                        placeholder="Mot de passe"
                        class="form-input">
                      <span class="input-label">Mot de passe *</span>
                    </div>
                    <div class="password-strength">
                      <div class="strength-bar" [class]="getPasswordStrengthClass()"></div>
                      <span class="strength-text">{{ getPasswordStrengthText() }}</span>
                    </div>
                  </div>
                </div>

                <!-- Informations d'identité -->
                <div class="form-section">
                  <div class="section-title">
                    <i class="fas fa-id-card"></i>
                    <h4>Informations d'identité</h4>
                  </div>

                  <div class="form-row">
                    <div class="input-group">
                      <label class="select-label">Type de pièce d'identité *</label>
                      <select [(ngModel)]="typePieceIdentite" name="typePieceIdentite" class="form-select" required>
                        <option value="">Sélectionnez le type de pièce</option>
                        <option value="CIN">Carte d'identité nationale</option>
                        <option value="PASSPORT">Passeport</option>
                        <option value="PERMIS">Permis de conduire</option>
                        <option value="CARTE_SEJOUR">Carte de séjour</option>
                      </select>
                    </div>

                    <div class="input-group">
                      <div class="input-wrapper">
                        <input
                          type="text"
                          [(ngModel)]="numeroPieceIdentite"
                          name="numeroPieceIdentite"
                          required
                          placeholder="Numéro de pièce d'identité"
                          class="form-input">
                        <span class="input-label">Numéro de pièce d'identité *</span>
                      </div>
                      <div class="input-hint">
                        <i class="fas fa-shield-alt"></i>
                        <span>Vos informations sont stockées de manière sécurisée</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Conditions d'utilisation -->
                <div class="form-options">
                  <label class="terms-checkbox">
                    <input type="checkbox" required>
                    <span class="checkmark"></span>
                    <span class="terms-text">
                      J'accepte les <a href="#" class="terms-link">conditions d'utilisation</a>
                      et la <a href="#" class="terms-link">politique de confidentialité</a> *
                    </span>
                  </label>
                  <div class="input-hint">
                    <i class="fas fa-asterisk"></i>
                    <span>Champs obligatoires</span>
                  </div>
                </div>

                <!-- Boutons d'action -->
                <div class="form-actions">
                  <button type="submit" class="register-btn">
                    <span class="btn-text">Créer mon compte</span>
                    <span class="btn-arrow">→</span>
                  </button>

                  <button type="button" class="clear-btn" (click)="clearForm()">
                    <i class="fas fa-redo"></i>
                    Réinitialiser le formulaire
                  </button>
                </div>
              </form>

              <!-- Séparateur -->
              <div class="separator">
                <span>ou</span>
              </div>

              <!-- Bouton Google -->
              <div class="social-login">
                <a href="http://localhost:8081/oauth2/authorization/google" class="google-btn">
                  <span class="google-logo">G</span>
                  S'inscrire avec Google
                </a>
                <div class="social-hint">
                  <i class="fas fa-info-circle"></i>
                  <span>Plus rapide, pas besoin de remplir le formulaire</span>
                </div>
              </div>

              <!-- Lien de connexion -->
              <div class="login-link">
                <p>Déjà membre ? <a routerLink="/login" class="login-text">Se connecter</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer avec dégradé violet -->
      <footer class="register-footer">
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
    .register-container {
      min-height: 100vh;
      background: white;
      font-family: 'Poppins', sans-serif;
    }

    /* Header avec dégradé violet comme l'accueil */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 50px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .logo h1 {
      color: white;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .nav {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .home-btn {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .home-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .login-btn {
      padding: 10px 24px;
      background: white;
      color: #667eea;
      border-radius: 25px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .login-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
      background: #f8f9fa;
    }

    /* Section principale */
    .register-section {
      padding: 60px 20px;
      background: white;
    }

    .register-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    /* Colonne illustration */
    .register-illustration {
      padding: 40px;
    }

    .illustration-content h2 {
      color: #2c3e50;
      font-size: 2.5rem;
      margin-bottom: 20px;
      font-weight: 700;
      line-height: 1.2;
    }

    .illustration-content p {
      color: #7f8c8d;
      font-size: 1.1rem;
      margin-bottom: 40px;
      line-height: 1.6;
    }

    .benefits {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .benefit-item {
      display: flex;
      align-items: center;
      gap: 15px;
      color: #2c3e50;
      font-weight: 500;
      padding: 12px 16px;
      border-radius: 12px;
      transition: all 0.3s ease;
      border-left: 3px solid transparent;
    }

    .benefit-item:hover {
      background: rgba(102, 126, 234, 0.1);
      border-left-color: #667eea;
      transform: translateX(5px);
    }

    .benefit-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: white;
      transition: all 0.3s ease;
      box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
    }

    .benefit-item:hover .benefit-icon {
      transform: scale(1.1) rotate(5deg);
      box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
    }

    /* Colonne formulaire */
    .register-form-section {
      background: #f8f9fa;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      border: 1px solid #e1e5e9;
      position: relative;
      overflow: hidden;
    }

    .register-form-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background: linear-gradient(90deg, #667eea, #764ba2);
    }

    .form-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .form-header h3 {
      color: #2c3e50;
      font-size: 2rem;
      margin-bottom: 8px;
      font-weight: 700;
    }

    .form-header p {
      color: #7f8c8d;
      font-size: 1rem;
    }

    /* Sections du formulaire */
    .form-section {
      margin-bottom: 30px;
      padding: 25px;
      background: white;
      border-radius: 15px;
      border: 2px solid #e1e5e9;
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 2px solid #f1f5f9;
    }

    .section-title i {
      color: #667eea;
      font-size: 1.3rem;
    }

    .section-title h4 {
      margin: 0;
      color: #2c3e50;
      font-size: 1.2rem;
      font-weight: 600;
    }

    /* Inputs modernes */
    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
    }

    .input-group {
      flex: 1;
      margin-bottom: 20px;
    }

    .input-wrapper {
      position: relative;
    }

    .form-input, .form-select {
      width: 100%;
      padding: 16px 20px;
      border: 2px solid #e1e5e9;
      border-radius: 12px;
      font-size: 16px;
      background: white;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .form-select {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat;
      background-position: right 15px center;
      background-size: 16px;
      padding-right: 45px;
    }

    .form-input:focus, .form-select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .input-label {
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      color: #7f8c8d;
      transition: all 0.3s ease;
      pointer-events: none;
      background: white;
      padding: 0 8px;
    }

    .form-input:focus + .input-label,
    .form-input:not(:placeholder-shown) + .input-label {
      top: 0;
      font-size: 12px;
      color: #667eea;
      font-weight: 600;
    }

    .select-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #2c3e50;
      font-size: 14px;
    }

    .select-label::after {
      content: ' *';
      color: #F44336;
      font-weight: bold;
    }

    /* Champ date de naissance */
    .date-input-wrapper {
      position: relative;
    }

    .date-input {
      padding-right: 45px;
      cursor: pointer;
    }

    .date-icon {
      position: absolute;
      right: 20px;
      top: 50%;
      transform: translateY(-50%);
      color: #667eea;
      pointer-events: none;
    }

    .age-display {
      margin-top: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .age-text {
      font-size: 14px;
      color: #4CAF50;
      font-weight: 500;
    }

    .age-text::before {
      content: '🎂';
      margin-right: 5px;
      font-size: 12px;
    }

    /* Force du mot de passe */
    .password-strength {
      margin-top: 10px;
    }

    .strength-bar {
      height: 4px;
      border-radius: 2px;
      margin-bottom: 5px;
      transition: all 0.3s ease;
    }

    .strength-bar.weak {
      width: 33%;
      background: #F44336;
    }

    .strength-bar.medium {
      width: 66%;
      background: #FF9800;
    }

    .strength-bar.strong {
      width: 100%;
      background: #4CAF50;
    }

    .strength-text {
      font-size: 12px;
      color: #666;
    }

    /* Input hints */
    .input-hint {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
      font-size: 12px;
      color: #666;
    }

    .input-hint i {
      color: #667eea;
      font-size: 11px;
    }

    /* Options du formulaire */
    .form-options {
      margin-bottom: 30px;
    }

    .terms-checkbox {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 10px;
      cursor: pointer;
    }

    .terms-checkbox input[type="checkbox"] {
      margin-top: 3px;
      accent-color: #667eea;
      transform: scale(1.2);
    }

    .terms-text {
      color: #2c3e50;
      font-size: 14px;
      line-height: 1.5;
    }

    .terms-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }

    .terms-link:hover {
      text-decoration: underline;
      color: #764ba2;
    }

    /* Bouton d'inscription */
    .register-btn {
      width: 100%;
      padding: 16px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      position: relative;
      overflow: hidden;
    }

    .register-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: left 0.5s;
    }

    .register-btn:hover::before {
      left: 100%;
    }

    .register-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .btn-arrow {
      font-size: 18px;
      transition: transform 0.3s ease;
    }

    .register-btn:hover .btn-arrow {
      transform: translateX(4px);
    }

    /* Bouton de réinitialisation */
    .clear-btn {
      width: 100%;
      padding: 16px;
      background: #f8f9fa;
      color: #667eea;
      border: 2px solid #667eea;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    .clear-btn:hover {
      background: #667eea;
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    /* Actions du formulaire */
    .form-actions {
      margin-top: 30px;
    }

    /* Séparateur */
    .separator {
      text-align: center;
      margin: 30px 0;
      position: relative;
      color: #7f8c8d;
      font-size: 14px;
    }

    .separator::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      width: 45%;
      height: 1px;
      background: #e1e5e9;
    }

    .separator::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      width: 45%;
      height: 1px;
      background: #e1e5e9;
    }

    /* Bouton Google */
    .social-login {
      margin-bottom: 25px;
    }

    .google-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
      padding: 14px 20px;
      background: white;
      color: #2c3e50;
      border: 2px solid #e1e5e9;
      border-radius: 12px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .google-btn:hover {
      border-color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
    }

    .google-logo {
      width: 20px;
      height: 20px;
      background: conic-gradient(from -45deg, #ea4335 0deg 90deg, #4285f4 90deg 180deg, #34a853 180deg 270deg, #fbbc05 270deg 360deg);
      border-radius: 50%;
      color: white;
      font-size: 12px;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .social-hint {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
      font-size: 12px;
      color: #666;
      justify-content: center;
    }

    .social-hint i {
      color: #667eea;
    }

    /* Lien de connexion */
    .login-link {
      text-align: center;
      padding-top: 20px;
      border-top: 1px solid #e1e5e9;
    }

    .login-link p {
      color: #7f8c8d;
      margin: 0;
    }

    .login-text {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }

    .login-text:hover {
      text-decoration: underline;
      color: #764ba2;
    }

    /* Footer */
    .register-footer {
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
      .register-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .register-illustration {
        text-align: center;
        padding: 20px;
      }

      .illustration-content h2 {
        font-size: 2rem;
      }

      .header {
        padding: 20px;
      }

      .form-row {
        flex-direction: column;
        gap: 0;
      }
    }

    @media (max-width: 768px) {
      .register-form-section {
        padding: 30px 20px;
      }

      .form-section {
        padding: 20px;
      }

      .benefit-item {
        padding: 10px 12px;
      }
    }
  `],
  imports: [FormsModule, HttpClientModule, CommonModule, RouterModule]
})
export class RegisterComponent {

  // Données du formulaire
  nom: string = '';
  prenom: string = '';
  email: string = '';
  motDePasse: string = '';
  sexe: string = '';
  nationalite: string = '';
  dateNaissance: string = '';
  typePieceIdentite: string = '';
  numeroPieceIdentite: string = '';

  // Dates limites pour la date de naissance
  maxDate: string = new Date().toISOString().split('T')[0]; // Aujourd'hui
  minDate: string = new Date(new Date().getFullYear() - 100, 0, 1).toISOString().split('T')[0]; // Il y a 100 ans

  // Liste des pays avec drapeaux
  countries = [
    { flag: '🇫🇷', name: 'Française' },
    { flag: '🇩🇿', name: 'Algérienne' },
    { flag: '🇹🇳', name: 'Tunisienne' },
    { flag: '🇲🇦', name: 'Marocaine' },
    { flag: '🇧🇪', name: 'Belge' },
    { flag: '🇨🇭', name: 'Suisse' },
    { flag: '🇨🇦', name: 'Canadienne' },
    { flag: '🇺🇸', name: 'Américaine' },
    { flag: '🇬🇧', name: 'Britannique' },
    { flag: '🇩🇪', name: 'Allemande' },
    { flag: '🇪🇸', name: 'Espagnole' },
    { flag: '🇮🇹', name: 'Italienne' },
    { flag: '🇵🇹', name: 'Portugaise' },
    { flag: '🇳🇱', name: 'Néerlandaise' },
    { flag: '🇸🇳', name: 'Sénégalaise' },
    { flag: '🇨🇮', name: 'Ivoirienne' },
    { flag: '🇨🇲', name: 'Camerounaise' },
    { flag: '🇦🇺', name: 'Australienne' },
    { flag: '🇯🇵', name: 'Japonaise' },
    { flag: '🇨🇳', name: 'Chinoise' },
    { flag: '🇧🇷', name: 'Brésilienne' },
    { flag: '🇲🇽', name: 'Mexicaine' },
    { flag: '🇷🇺', name: 'Russe' },
    { flag: '🇮🇳', name: 'Indienne' }
  ];

  constructor(private http: HttpClient) {}

  onSubmit() {
    // Validation
    if (!this.validateForm()) {
      return;
    }

    // Validation de l'âge (minimum 18 ans)
    const age = this.calculateAge();
    if (age < 18) {
      alert('Vous devez avoir au moins 18 ans pour vous inscrire');
      return;
    }

    // Préparation des données
    const body = {
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      motDePasse: this.motDePasse,
      sexe: this.sexe,
      nationalite: this.nationalite,
      dateNaissance: this.dateNaissance,
      typePieceIdentite: this.typePieceIdentite,
      numeroPieceIdentite: this.numeroPieceIdentite
    };

    console.log('Données envoyées:', body);

    // Envoi de la requête
    this.http.post('http://localhost:8081/api/auth/register', body)
      .subscribe({
        next: () => {
          alert('✅ Inscription réussie ! Vous pouvez maintenant vous connecter.');
          this.clearForm();
        },
        error: (err) => {
          const message = err.error?.message ||
            err.error?.error ||
            JSON.stringify(err.error) ||
            'Erreur lors de l\'inscription';
          alert(`❌ Erreur : ${message}`);
        }
      });
  }

  validateForm(): boolean {
    const requiredFields = [
      { value: this.nom, name: 'Nom' },
      { value: this.prenom, name: 'Prénom' },
      { value: this.email, name: 'Email' },
      { value: this.motDePasse, name: 'Mot de passe' },
      { value: this.sexe, name: 'Genre' },
      { value: this.dateNaissance, name: 'Date de naissance' },
      { value: this.typePieceIdentite, name: 'Type de pièce d\'identité' },
      { value: this.numeroPieceIdentite, name: 'Numéro de pièce d\'identité' }
    ];

    const missingFields = requiredFields
      .filter(field => !field.value || field.value.trim() === '')
      .map(field => field.name);

    if (missingFields.length > 0) {
      alert(`Veuillez remplir les champs obligatoires :\n${missingFields.join('\n')}`);
      return false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      alert('Veuillez entrer une adresse email valide');
      return false;
    }

    // Validation du mot de passe
    if (this.motDePasse.length < 8) {
      alert('Le mot de passe doit contenir au moins 8 caractères');
      return false;
    }

    return true;
  }

  // Fonction pour calculer l'âge à partir de la date de naissance
  calculateAge(): number {
    if (!this.dateNaissance) return 0;

    const birthDate = new Date(this.dateNaissance);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  // Fonction pour évaluer la force du mot de passe
  getPasswordStrength(): number {
    if (!this.motDePasse) return 0;

    let strength = 0;

    // Longueur
    if (this.motDePasse.length >= 8) strength++;
    if (this.motDePasse.length >= 12) strength++;

    // Complexité
    if (/[A-Z]/.test(this.motDePasse)) strength++;
    if (/[0-9]/.test(this.motDePasse)) strength++;
    if (/[^A-Za-z0-9]/.test(this.motDePasse)) strength++;

    return strength;
  }

  getPasswordStrengthClass(): string {
    const strength = this.getPasswordStrength();
    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'medium';
    return 'strong';
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    if (strength <= 2) return 'Faible';
    if (strength <= 4) return 'Moyen';
    return 'Fort';
  }

  // Fonction pour réinitialiser le formulaire
  clearForm() {
    this.nom = '';
    this.prenom = '';
    this.email = '';
    this.motDePasse = '';
    this.sexe = '';
    this.nationalite = '';
    this.dateNaissance = '';
    this.typePieceIdentite = '';
    this.numeroPieceIdentite = '';
  }
}

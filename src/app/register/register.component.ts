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

                <div class="input-group">
                  <div class="input-wrapper">
                    <input 
                      type="email" 
                      [(ngModel)]="email" 
                      name="email"
                      required 
                      placeholder="Adresse email"
                      class="form-input">
                    <span class="input-label">Email</span>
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
                    <span class="input-label">Mot de passe</span>
                  </div>
                </div>

                <div class="input-group">
                  <label class="select-label">Genre</label>
                  <select [(ngModel)]="sexe" name="sexe" class="form-select" required>
                    <option value="">Sélectionnez votre genre</option>
                    <option value="HOMME">Homme</option>
                    <option value="FEMME">Femme</option>
                    <option value="AUTRE">Autre</option>
                  </select>
                </div>

                <div class="form-options">
                  <label class="terms-checkbox">
                    <input type="checkbox" required>
                    <span class="checkmark"></span>
                    J'accepte les <a href="#" class="terms-link">conditions d'utilisation</a> et la <a href="#" class="terms-link">politique de confidentialité</a>
                  </label>
                </div>

                <button type="submit" class="register-btn">
                  <span class="btn-text">Créer mon compte</span>
                  <span class="btn-arrow">→</span>
                </button>

                <div class="button-group">
                  <button type="button" class="clear-btn" (click)="clearForm()">
                    🔄 Réinitialiser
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

    .home-btn {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .home-btn:hover {
      background: rgba(255,255,255,0.2);
    }

    .login-btn {
      padding: 10px 24px;
      background: white;
      color: #667eea;
      border-radius: 25px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102,126,234,0.3);
    }

    .login-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102,126,234,0.4);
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
      background: rgba(102,126,234,0.1);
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
      box-shadow: 0 4px 10px rgba(102,126,234,0.3);
    }

    .benefit-item:hover .benefit-icon {
      transform: scale(1.1) rotate(5deg);
      box-shadow: 0 6px 15px rgba(102,126,234,0.4);
    }

    /* Colonne formulaire */
    .register-form-section {
      background: #f8f9fa;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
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

    /* Inputs modernes */
    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 25px;
    }

    .input-group {
      flex: 1;
      margin-bottom: 25px;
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
      box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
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

    /* Options du formulaire */
    .form-options {
      margin-bottom: 30px;
    }

    .terms-checkbox {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      color: #2c3e50;
      font-size: 14px;
      cursor: pointer;
      line-height: 1.4;
    }

    .terms-checkbox input[type="checkbox"] {
      accent-color: #667eea;
      transform: scale(1.2);
      margin-top: 2px;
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
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }

    .register-btn:hover::before {
      left: 100%;
    }

    .register-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.4);
    }

    .btn-arrow {
      font-size: 18px;
      transition: transform 0.3s ease;
    }

    .register-btn:hover .btn-arrow {
      transform: translateX(4px);
    }

    /* Bouton de réinitialisation */
    .button-group {
      display: flex;
      gap: 15px;
    }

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
    }

    .clear-btn:hover {
      background: #667eea;
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(102,126,234,0.3);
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
      box-shadow: 0 4px 15px rgba(102,126,234,0.2);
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

    /* Lien de connexion */
    .login-link {
      text-align: center;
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

      .button-group {
        flex-direction: column;
      }
    }
  `],
  imports: [FormsModule, HttpClientModule, CommonModule, RouterModule]
})
export class RegisterComponent {

  nom: string = '';
  prenom: string = '';
  email: string = '';
  motDePasse: string = '';
  sexe: string = '';

  constructor(private http: HttpClient) {}

  onSubmit() {
    // Validation simple
    if (!this.nom || !this.prenom || !this.email || !this.motDePasse || !this.sexe) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const body = { 
      nom: this.nom, 
      prenom: this.prenom, 
      email: this.email, 
      motDePasse: this.motDePasse, 
      sexe: this.sexe 
    };

    this.http.post('http://localhost:8081/api/auth/register', body)
      .subscribe({
        next: () => alert('Inscription réussie !'),
        error: (err) => {
          const message = err.error?.message || JSON.stringify(err.error) || 'Erreur inconnue';
          alert('Erreur : ' + message);
        }
      });
  }

  // Fonction pour réinitialiser le formulaire
  clearForm() {
    this.nom = '';
    this.prenom = '';
    this.email = '';
    this.motDePasse = '';
    this.sexe = '';
  }
}
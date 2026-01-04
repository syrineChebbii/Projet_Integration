import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <!-- Header avec dégradé violet comme l'accueil -->
      <header class="header">
        <div class="logo">
          <h1>TravelX</h1>
        </div>
        <nav class="nav">
          <a routerLink="/" class="home-btn">🏠 Accueil</a>
          <a routerLink="/register" class="register-btn">S'inscrire</a>
        </nav>
      </header>

      <!-- Section principale avec fond blanc -->
      <section class="login-section">
        <div class="login-wrapper">
          <!-- Colonne gauche - Illustration -->
          <div class="login-illustration">
            <div class="illustration-content">
              <h2>Explorez le monde avec TravelX</h2>
              <p>Rejoignez notre communauté de voyageurs et découvrez des destinations incroyables</p>
              <div class="benefits">
                <div class="benefit-item">
                  <span class="benefit-icon">🎯</span>
                  <span>Offres exclusives</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">⭐</span>
                  <span>Programme de fidélité</span>
                </div>
                <div class="benefit-item">
                  <span class="benefit-icon">🔒</span>
                  <span>Paiements sécurisés</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Colonne droite - Formulaire -->
          <div class="login-form-section">
            <div class="form-container">
              <div class="form-header">
                <h3>Connexion</h3>
                <p>Bienvenue de retour !</p>
              </div>

              <!-- Message d'erreur -->
              <div *ngIf="errorMessage" class="error-message">
                <span class="error-icon">⚠️</span>
                {{ errorMessage }}
              </div>

              <!-- Formulaire -->
              <form (ngSubmit)="login()" class="login-form">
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
                      [(ngModel)]="password"
                      name="password"
                      required

                      placeholder="Mot de passe"
                      class="form-input">
                    <span class="input-label">Mot de passe</span>
                  </div>
                </div>

                <div class="form-options">
                  <label class="remember-me">
                    <input type="checkbox">
                    <span class="checkmark"></span>
                    Se souvenir de moi
                  </label>
                  <a routerLink="/forgot-password" class="forgot-link">Mot de passe oublié ?</a>
                </div>

                <button type="submit" class="login-btn">
                  <span class="btn-text">Se connecter</span>
                  <span class="btn-arrow">→</span>
                </button>
              </form>

              <!-- Séparateur -->
              <div class="separator">
                <span>ou</span>
              </div>

              <!-- Bouton Google -->
              <div class="social-login">
                <a href="http://localhost:8081/oauth2/authorization/google" class="google-btn">
                  <span class="google-logo">G</span>
                  Continuer avec Google
                </a>
              </div>

              <!-- Lien d'inscription -->
              <div class="signup-link">
                <p>Nouveau sur TravelX ? <a routerLink="/register" class="signup-text">Créer un compte</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer avec dégradé violet -->
      <footer class="login-footer">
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
    .login-container {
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

    .register-btn {
      padding: 10px 24px;
      background: white;
      color: #667eea;
      border-radius: 25px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102,126,234,0.3);
    }

    .register-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102,126,234,0.4);
      background: #f8f9fa;
    }

    /* Section principale */
    .login-section {
      padding: 60px 20px;
      background: white;
    }

    .login-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    /* Colonne illustration */
    .login-illustration {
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
    }

    /* Colonne formulaire */
    .login-form-section {
      background: #f8f9fa;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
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
    .input-group {
      margin-bottom: 25px;
    }

    .input-wrapper {
      position: relative;
    }

    .form-input {
      width: 100%;
      padding: 16px 20px;
      border: 2px solid #e1e5e9;
      border-radius: 12px;
      font-size: 16px;
      background: white;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .form-input:focus {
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

    /* Options du formulaire */
    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .remember-me {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #2c3e50;
      font-size: 14px;
      cursor: pointer;
    }

    .forgot-link {
      color: #667eea;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
    }

    .forgot-link:hover {
      text-decoration: underline;
      color: #764ba2;
    }

    /* Bouton de connexion */
    .login-btn {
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
      margin-bottom: 25px;
    }

    .login-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.4);
    }

    .btn-arrow {
      font-size: 18px;
      transition: transform 0.3s ease;
    }

    .login-btn:hover .btn-arrow {
      transform: translateX(4px);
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
      margin-bottom: 25px;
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

    /* Lien d'inscription */
    .signup-link {
      text-align: center;
    }

    .signup-link p {
      color: #7f8c8d;
      margin: 0;
    }

    .signup-text {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
    }

    .signup-text:hover {
      text-decoration: underline;
      color: #764ba2;
    }

    /* Message d'erreur */
    .error-message {
      background: #ffeaea;
      color: #e74c3c;
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      border-left: 4px solid #667eea;
    }

    .error-icon {
      font-size: 16px;
    }

    /* Footer */
    .login-footer {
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
      .login-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .login-illustration {
        text-align: center;
        padding: 20px;
      }

      .illustration-content h2 {
        font-size: 2rem;
      }

      .header {
        padding: 20px;
      }
    }

    @media (max-width: 768px) {
      .form-options {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }

      .login-form-section {
        padding: 30px 20px;
      }
    }
  `]
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Connexion réussie', response);

        // Redirection selon rôle
        if (response.role === 'ROLE_ADMIN') {
          this.router.navigate(['/admin/users']);
        } else {
          this.router.navigate(['/profil']);
        }
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = err.error || 'Email ou mot de passe incorrect';
      }
    });
  }
}

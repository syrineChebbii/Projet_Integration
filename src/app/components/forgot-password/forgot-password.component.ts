import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  template: `
    <div class="forgot-password-container">
      <!-- Header avec dégradé violet comme l'accueil -->
      <header class="header">
        <div class="logo">
          <h1>TravelX</h1>
        </div>
        <nav class="nav">
          <a routerLink="/" class="home-btn">🏠 Accueil</a>
          <a routerLink="/login" class="login-btn">Se connecter</a>
          <a routerLink="/register" class="register-btn">S'inscrire</a>
        </nav>
      </header>

      <!-- Section principale -->
      <section class="forgot-password-section">
        <div class="forgot-password-wrapper">
          <!-- Colonne gauche - Illustration -->
          <div class="forgot-password-illustration">
            <div class="illustration-content">
              <h2>Mot de passe oublié ?</h2>
              <p>Ne vous inquiétez pas, nous allons vous aider à récupérer l'accès à votre compte</p>
              <div class="recovery-steps">
                <div class="step-item">
                  <span class="step-number">1</span>
                  <div class="step-content">
                    <h4>Entrez votre email</h4>
                    <p>Saisissez l'adresse email associée à votre compte TravelX</p>
                  </div>
                </div>
                <div class="step-item">
                  <span class="step-number">2</span>
                  <div class="step-content">
                    <h4>Recevez le lien</h4>
                    <p>Nous vous enverrons un lien de réinitialisation par email</p>
                  </div>
                </div>
                <div class="step-item">
                  <span class="step-number">3</span>
                  <div class="step-content">
                    <h4>Créez un nouveau mot de passe</h4>
                    <p>Choisissez un nouveau mot de passe sécurisé pour votre compte</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Colonne droite - Formulaire -->
          <div class="forgot-password-form-section">
            <div class="form-container">
              <div class="form-header">
                <h3>Réinitialiser le mot de passe</h3>
                <p>Entrez votre email pour recevoir les instructions</p>
              </div>

              <!-- Message de statut -->
              <div *ngIf="message" 
                   [class]="messageType === 'error' ? 'error-message' : 'success-message'">
                <span class="message-icon">{{ messageType === 'error' ? '⚠️' : '✅' }}</span>
                {{ message }}
              </div>

              <!-- Loading indicator -->
              <div *ngIf="isLoading" class="loading-indicator">
                <div class="spinner"></div>
                <span>Envoi en cours...</span>
              </div>

              <!-- Formulaire -->
              <form (ngSubmit)="onSubmit()" class="forgot-password-form" *ngIf="!isLoading">
                <div class="input-group">
                  <div class="input-wrapper">
                    <input 
                      type="email" 
                      [(ngModel)]="email" 
                      name="email"
                      required 
                      placeholder="Adresse email"
                      class="form-input"
                      [disabled]="isLoading">
                    <span class="input-label">Email</span>
                  </div>
                  <p class="input-help">
                    Entrez l'adresse email que vous avez utilisée pour créer votre compte
                  </p>
                </div>

                <button type="submit" class="submit-btn" [disabled]="!email || isLoading">
                  <span class="btn-text">
                    {{ isLoading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation' }}
                  </span>
                  <span class="btn-icon">📧</span>
                </button>
              </form>

              <!-- Lien de retour -->
              <div class="back-link">
                <a routerLink="/login" class="back-text">
                  <span class="back-arrow">←</span>
                  Retour à la connexion
                </a>
              </div>

              <!-- Assistance -->
              <div class="help-section">
                <div class="help-content">
                  <h4>Besoin d'aide ?</h4>
                  <p>Si vous ne recevez pas l'email ou rencontrez des problèmes, contactez notre support.</p>
                  <a href="mailto:support@travelx.com" class="support-link">📞 Contacter le support</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer avec dégradé violet -->
      <footer class="forgot-password-footer">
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
    .forgot-password-container {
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

    .home-btn, .login-btn {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .home-btn:hover, .login-btn:hover {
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
    .forgot-password-section {
      padding: 60px 20px;
      background: white;
    }

    .forgot-password-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    /* Colonne illustration */
    .forgot-password-illustration {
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

    .recovery-steps {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .step-item {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      padding: 20px;
      border-radius: 15px;
      background: #f8f9fa;
      transition: all 0.3s ease;
      border-left: 4px solid transparent;
    }

    .step-item:hover {
      background: rgba(102,126,234,0.1);
      border-left-color: #667eea;
      transform: translateX(5px);
    }

    .step-number {
      width: 35px;
      height: 35px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 14px;
      flex-shrink: 0;
    }

    .step-content h4 {
      color: #2c3e50;
      margin: 0 0 5px 0;
      font-size: 1.1rem;
    }

    .step-content p {
      color: #7f8c8d;
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.4;
    }

    /* Colonne formulaire */
    .forgot-password-form-section {
      background: #f8f9fa;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      border: 1px solid #e1e5e9;
      position: relative;
      overflow: hidden;
    }

    .forgot-password-form-section::before {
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

    /* Messages */
    .success-message, .error-message {
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .success-message {
      background: #d4edda;
      color: #155724;
      border-left: 4px solid #28a745;
    }

    .error-message {
      background: #ffeaea;
      color: #e74c3c;
      border-left: 4px solid #667eea;
    }

    .message-icon {
      font-size: 16px;
    }

    /* Loading indicator */
    .loading-indicator {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .spinner {
      width: 20px;
      height: 20px;
      border: 2px solid #e3e3e3;
      border-top: 2px solid #667eea;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Inputs modernes */
    .input-group {
      margin-bottom: 25px;
    }

    .input-wrapper {
      position: relative;
      margin-bottom: 10px;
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

    .input-help {
      color: #7f8c8d;
      font-size: 12px;
      margin: 8px 0 0 0;
      line-height: 1.4;
    }

    /* Bouton d'envoi */
    .submit-btn {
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
      position: relative;
      overflow: hidden;
    }

    .submit-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s;
    }

    .submit-btn:hover::before {
      left: 100%;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.4);
    }

    .submit-btn:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .submit-btn:disabled::before {
      display: none;
    }

    .btn-icon {
      font-size: 18px;
    }

    /* Lien de retour */
    .back-link {
      text-align: center;
      margin-bottom: 30px;
    }

    .back-text {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
    }

    .back-text:hover {
      color: #764ba2;
      transform: translateX(-5px);
    }

    .back-arrow {
      font-size: 18px;
    }

    /* Section d'aide */
    .help-section {
      background: rgba(102,126,234,0.05);
      padding: 20px;
      border-radius: 12px;
      border-left: 4px solid #667eea;
    }

    .help-content h4 {
      color: #2c3e50;
      margin: 0 0 10px 0;
      font-size: 1.1rem;
    }

    .help-content p {
      color: #7f8c8d;
      margin: 0 0 15px 0;
      font-size: 0.9rem;
      line-height: 1.4;
    }

    .support-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
    }

    .support-link:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    /* Footer */
    .forgot-password-footer {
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
      .forgot-password-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .forgot-password-illustration {
        text-align: center;
        padding: 20px;
      }

      .illustration-content h2 {
        font-size: 2rem;
      }

      .header {
        padding: 20px;
        flex-direction: column;
        gap: 15px;
      }

      .nav {
        flex-wrap: wrap;
        justify-content: center;
      }
    }

    @media (max-width: 768px) {
      .forgot-password-form-section {
        padding: 30px 20px;
      }

      .step-item {
        flex-direction: column;
        text-align: center;
        gap: 10px;
      }

      .step-number {
        align-self: center;
      }
    }
  `]
})
export class ForgotPasswordComponent {

  email: string = '';
  message: string = '';
  messageType: 'success' | 'error' = 'success';
  isLoading: boolean = false;

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.email) return;

    this.isLoading = true;
    this.message = '';
    
    const body = { email: this.email };

    this.http.post<{message: string}>('http://localhost:8081/api/auth/forgot-password', body)
      .subscribe({
        next: (response) => {
          this.message = response.message;
          this.messageType = 'success';
          this.isLoading = false;
          
          // Réinitialiser le formulaire après succès
          this.email = '';
        },
        error: (err) => {
          console.error('Erreur:', err);
          this.message = err.error?.message || 'Erreur lors de l\'envoi de l\'email. Veuillez réessayer.';
          this.messageType = 'error';
          this.isLoading = false;
        }
      });
  }
}
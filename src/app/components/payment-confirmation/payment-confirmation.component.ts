// payment-confirmation-component.component.ts - VERSION COMPLÈTE
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment-confirmation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="confirmation-container">
      <div class="confirmation-card">
        <!-- État : En attente -->
        <div *ngIf="paymentStatus === 'pending'" class="status-section">
          <div class="status-icon pending">
            ⏳
          </div>
          <h1 class="status-title">
            Traitement en cours...
          </h1>
          <p class="status-message">
            Vérification de votre paiement. Veuillez patienter.
          </p>
          <div class="loading-spinner"></div>
        </div>

        <!-- État : Succès -->
        <div *ngIf="paymentStatus === 'success'" class="status-section">
          <div class="status-icon success">
            ✅
          </div>

          <h1 class="status-title">
            Paiement Réussi !
          </h1>

          <p class="status-message">
            Votre paiement a été traité avec succès.
            <span *ngIf="emailSent">Un email de confirmation vous a été envoyé à <strong>{{customerEmail}}</strong>.</span>
            <span *ngIf="!emailSent">Votre paiement est confirmé.</span>
          </p>

          <div class="confirmation-details">
            <div class="detail-item">
              <span class="label">N° de réservation :</span>
              <span class="value">{{reservationNumber}}</span>
            </div>
            <div class="detail-item">
              <span class="label">Référence :</span>
              <span class="value">{{sessionId || 'N/A'}}</span>
            </div>
            <div class="detail-item">
              <span class="label">Email :</span>
              <span class="value">{{customerEmail}}</span>
            </div>
            <div *ngIf="reservationId" class="detail-item">
              <span class="label">ID Réservation :</span>
              <span class="value">{{reservationId}}</span>
            </div>
          </div>

          <div class="action-buttons">
            <button class="btn-primary" (click)="goToReservation()">
              👁️ Voir ma réservation
            </button>
            <button *ngIf="!emailSent" class="btn-resend" (click)="resendEmail()">
              📧 Renvoyer l'email
            </button>
            <button class="btn-secondary" (click)="goHome()">
              🏠 Retour à l'accueil
            </button>
          </div>

          <div class="additional-info" *ngIf="emailSent">
            <h3>📧 Email de confirmation</h3>
            <p>• Vérifiez votre boîte de réception (et les spams)</p>
            <p>• L'email contient votre reçu officiel</p>
            <p>• Présentez le numéro de réservation à la réception</p>

            <div class="email-preview" *ngIf="showEmailPreview">
              <h4>À quoi ressemble votre email :</h4>
              <div class="email-content">
                <p><strong>Objet :</strong> Confirmation de votre réservation #{{reservationNumber}}</p>
                <p><strong>Expéditeur :</strong> no-reply&#64;travelx.com</p>
                <p><strong>Contenu :</strong> Confirmation de paiement, reçu, détails de séjour</p>
              </div>
            </div>

            <button class="btn-link" (click)="toggleEmailPreview()">
              {{showEmailPreview ? 'Masquer' : 'Voir'}} aperçu email
            </button>
          </div>

          <div class="support-section">
            <h3>❓ Besoin d'aide ?</h3>
            <p>Contactez notre support :</p>
            <p>📧 support&#64;travelx.com | 📞 +33 1 23 45 67 89</p>
          </div>
        </div>

        <!-- État : Erreur -->
        <div *ngIf="paymentStatus === 'error'" class="status-section">
          <div class="status-icon error">
            ❌
          </div>

          <h1 class="status-title">
            Échec du Paiement
          </h1>

          <p class="status-message">
            {{errorMessage}}
          </p>

          <div class="action-buttons">
            <button class="btn-primary" (click)="retryPayment()">
              🔄 Réessayer le paiement
            </button>
            <button class="btn-secondary" (click)="goHome()">
              🏠 Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .confirmation-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }

    .confirmation-card {
      background: white;
      border-radius: 20px;
      padding: 40px;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      text-align: center;
    }

    .status-section {
      width: 100%;
    }

    .status-icon {
      font-size: 80px;
      margin-bottom: 30px;
    }

    .status-icon.success {
      color: #10b981;
      animation: bounce 0.5s ease;
    }

    .status-icon.pending {
      color: #f59e0b;
      animation: pulse 2s infinite;
    }

    .status-icon.error {
      color: #ef4444;
    }

    .status-title {
      font-size: 28px;
      color: #1f2937;
      margin-bottom: 20px;
    }

    .status-message {
      color: #6b7280;
      margin-bottom: 30px;
      font-size: 16px;
      line-height: 1.6;
    }

    .loading-spinner {
      width: 50px;
      height: 50px;
      border: 5px solid #f3f3f3;
      border-top: 5px solid #3b82f6;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 30px auto;
    }

    .confirmation-details {
      background: #f9fafb;
      border-radius: 10px;
      padding: 20px;
      margin: 30px 0;
      text-align: left;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid #e5e7eb;
    }

    .detail-item:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }

    .label {
      color: #6b7280;
      font-weight: 500;
    }

    .value {
      color: #1f2937;
      font-weight: 600;
      font-family: monospace;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin: 30px 0;
    }

    .btn-primary, .btn-secondary, .btn-resend, .btn-link {
      padding: 15px 30px;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      border: none;
      font-size: 16px;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
      border: 1px solid #d1d5db;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .btn-resend {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
    }

    .btn-resend:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(16, 185, 129, 0.4);
    }

    .btn-link {
      background: transparent;
      color: #3b82f6;
      text-decoration: underline;
      padding: 5px;
      font-size: 14px;
    }

    .additional-info {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      color: #6b7280;
      font-size: 14px;
      text-align: left;
    }

    .additional-info h3 {
      color: #1f2937;
      margin-bottom: 15px;
    }

    .email-preview {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 15px;
      margin: 15px 0;
    }

    .email-content {
      background: white;
      padding: 15px;
      border-radius: 6px;
      border: 1px dashed #cbd5e1;
    }

    .support-section {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
      color: #6b7280;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    @media (max-width: 768px) {
      .confirmation-card {
        padding: 20px;
      }

      .action-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class PaymentConfirmationComponent implements OnInit {
  paymentStatus: 'pending' | 'success' | 'error' = 'pending';
  emailSent = false;
  errorMessage = '';

  sessionId = '';
  reservationId = '';
  reservationNumber = '';
  customerEmail = '';
  showEmailPreview = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(async params => {
      console.log('🔍 Paramètres URL:', params);

      // 1. Récupérer depuis l'URL (priorité)
      this.sessionId = params['session_id'] || params['sessionId'] || '';
      this.reservationId = params['reservationId'] || '';

      // 2. Récupérer depuis localStorage (fallback)
      if (!this.sessionId) {
        this.sessionId = localStorage.getItem('stripe_session_id') || '';
      }
      if (!this.reservationId) {
        this.reservationId = localStorage.getItem('reservation_id') || '';
      }

      // 3. Toujours essayer de récupérer l'email
      this.customerEmail = params['customer_email'] ||
        localStorage.getItem('customer_email') ||
        '';

      // 4. Récupérer le numéro de réservation
      const storedData = localStorage.getItem('reservation_data');
      if (storedData) {
        try {
          const data = JSON.parse(storedData);
          this.reservationNumber = data.reservationNumber || `RES-${Date.now()}`;
          this.customerEmail = data.contactEmail || this.customerEmail;
        } catch (e) {
          console.warn('Erreur parsing reservation_data');
        }
      }

      console.log('📋 Données récupérées:', {
        sessionId: this.sessionId,
        reservationId: this.reservationId,
        reservationNumber: this.reservationNumber,
        email: this.customerEmail
      });

      // 5. Vérifier le statut et envoyer l'email
      if (this.sessionId && this.reservationId) {
        await this.checkPaymentAndSendEmail();
      } else {
        this.paymentStatus = 'error';
        this.errorMessage = 'Informations de paiement incomplètes.';
        this.cleanupLocalStorage();
      }
    });
  }

  async checkPaymentAndSendEmail() {
    try {
      console.log('🔍 Vérification paiement et envoi email...');

      // 1. D'abord vérifier le statut du paiement
      const checkUrl = `http://localhost:8081/api/stripe/check-payment/${this.sessionId}`;
      const statusResponse = await this.http.get<any>(checkUrl).toPromise();

      console.log('📊 Statut paiement:', statusResponse);

      if (statusResponse?.paid) {
        // 2. Envoyer l'email de confirmation
        console.log('📧 Envoi email de confirmation...');
        const emailUrl = `http://localhost:8081/api/stripe/verify-and-send-email/${this.sessionId}`;

        try {
          const emailResponse = await this.http.post<any>(emailUrl, {}).toPromise();
          console.log('📧 Réponse email:', emailResponse);

          if (emailResponse?.success) {
            this.emailSent = true;
            this.paymentStatus = 'success';
            this.reservationNumber = emailResponse.reservationNumber || this.reservationNumber;
          } else {
            // Paiement OK mais email échoué
            this.emailSent = false;
            this.paymentStatus = 'success';
            console.warn('⚠️ Paiement confirmé mais email non envoyé');
          }
        } catch (emailError: any) {
          // Erreur spécifique à l'envoi d'email
          console.error('❌ Erreur envoi email:', emailError);
          this.emailSent = false;
          this.paymentStatus = 'success'; // Paiement quand même OK
        }
      } else {
        // Paiement non encore confirmé
        this.paymentStatus = 'pending';
        setTimeout(() => this.checkPaymentAndSendEmail(), 3000); // Réessayer
      }

    } catch (error: any) {
      console.error('❌ Erreur vérification paiement:', error);

      this.paymentStatus = 'error';

      if (error.status === 0) {
        this.errorMessage = 'Serveur non disponible. Vérifiez votre connexion.';
      } else if (error.status === 404) {
        this.errorMessage = 'Session de paiement non trouvée.';
      } else {
        this.errorMessage = error.message || 'Erreur lors de la vérification.';
      }

      this.cleanupLocalStorage();
    }
  }

  async resendEmail() {
    try {
      console.log('🔄 Renvoi de l\'email...');

      const emailUrl = `http://localhost:8081/api/stripe/verify-and-send-email/${this.sessionId}`;
      const response = await this.http.post<any>(emailUrl, {}).toPromise();

      if (response?.success) {
        this.emailSent = true;
        alert('✅ Email renvoyé avec succès !');
      } else {
        alert('❌ Échec du renvoi de l\'email.');
      }
    } catch (error) {
      console.error('❌ Erreur renvoi email:', error);
      alert('❌ Erreur lors du renvoi de l\'email.');
    }
  }

  private cleanupLocalStorage() {
    // Nettoyage différé
    setTimeout(() => {
      localStorage.removeItem('stripe_session_id');
      localStorage.removeItem('reservation_id');
      localStorage.removeItem('customer_email');
      localStorage.removeItem('reservation_data');
      console.log('🧹 localStorage nettoyé');
    }, 30000);
  }

  goToReservation() {
    if (this.reservationId) {
      this.router.navigate(['/reservation/details', this.reservationId]);
    } else {
      alert('ID de réservation non disponible');
    }
  }

  goHome() {
    this.cleanupLocalStorage();
    this.router.navigate(['/']);
  }

  retryPayment() {
    this.cleanupLocalStorage();
    this.router.navigate(['/reservation/hotel'], {
      queryParams: { retry: true }
    });
  }

  toggleEmailPreview() {
    this.showEmailPreview = !this.showEmailPreview;
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ReclamationService, ReclamationRequest, ReclamationResponse } from '../../services/reclamation.service';

@Component({
  selector: 'app-reclamation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="reclamation-container">
      <!-- Header avec effet Glassmorphism -->
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
        </div>
        
        <div class="header-content">
          <!-- Navigation transparente -->
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goBack()">
              <span class="back-icon">←</span>
              <div class="brand-logo">✈️</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-actions">
              <a (click)="goBack()" class="nav-link">
                <span class="nav-icon">🏠</span>
                Retour à l'accueil
              </a>
            </div>
          </nav>

          <!-- Hero Section -->
          <div class="hero-section">
            <div class="hero-content">
              <div class="search-context">
                <div class="tag-group">
                  <span class="tag tag-primary">📝 Formulaire</span>
                  <span class="tag tag-secondary">⚠️ Réclamation</span>
                  <span class="tag tag-accent">🎯 Support</span>
                </div>
                <span class="context-label">SERVICE CLIENT TRAVELX</span>
                <h1 class="hero-title">
                  Signaler un
                  <span class="title-gradient">problème</span>
                  <span class="title-accent">.</span>
                </h1>
                <p class="hero-subtitle">Notre équipe est là pour vous aider avec <span class="highlight">vos réservations</span>, <span class="highlight">vos voyages</span> et <span class="highlight">tous vos besoins</span></p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Formulaire -->
      <div class="reclamation-form">
        <div class="form-intro">
          <div class="intro-icon">💬</div>
          <h2>Comment pouvons-nous vous aider ?</h2>
          <p>Décrivez-nous votre problème et nous ferons notre possible pour le résoudre rapidement</p>
        </div>

        <form (ngSubmit)="submitReclamation()" #reclamationForm="ngForm">
          <div class="form-grid">
            <!-- Type de service concerné -->
            <div class="form-section">
              <h3 class="section-title">
                <span class="section-icon">🎯</span>
                Service concerné
              </h3>
              
              <div class="form-group">
                <label for="serviceType">Type de service *</label>
                <select
                  id="serviceType"
                  [ngModel]="reclamation.serviceType"
                  (ngModelChange)="onServiceTypeChange($event)"
                  name="serviceType"
                  required
                  class="form-select"
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="hotel">Réservation d'hôtel</option>
                  <option value="flight">Réservation de vol</option>
                  <option value="car">Location de voiture</option>
                  <option value="package">Forfait voyage</option>
                  <option value="activity">Activités / Excursions</option>
                  <option value="insurance">Assurance voyage</option>
                  <option value="payment">Paiement / Facturation</option>
                  <option value="website">Problème technique du site</option>
                  <option value="other">Autre service</option>
                </select>
              </div>

              <!-- Hôtel spécifique -->
              <div *ngIf="showHotelFields" class="form-group">
                <label for="hotelName">Nom de l'hôtel</label>
                <input
                  type="text"
                  id="hotelName"
                  [ngModel]="reclamation.hotelName"
                  (ngModelChange)="updateReclamation('hotelName', $event)"
                  name="hotelName"
                  placeholder="Nom de l'établissement"
                  class="form-input"
                >
              </div>

              <!-- Vol spécifique -->
              <div *ngIf="showFlightFields" class="form-group">
                <label for="flightNumber">Numéro de vol</label>
                <input
                  type="text"
                  id="flightNumber"
                  [ngModel]="uiProperties.flightNumber"
                  (ngModelChange)="updateUIProperty('flightNumber', $event)"
                  name="flightNumber"
                  placeholder="Ex: AF123"
                  class="form-input"
                >
              </div>

              <!-- Voiture spécifique -->
              <div *ngIf="showCarFields" class="form-group">
                <label for="carRentalCompany">Agence de location</label>
                <input
                  type="text"
                  id="carRentalCompany"
                  [ngModel]="uiProperties.carRentalCompany"
                  (ngModelChange)="updateUIProperty('carRentalCompany', $event)"
                  name="carRentalCompany"
                  placeholder="Nom de l'agence"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="reservationNumber">Numéro de réservation</label>
                <input
                  type="text"
                  id="reservationNumber"
                  [ngModel]="reclamation.reservationNumber"
                  (ngModelChange)="updateReclamation('reservationNumber', $event)"
                  name="reservationNumber"
                  placeholder="Ex: TRAVELX-123456"
                  class="form-input"
                >
                <small class="field-hint">(Obligatoire si vous avez une réservation)</small>
              </div>

              <div class="form-group">
                <label for="travelDate">Date du voyage</label>
                <div class="date-inputs">
                  <input
                    type="date"
                    [ngModel]="uiProperties.travelStartDate"
                    (ngModelChange)="onTravelDateChange('start', $event)"
                    name="travelStartDate"
                    class="form-input"
                    placeholder="Date de début"
                  >
                  <input
                    type="date"
                    [ngModel]="uiProperties.travelEndDate"
                    (ngModelChange)="onTravelDateChange('end', $event)"
                    name="travelEndDate"
                    class="form-input"
                    placeholder="Date de fin"
                  >
                </div>
              </div>
            </div>

            <!-- Informations personnelles -->
            <div class="form-section">
              <h3 class="section-title">
                <span class="section-icon">👤</span>
                Vos coordonnées
              </h3>
              
              <div class="form-group">
                <label for="fullName">Nom complet *</label>
                <input
                  type="text"
                  id="fullName"
                  [ngModel]="reclamation.fullName"
                  (ngModelChange)="updateReclamation('fullName', $event)"
                  name="fullName"
                  required
                  placeholder="Votre nom complet"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  [ngModel]="reclamation.email"
                  (ngModelChange)="updateReclamation('email', $event)"
                  name="email"
                  required
                  placeholder="votre@email.com"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="phone">Téléphone *</label>
                <input
                  type="tel"
                  id="phone"
                  [ngModel]="reclamation.phone"
                  (ngModelChange)="updateReclamation('phone', $event)"
                  name="phone"
                  required
                  placeholder="Votre numéro de téléphone"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label for="customerId">Numéro client TravelX</label>
                <input
                  type="text"
                  id="customerId"
                  [ngModel]="uiProperties.customerId"
                  (ngModelChange)="updateUIProperty('customerId', $event)"
                  name="customerId"
                  placeholder="Ex: CLT-789012"
                  class="form-input"
                >
              </div>

              <div class="form-group">
                <label>Préférence de contact</label>
                <div class="contact-preference">
                  <label class="preference-option">
                    <input
                      type="radio"
                      name="contactPreference"
                      value="email"
                      [ngModel]="uiProperties.contactPreference"
                      (ngModelChange)="updateUIProperty('contactPreference', $event)"
                    >
                    <span class="preference-label">
                      <span class="preference-icon">📧</span>
                      Email
                    </span>
                  </label>
                  <label class="preference-option">
                    <input
                      type="radio"
                      name="contactPreference"
                      value="phone"
                      [ngModel]="uiProperties.contactPreference"
                      (ngModelChange)="updateUIProperty('contactPreference', $event)"
                    >
                    <span class="preference-label">
                      <span class="preference-icon">📱</span>
                      Téléphone
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Détails de la réclamation -->
            <div class="form-section full-width">
              <h3 class="section-title">
                <span class="section-icon">⚠️</span>
                Détails du problème
              </h3>
              
              <div class="form-group">
                <label for="subject">Sujet de la réclamation *</label>
                <select
                  id="subject"
                  [ngModel]="reclamation.subject"
                  (ngModelChange)="updateReclamation('subject', $event)"
                  name="subject"
                  required
                  class="form-select"
                >
                  <option value="">Sélectionnez un type de problème</option>
                  <option value="booking">Problème de réservation</option>
                  <option value="cancellation">Annulation / Remboursement</option>
                  <option value="modification">Modification de réservation</option>
                  <option value="payment">Problème de paiement</option>
                  <option value="quality">Problème de qualité / Service</option>
                  <option value="delay">Retard / Annulation de vol</option>
                  <option value="lost-baggage">Bagage perdu / Endommagé</option>
                  <option value="website">Problème technique du site</option>
                  <option value="information">Information erronée</option>
                  <option value="refund">Demande de remboursement</option>
                  <option value="complaint">Plainte concernant un partenaire</option>
                  <option value="suggestion">Suggestion / Amélioration</option>
                  <option value="other">Autre problème</option>
                </select>
              </div>

              <div class="form-group">
                <label for="description">Description détaillée *</label>
                <textarea
                  id="description"
                  [ngModel]="reclamation.description"
                  (ngModelChange)="updateReclamation('description', $event)"
                  name="description"
                  required
                  rows="6"
                  placeholder="Décrivez votre problème en détail. Incluez toutes les informations pertinentes : dates, montants, noms des personnes concernées, etc."
                  class="form-textarea"
                ></textarea>
                <small class="field-hint">Plus votre description est précise, plus nous pourrons vous aider rapidement</small>
              </div>

              <div class="form-group">
                <label for="desiredResolution">Résolution souhaitée</label>
                <textarea
                  id="desiredResolution"
                  [ngModel]="uiProperties.desiredResolution"
                  (ngModelChange)="updateUIProperty('desiredResolution', $event)"
                  name="desiredResolution"
                  rows="3"
                  placeholder="Que souhaiteriez-vous que nous fassions pour résoudre ce problème ?"
                  class="form-textarea"
                ></textarea>
              </div>

              <div class="form-group">
                <label for="urgency">Niveau d'urgence</label>
                <div class="urgency-group">
                  <label class="urgency-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="low"
                      [ngModel]="reclamation.priority"
                      (ngModelChange)="onPriorityChange($event)"
                    >
                    <span class="urgency-label low">
                      <span class="urgency-icon">🟢</span>
                      Faible
                      <span class="urgency-description">Problème non urgent</span>
                    </span>
                  </label>
                  <label class="urgency-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="medium"
                      [ngModel]="reclamation.priority"
                      (ngModelChange)="onPriorityChange($event)"
                    >
                    <span class="urgency-label medium">
                      <span class="urgency-icon">🟡</span>
                      Moyen
                      <span class="urgency-description">À traiter sous 48h</span>
                    </span>
                  </label>
                  <label class="urgency-option">
                    <input
                      type="radio"
                      name="urgency"
                      value="high"
                      [ngModel]="reclamation.priority"
                      (ngModelChange)="onPriorityChange($event)"
                    >
                    <span class="urgency-label high">
                      <span class="urgency-icon">🔴</span>
                      Élevé
                      <span class="urgency-description">Urgent - Voyage en cours</span>
                    </span>
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label class="file-upload-label">
                  <input
                    type="file"
                    (change)="onFileSelected($event)"
                    multiple
                    accept="image/*,.pdf,.doc,.docx,.png,.jpg,.jpeg"
                    class="file-input"
                  >
                  <div class="file-upload-content">
                    <span class="file-icon">📎</span>
                    <div>
                      <div class="file-upload-title">Ajouter des pièces jointes</div>
                      <div class="file-upload-subtitle">Justificatifs, captures d'écran, factures, etc. (max 5Mo par fichier)</div>
                    </div>
                  </div>
                </label>
                <div *ngIf="selectedFiles.length > 0" class="file-list">
                  <div *ngFor="let file of selectedFiles; let i = index" class="file-item">
                    <div class="file-info">
                      <span class="file-icon-small">📄</span>
                      <span class="file-name">{{ file.name }}</span>
                      <span class="file-size">({{ getFileSize(file.size) }})</span>
                    </div>
                    <button type="button" (click)="removeFile(i)" class="remove-file">
                      ×
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bouton de soumission -->
            <div class="form-group full-width submit-group">
              <div class="privacy-notice">
                <div class="privacy-icon">🔒</div>
                <p>Vos informations sont traitées confidentiellement. En soumettant ce formulaire, vous acceptez nos <a href="#" class="privacy-link">conditions d'utilisation</a> et notre <a href="#" class="privacy-link">politique de confidentialité</a>.</p>
              </div>

              <button
                type="submit"
                [disabled]="!reclamationForm.valid || isSubmitting"
                class="submit-btn"
              >
                <span class="btn-content">
                  <span *ngIf="!isSubmitting" class="btn-icon">✈️</span>
                  <span *ngIf="!isSubmitting">Envoyer la réclamation</span>
                  <span *ngIf="isSubmitting">
                    <span class="loading-spinner"></span>
                    Envoi en cours...
                  </span>
                </span>
              </button>
              
              <div class="support-info">
                <div class="support-item">
                  <span class="support-icon">📞</span>
                  <div>
                    <strong>Support téléphonique</strong>
                    <p>01 23 45 67 89 (24h/24, 7j/7)</p>
                  </div>
                </div>
                <div class="support-item">
                  <span class="support-icon">📧</span>
                  <div>
                    <strong>Email</strong>
                    <p>support&#64;travelx.com</p>
                  </div>
                </div>
                <div class="support-item">
                  <span class="support-icon">⏰</span>
                  <div>
                    <strong>Temps de réponse</strong>
                    <p>24-48 heures maximum</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      <!-- Section FAQ -->
      <div class="faq-section">
        <div class="section-header">
          <span class="section-label">QUESTIONS FRÉQUENTES</span>
          <h2 class="section-title">
            Besoin d'aide <span class="title-popular">immédiate</span> ?
          </h2>
        </div>
        
        <div class="faq-grid">
          <div class="faq-item">
            <div class="faq-question">
              <span class="faq-icon">❓</span>
              Comment modifier ma réservation ?
            </div>
            <div class="faq-answer">
              Connectez-vous à votre compte ou utilisez le numéro de réservation pour modifier votre voyage.
            </div>
          </div>
          
          <div class="faq-item">
            <div class="faq-question">
              <span class="faq-icon">💰</span>
              Quand serai-je remboursé ?
            </div>
            <div class="faq-answer">
              Les remboursements sont traités sous 7-10 jours ouvrés après l'approbation.
            </div>
          </div>
          
          <div class="faq-item">
            <div class="faq-question">
              <span class="faq-icon">📋</span>
              Comment annuler mon voyage ?
            </div>
            <div class="faq-answer">
              Consultez les conditions d'annulation dans votre confirmation, puis contactez-nous.
            </div>
          </div>
          
          <div class="faq-item">
            <div class="faq-question">
              <span class="faq-icon">🆘</span>
              Voyage en cours, besoin d'aide urgente ?
            </div>
            <div class="faq-answer">
              Appelez notre assistance d'urgence au +33 1 23 45 67 89 disponible 24h/24.
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .reclamation-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: white;
    }

    /* Glass Header */
    .glass-header {
      position: relative;
      min-height: 70vh;
      overflow: hidden;
    }

    .header-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    }

    .background-image {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
      background-size: cover;
      background-position: center;
      filter: brightness(0.4) saturate(1.2);
    }

    .background-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        135deg,
        rgba(139, 92, 246, 0.1) 0%,
        rgba(59, 130, 246, 0.2) 50%,
        rgba(16, 185, 129, 0.1) 100%
      );
    }

    .header-content {
      position: relative;
      z-index: 2;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Glass Navigation */
    .glass-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30px 0;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .nav-brand:hover {
      transform: translateY(-2px);
    }

    .brand-logo {
      font-size: 28px;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));
    }

    .brand-text {
      font-size: 24px;
      font-weight: 700;
      background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .back-icon {
      font-size: 20px;
      color: #94a3b8;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #cbd5e1;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
      cursor: pointer;
    }

    .nav-link:hover {
      color: #60a5fa;
    }

    /* Hero Section */
    .hero-section {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(70vh - 120px);
      padding: 60px 0;
    }

    .hero-content {
      width: 100%;
      max-width: 800px;
      text-align: center;
    }

    .search-context {
      margin-bottom: 40px;
    }

    .tag-group {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .tag {
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .tag-primary {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.3), rgba(59, 130, 246, 0.3));
      border: 1px solid rgba(96, 165, 250, 0.4);
      color: #bfdbfe;
    }

    .tag-secondary {
      background: linear-gradient(135deg, rgba(167, 139, 250, 0.3), rgba(139, 92, 246, 0.3));
      border: 1px solid rgba(167, 139, 250, 0.4);
      color: #ddd6fe;
    }

    .tag-accent {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(217, 119, 6, 0.3));
      border: 1px solid rgba(245, 158, 11, 0.4);
      color: #fed7aa;
    }

    .context-label {
      font-size: 14px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: block;
      margin-bottom: 15px;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 800;
      line-height: 1;
      margin: 0 0 15px 0;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1, #94a3b8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .title-gradient {
      background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .title-accent {
      color: #60a5fa;
      -webkit-text-fill-color: #60a5fa;
    }

    .hero-subtitle {
      font-size: 1.2rem;
      color: #94a3b8;
      margin: 0;
    }

    .highlight {
      color: #60a5fa;
      font-weight: 600;
    }

    /* Formulaire Principal */
    .reclamation-form {
      max-width: 1200px;
      margin: -50px auto 0;
      padding: 0 20px;
      position: relative;
      z-index: 3;
    }

    .form-intro {
      text-align: center;
      margin-bottom: 40px;
      padding: 40px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
    }

    .intro-icon {
      font-size: 4rem;
      margin-bottom: 15px;
      display: inline-block;
    }

    .form-intro h2 {
      font-size: 2.5rem;
      margin: 0 0 10px 0;
      color: #f8fafc;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .form-intro p {
      color: #94a3b8;
      margin: 0;
      font-size: 1.1rem;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
    }

    .form-section {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 30px;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.3rem;
      color: #f8fafc;
      margin: 0 0 25px 0;
    }

    .section-icon {
      font-size: 1.8rem;
    }

    .form-group {
      margin-bottom: 25px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #cbd5e1;
      font-weight: 500;
      font-size: 14px;
    }

    .field-hint {
      display: block;
      margin-top: 5px;
      color: #94a3b8;
      font-size: 12px;
    }

    .form-input,
    .form-select,
    .form-textarea {
      width: 100%;
      padding: 14px 18px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      color: white;
      font-size: 16px;
      transition: all 0.3s;
      box-sizing: border-box;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: #64748b;
    }

    .form-input:focus,
    .form-select:focus,
    .form-textarea:focus {
      outline: none;
      border-color: #60a5fa;
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
    }

    .date-inputs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .form-textarea {
      resize: vertical;
      min-height: 120px;
    }

    .form-select option {
      background: #1e293b;
      color: white;
    }

    /* Préférences de contact */
    .contact-preference {
      display: flex;
      gap: 15px;
    }

    .preference-option {
      flex: 1;
      cursor: pointer;
    }

    .preference-option input {
      display: none;
    }

    .preference-label {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 15px;
      background: rgba(255, 255, 255, 0.05);
      border: 2px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      transition: all 0.3s;
    }

    .preference-option input:checked + .preference-label {
      background: rgba(96, 165, 250, 0.1);
      border-color: #60a5fa;
    }

    .preference-icon {
      font-size: 1.5rem;
    }

    /* Niveau d'urgence */
    .urgency-group {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
    }

    .urgency-option {
      cursor: pointer;
    }

    .urgency-option input {
      display: none;
    }

    .urgency-label {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 20px;
      background: rgba(255, 255, 255, 0.05);
      border: 2px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      transition: all 0.3s;
      text-align: center;
    }

    .urgency-option input:checked + .urgency-label.low {
      background: rgba(34, 197, 94, 0.1);
      border-color: #22c55e;
    }

    .urgency-option input:checked + .urgency-label.medium {
      background: rgba(245, 158, 11, 0.1);
      border-color: #f59e0b;
    }

    .urgency-option input:checked + .urgency-label.high {
      background: rgba(239, 68, 68, 0.1);
      border-color: #ef4444;
    }

    .urgency-icon {
      font-size: 1.8rem;
    }

    .urgency-description {
      font-size: 12px;
      color: #94a3b8;
      margin-top: 5px;
    }

    /* Upload de fichiers */
    .file-upload-label {
      border: 2px dashed rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      padding: 30px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s;
    }

    .file-upload-label:hover {
      border-color: #60a5fa;
      background: rgba(96, 165, 250, 0.05);
    }

    .file-input {
      display: none;
    }

    .file-upload-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
    }

    .file-icon {
      font-size: 2.5rem;
    }

    .file-upload-title {
      font-weight: 600;
      color: #f8fafc;
      margin-bottom: 5px;
    }

    .file-upload-subtitle {
      color: #94a3b8;
      font-size: 14px;
    }

    .file-list {
      margin-top: 15px;
    }

    .file-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      margin-bottom: 8px;
    }

    .file-info {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
    }

    .file-icon-small {
      font-size: 1.2rem;
    }

    .file-name {
      color: #f8fafc;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-size {
      color: #94a3b8;
      font-size: 12px;
      margin-left: auto;
    }

    .remove-file {
      background: rgba(239, 68, 68, 0.2);
      border: none;
      color: #fca5a5;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      margin-left: 10px;
    }

    /* Bouton de soumission */
    .submit-group {
      text-align: center;
      margin-top: 40px;
    }

    .privacy-notice {
      display: flex;
      align-items: flex-start;
      gap: 15px;
      background: rgba(96, 165, 250, 0.1);
      border: 1px solid rgba(96, 165, 250, 0.3);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 30px;
      text-align: left;
    }

    .privacy-icon {
      font-size: 1.5rem;
      color: #60a5fa;
    }

    .privacy-notice p {
      color: #cbd5e1;
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
    }

    .privacy-link {
      color: #60a5fa;
      text-decoration: none;
    }

    .privacy-link:hover {
      text-decoration: underline;
    }

    .submit-btn {
      padding: 18px 50px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      min-width: 250px;
      position: relative;
      overflow: hidden;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.3);
    }

    .submit-btn:disabled {
      background: #475569;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .btn-content {
      display: flex;
      align-items: center;
      gap: 10px;
      justify-content: center;
    }

    .btn-icon {
      font-size: 1.2rem;
    }

    .loading-spinner {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      border-top-color: white;
      animation: spin 1s ease-in-out infinite;
      margin-right: 8px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .support-info {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-top: 30px;
      padding: 30px;
      background: rgba(255, 255, 255, 0.03);
      border-radius: 16px;
    }

    .support-item {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .support-icon {
      font-size: 1.8rem;
      color: #60a5fa;
    }

    .support-item strong {
      display: block;
      color: #f8fafc;
      margin-bottom: 5px;
    }

    .support-item p {
      color: #94a3b8;
      margin: 0;
      font-size: 14px;
    }

    /* Section FAQ */
    .faq-section {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .section-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .section-label {
      font-size: 14px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: block;
      margin-bottom: 10px;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0 0 15px 0;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .title-popular {
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .faq-item {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 25px;
      transition: all 0.3s;
    }

    .faq-item:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-5px);
    }

    .faq-question {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 600;
      color: #f8fafc;
      margin-bottom: 15px;
      font-size: 1.1rem;
    }

    .faq-icon {
      font-size: 1.3rem;
    }

    .faq-answer {
      color: #94a3b8;
      line-height: 1.6;
      font-size: 14px;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .header-content {
        padding: 0 16px;
      }

      .glass-nav {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .form-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .date-inputs {
        grid-template-columns: 1fr;
      }

      .contact-preference {
        flex-direction: column;
      }

      .urgency-group {
        grid-template-columns: 1fr;
      }

      .support-info {
        grid-template-columns: 1fr;
      }

      .faq-grid {
        grid-template-columns: 1fr;
      }

      .form-section {
        padding: 20px;
      }

      .form-intro {
        padding: 30px 20px;
      }

      .form-intro h2 {
        font-size: 2rem;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
      }

      .submit-btn {
        width: 100%;
        min-width: auto;
      }

      .file-upload-content {
        flex-direction: column;
        text-align: center;
      }
    }
  `]
})
export class ReclamationFormComponent {
  // Objet conforme à l'interface ReclamationRequest
  reclamation: ReclamationRequest = {
    serviceType: '',           // OBLIGATOIRE
    fullName: '',              // OBLIGATOIRE
    email: '',                 // OBLIGATOIRE
    phone: '',                 // OBLIGATOIRE
    reservationNumber: '',     // OPTIONNEL
    hotelName: '',             // OPTIONNEL
    checkInDate: '',           // OPTIONNEL
    checkOutDate: '',          // OPTIONNEL
    subject: '',               // OBLIGATOIRE
    description: '',           // OBLIGATOIRE
    priority: 'MEDIUM'         // OBLIGATOIRE ("LOW", "MEDIUM", "HIGH")
  };

  // Propriétés additionnelles pour l'UI uniquement
  uiProperties = {
    contactPreference: 'email',
    desiredResolution: '',
    customerId: '',
    flightNumber: '',
    carRentalCompany: '',
    travelStartDate: '',
    travelEndDate: ''
  };

  selectedFiles: File[] = [];
  isSubmitting = false;
  
  // Flags pour afficher les champs spécifiques
  showHotelFields = false;
  showFlightFields = false;
  showCarFields = false;

  constructor(
    private router: Router,
    private reclamationService: ReclamationService
  ) {}

  onServiceTypeChange(value: string) {
    this.updateReclamation('serviceType', value);
    
    this.showHotelFields = value === 'hotel';
    this.showFlightFields = value === 'flight';
    this.showCarFields = value === 'car';
    
    // Mettre à jour les dates d'hôtel si nécessaire
    if (this.showHotelFields) {
      this.updateHotelDates();
    }
  }

  onTravelDateChange(type: 'start' | 'end', value: string) {
    if (type === 'start') {
      this.uiProperties.travelStartDate = value;
    } else {
      this.uiProperties.travelEndDate = value;
    }
    
    // Si c'est une réservation d'hôtel, mettre à jour checkIn/checkOut
    if (this.reclamation.serviceType === 'hotel') {
      this.updateHotelDates();
    }
  }

  updateHotelDates() {
    this.reclamation.checkInDate = this.uiProperties.travelStartDate;
    this.reclamation.checkOutDate = this.uiProperties.travelEndDate;
  }

  onPriorityChange(value: string) {
    // Convertir l'urgence UI en priorité API
    const priorityMap: { [key: string]: string } = {
      'low': 'LOW',
      'medium': 'MEDIUM',
      'high': 'HIGH'
    };
    
    const apiPriority = priorityMap[value] || 'MEDIUM';
    this.updateReclamation('priority', apiPriority);
  }

  submitReclamation() {
    if (this.isSubmitting) return;
    
    // Validation
    if (!this.isFormValid()) {
      alert('Veuillez remplir tous les champs obligatoires marqués d\'un *');
      return;
    }
    
    this.isSubmitting = true;
    
    // Préparer les données pour l'API
    const reclamationData: ReclamationRequest = {
      ...this.reclamation,
      // Assurer que les champs optionnels non définis sont undefined
      reservationNumber: this.reclamation.reservationNumber || undefined,
      hotelName: this.reclamation.hotelName || undefined,
      checkInDate: this.reclamation.checkInDate || undefined,
      checkOutDate: this.reclamation.checkOutDate || undefined
    };
    
    // Envoyer à l'API
    this.reclamationService.submitReclamation(reclamationData)
      .subscribe({
        next: (response: ReclamationResponse) => {
          this.isSubmitting = false;
          
          if (response.success) {
            // Stocker la référence pour une utilisation ultérieure
            const reference = response.referenceNumber || 'N/A';
            
            // Afficher un message de succès
            alert(`Réclamation envoyée avec succès !\nNuméro de référence: ${reference}\n${response.message}`);
            
            // Réinitialiser le formulaire
            this.resetForm();
            
            // Rediriger ou rester sur la page
            this.router.navigate(['/']);
          } else {
            alert(`Erreur: ${response.message}`);
          }
        },
        error: (error) => {
          this.isSubmitting = false;
          console.error('Erreur lors de l\'envoi:', error);
          
          // Message d'erreur convivial
          if (error.status === 0) {
            alert('Impossible de se connecter au serveur. Veuillez vérifier votre connexion internet.');
          } else if (error.status === 400) {
            alert('Données invalides. Veuillez vérifier les informations saisies.');
          } else if (error.status === 500) {
            alert('Erreur serveur. Veuillez réessayer plus tard.');
          } else {
            alert('Une erreur est survenue. Veuillez réessayer.');
          }
        }
      });
  }

  private isFormValid(): boolean {
    const requiredFields = [
      this.reclamation.serviceType,
      this.reclamation.fullName,
      this.reclamation.email,
      this.reclamation.phone,
      this.reclamation.subject,
      this.reclamation.description
    ];
    
    // Validation email basique
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.reclamation.email)) {
      alert('Veuillez entrer une adresse email valide');
      return false;
    }
    
    // Validation téléphone basique (au moins 10 chiffres)
    const phoneRegex = /[\d\s\-+()]{10,}/;
    if (!phoneRegex.test(this.reclamation.phone)) {
      alert('Veuillez entrer un numéro de téléphone valide');
      return false;
    }
    
    return requiredFields.every(field => field && field.trim().length > 0);
  }

  resetForm() {
    // Réinitialiser l'objet reclamation
    this.reclamation = {
      serviceType: '',
      fullName: '',
      email: '',
      phone: '',
      reservationNumber: '',
      hotelName: '',
      checkInDate: '',
      checkOutDate: '',
      subject: '',
      description: '',
      priority: 'MEDIUM'
    };
    
    // Réinitialiser les propriétés UI
    this.uiProperties = {
      contactPreference: 'email',
      desiredResolution: '',
      customerId: '',
      flightNumber: '',
      carRentalCompany: '',
      travelStartDate: '',
      travelEndDate: ''
    };
    
    // Réinitialiser les flags
    this.showHotelFields = false;
    this.showFlightFields = false;
    this.showCarFields = false;
    
    // Réinitialiser les fichiers
    this.selectedFiles = [];
  }

  // Méthodes utilitaires pour la mise à jour des données
  updateReclamation<K extends keyof ReclamationRequest>(key: K, value: ReclamationRequest[K]) {
    this.reclamation[key] = value;
  }

  updateUIProperty<K extends keyof typeof this.uiProperties>(key: K, value: any) {
    this.uiProperties[key] = value;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const files = Array.from(input.files);
      const validFiles = files.filter(file => file.size <= 5 * 1024 * 1024);
      
      if (validFiles.length !== files.length) {
        alert('Certains fichiers dépassent la taille maximale de 5MB et ont été ignorés.');
      }
      
      // Limiter à 5 fichiers maximum
      const remainingSlots = 5 - this.selectedFiles.length;
      const filesToAdd = validFiles.slice(0, remainingSlots);
      
      if (validFiles.length > remainingSlots) {
        alert(`Vous ne pouvez ajouter que ${remainingSlots} fichier(s) supplémentaires (maximum 5 fichiers).`);
      }
      
      this.selectedFiles = [...this.selectedFiles, ...filesToAdd];
      input.value = '';
    }
  }

  removeFile(index: number) {
    this.selectedFiles.splice(index, 1);
    this.selectedFiles = [...this.selectedFiles];
  }

  getFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
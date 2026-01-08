// reservation-hotel.component.ts - VERSION CORRIGÉE
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Traveler {
  lastName: string;
  firstName: string;
  idType: string;
  idNumber: string;
}

interface ReservationData {
  hotelId: number;
  hotelName: string;
  hotelPrice: number;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  rooms: number;
  travelers: Traveler[];
  pickupPoint: string;
  pickupZone: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  promoCode: string;
  totalPrice: number;
}

interface ReservationApiResponse {
  id: number;
  reservationNumber: string;
  [key: string]: any;
}

interface StripeApiResponse {
  success: boolean;
  sessionId: string;
  checkoutUrl: string;
  publicKey: string;
  message?: string;
  error?: string;
  [key: string]: any;
}

@Component({
  selector: 'app-reservation-hotel',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="reservation-container">
      <header class="reservation-header">
        <div class="container">
          <nav class="reservation-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">✈️</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-steps">
              <div class="step active">
                <div class="step-number">1</div>
                <span class="step-label">Informations</span>
              </div>
              <div class="step">
                <div class="step-number">2</div>
                <span class="step-label">Paiement</span>
              </div>
              <div class="step">
                <div class="step-number">3</div>
                <span class="step-label">Confirmation</span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main class="reservation-main">
        <div class="container">
          <div class="reservation-layout">
            <div class="reservation-form">
              <div class="form-section">
                <div class="section-header">
                  <h2>Informations de réservation</h2>
                  <span class="section-badge">Hôtel {{searchParams.hotelId}}</span>
                </div>

                <div class="booking-summary">
                  <h3>{{searchParams.hotelName}}</h3>
                  <div class="booking-details">
                    <div class="detail-item">
                      <span class="detail-label">Dates :</span>
                      <span>{{formatDate(searchParams.checkIn)}} - {{formatDate(searchParams.checkOut)}}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Voyageurs :</span>
                      <span>{{searchParams.guests}} personne(s)</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">Chambres :</span>
                      <span>{{searchParams.rooms}} chambre(s)</span>
                    </div>
                    <div class="detail-item price">
                      <span class="detail-label">Prix/nuit :</span>
                      <span class="price-value">{{searchParams.hotelPrice}} €</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <div class="section-header">
                  <h2>Informations voyageurs</h2>
                  <span class="section-info">Tous les champs sont obligatoires</span>
                </div>

                <div class="travelers-selector">
                  <div class="selector-header">
                    <h3>Sélectionnez tous les voyageurs</h3>
                    <button type="button" class="btn-add" (click)="addTraveler()">
                      <span>+</span> Ajouter un voyageur
                    </button>
                  </div>
                </div>

                <form [formGroup]="reservationForm" (ngSubmit)="onSubmit()">
                  <div formArrayName="travelers">
                    <div *ngFor="let traveler of travelers.controls; let i = index" [formGroupName]="i" class="traveler-form">
                      <div class="traveler-header">
                        <h4>Voyageur {{i + 1}}</h4>
                        <button *ngIf="i > 0" type="button" class="btn-remove" (click)="removeTraveler(i)">
                          ×
                        </button>
                      </div>

                      <div class="form-grid">
                        <div class="form-group">
                          <label for="lastName-{{i}}">Nom de famille</label>
                          <span class="form-hint">p. ex. DUPONT</span>
                          <input
                            type="text"
                            id="lastName-{{i}}"
                            formControlName="lastName"
                            placeholder="Entrez votre nom"
                            [class.error]="traveler.get('lastName')?.invalid && traveler.get('lastName')?.touched">
                          <div *ngIf="traveler.get('lastName')?.invalid && traveler.get('lastName')?.touched" class="error-message">
                            Le nom est requis
                          </div>
                        </div>

                        <div class="form-group">
                          <label for="firstName-{{i}}">Prénom(s)</label>
                          <span class="form-hint">MARIE ISABELLE</span>
                          <input
                            type="text"
                            id="firstName-{{i}}"
                            formControlName="firstName"
                            placeholder="Entrez votre prénom"
                            [class.error]="traveler.get('firstName')?.invalid && traveler.get('firstName')?.touched">
                          <div *ngIf="traveler.get('firstName')?.invalid && traveler.get('firstName')?.touched" class="error-message">
                            Le prénom est requis
                          </div>
                        </div>

                        <div class="form-group">
                          <label for="idType-{{i}}">Type de pièce d'identité</label>
                          <select
                            id="idType-{{i}}"
                            formControlName="idType"
                            [class.error]="traveler.get('idType')?.invalid && traveler.get('idType')?.touched">
                            <option value="">Sélectionnez</option>
                            <option value="passeport">Passeport</option>
                            <option value="carte_identite">Carte d'identité</option>
                            <option value="permis_conduire">Permis de conduire</option>
                          </select>
                          <div *ngIf="traveler.get('idType')?.invalid && traveler.get('idType')?.touched" class="error-message">
                            Le type de pièce est requis
                          </div>
                        </div>

                        <div class="form-group">
                          <label for="idNumber-{{i}}">Nº de pièce d'identité</label>
                          <span class="form-hint">Veuillez saisir Nº de pièce d'identité</span>
                          <input
                            type="text"
                            id="idNumber-{{i}}"
                            formControlName="idNumber"
                            placeholder="Numéro de la pièce"
                            [class.error]="traveler.get('idNumber')?.invalid && traveler.get('idNumber')?.touched">
                          <div *ngIf="traveler.get('idNumber')?.invalid && traveler.get('idNumber')?.touched" class="error-message">
                            Le numéro est requis
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="form-section">
                    <div class="section-header">
                      <h2>Informations supplémentaires</h2>
                    </div>

                    <div class="form-grid">
                      <div class="form-group">
                        <label for="pickupPoint">Point de prise en charge</label>
                        <span class="form-hint">Veuillez saisir point de prise en charge</span>
                        <input
                          type="text"
                          id="pickupPoint"
                          formControlName="pickupPoint"
                          placeholder="Adresse de prise en charge">
                      </div>

                      <div class="form-group">
                        <label for="pickupZone">Zone de prise en charge</label>
                        <input
                          type="text"
                          id="pickupZone"
                          formControlName="pickupZone"
                          placeholder="Zone/Quartier">
                      </div>
                    </div>
                  </div>

                  <div class="form-section">
                    <div class="section-header">
                      <h2>Informations de contact</h2>
                    </div>

                    <div class="form-grid">
                      <div class="form-group">
                        <label for="contactName">Nom de la personne de contact</label>
                        <span class="form-hint">Veuillez saisir nom de la personne de contact</span>
                        <input
                          type="text"
                          id="contactName"
                          formControlName="contactName"
                          placeholder="Nom complet"
                          [class.error]="reservationForm.get('contactName')?.invalid && reservationForm.get('contactName')?.touched">
                        <div *ngIf="reservationForm.get('contactName')?.invalid && reservationForm.get('contactName')?.touched" class="error-message">
                          Le nom de contact est requis
                        </div>
                      </div>

                      <div class="form-group">
                        <label for="contactPhone">Numéro de contact</label>
                        <div class="phone-input">
                          <div class="country-code">(+33)</div>
                          <input
                            type="tel"
                            id="contactPhone"
                            formControlName="contactPhone"
                            placeholder="Numéro de téléphone mobile"
                            [class.error]="reservationForm.get('contactPhone')?.invalid && reservationForm.get('contactPhone')?.touched">
                        </div>
                        <div *ngIf="reservationForm.get('contactPhone')?.invalid && reservationForm.get('contactPhone')?.touched" class="error-message">
                          Un numéro de téléphone valide est requis
                        </div>
                      </div>

                      <div class="form-group full-width">
                        <label for="contactEmail">Adresse e-mail</label>
                        <span class="form-hint">La confirmation sera envoyée à cette adresse</span>
                        <input
                          type="email"
                          id="contactEmail"
                          formControlName="contactEmail"
                          placeholder="Veuillez saisir adresse e-mail"
                          [class.error]="reservationForm.get('contactEmail')?.invalid && reservationForm.get('contactEmail')?.touched">
                        <div *ngIf="reservationForm.get('contactEmail')?.invalid && reservationForm.get('contactEmail')?.touched" class="error-message">
                          Une adresse email valide est requise
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="form-section">
                    <div class="section-header">
                      <h2>Promotions</h2>
                    </div>

                    <div class="form-group">
                      <label for="promoCode">Code promo</label>
                      <div class="promo-input">
                        <input
                          type="text"
                          id="promoCode"
                          formControlName="promoCode"
                          placeholder="Entrez votre code promo">
                        <button type="button" class="btn-apply" (click)="applyPromoCode()">Appliquer</button>
                      </div>
                    </div>
                  </div>

                  <div class="form-actions">
                    <button type="button" class="btn-back" (click)="goBack()">
                      ← Retour
                    </button>
                    <button type="submit" class="btn-pay" [disabled]="reservationForm.invalid || isSubmitting">
                      <span *ngIf="!isSubmitting">
                        <span class="pay-icon">💳</span>
                        Payer {{calculateTotal()}} €
                      </span>
                      <span *ngIf="isSubmitting">
                        <span class="loading-icon">⏳</span>
                        Traitement du paiement...
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div class="reservation-summary">
              <div class="summary-card">
                <div class="summary-header">
                  <h3>Récapitulatif du paiement</h3>
                </div>

                <div class="summary-content">
                  <div class="summary-item">
                    <span>Hôtel</span>
                    <span class="item-value">{{searchParams.hotelName}}</span>
                  </div>
                  <div class="summary-item">
                    <span>Dates</span>
                    <span class="item-value">{{formatDate(searchParams.checkIn)}} - {{formatDate(searchParams.checkOut)}}</span>
                  </div>
                  <div class="summary-item">
                    <span>Durée</span>
                    <span class="item-value">{{calculateNights()}} nuits</span>
                  </div>
                  <div class="summary-item">
                    <span>Voyageurs</span>
                    <span class="item-value">{{searchParams.guests}} personne(s)</span>
                  </div>
                  <div class="summary-item">
                    <span>Chambres</span>
                    <span class="item-value">{{searchParams.rooms}} chambre(s)</span>
                  </div>

                  <div class="summary-divider"></div>

                  <div class="summary-item">
                    <span>Prix par nuit</span>
                    <span class="item-value">{{searchParams.hotelPrice}} €</span>
                  </div>
                  <div class="summary-item">
                    <span>Total séjour</span>
                    <span class="item-value">{{calculateStayTotal()}} €</span>
                  </div>

                  <div *ngIf="discount > 0" class="summary-item discount">
                    <span>Réduction</span>
                    <span class="item-value">-{{discount}} €</span>
                  </div>

                  <div class="summary-divider"></div>

                  <div class="summary-item total">
                    <span>Total à payer</span>
                    <span class="item-value">{{calculateTotal()}} €</span>
                  </div>

                  <div class="payment-methods">
                    <div class="payment-method-title">
                      <span>Paiement sécurisé par :</span>
                    </div>
                    <div class="stripe-logo">
                      STRIPE
                    </div>
                    <div class="security-features">
                      <div class="security-feature">
                        <span class="feature-icon">✓</span>
                        <span>Cryptage SSL 256-bit</span>
                      </div>
                      <div class="security-feature">
                        <span class="feature-icon">✓</span>
                        <span>Certification PCI DSS</span>
                      </div>
                      <div class="security-feature">
                        <span class="feature-icon">✓</span>
                        <span>Aucun stockage bancaire</span>
                      </div>
                    </div>
                  </div>

                  <div class="summary-guarantee">
                    <div class="guarantee-icon">🛡️</div>
                    <div class="guarantee-text">
                      <strong>Garantie de sécurité Stripe</strong>
                      <span>Vos informations bancaires sont protégées</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: `
    .reservation-container {
      min-height: 100vh;
      background: #f8fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Header */
    .reservation-header {
      background: white;
      border-bottom: 1px solid #e2e8f0;
      padding: 20px 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }

    .reservation-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .nav-brand:hover {
      transform: scale(1.05);
    }

    .brand-logo {
      font-size: 28px;
    }

    .brand-text {
      font-size: 24px;
      font-weight: 800;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -0.5px;
    }

    .nav-steps {
      display: flex;
      gap: 40px;
    }

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      color: #94a3b8;
    }

    .step.active {
      color: #667eea;
    }

    .step-number {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      transition: all 0.3s ease;
    }

    .step.active .step-number {
      background: #667eea;
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    }

    .step-label {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* Main Layout */
    .reservation-main {
      padding: 40px 0 80px;
    }

    .reservation-layout {
      display: grid;
      grid-template-columns: 1fr 400px;
      gap: 40px;
    }

    /* Form Sections */
    .form-section {
      background: white;
      border-radius: 16px;
      padding: 30px;
      margin-bottom: 24px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.04);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .form-section:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(0,0,0,0.08);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid #f1f5f9;
    }

    .section-header h2 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0;
    }

    .section-badge {
      background: linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%);
      color: #4f46e5;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }

    .section-info {
      color: #64748b;
      font-size: 14px;
      font-weight: 500;
    }

    /* Booking Summary */
    .booking-summary {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #e2e8f0;
    }

    .booking-summary h3 {
      font-size: 1.25rem;
      color: #1e293b;
      margin: 0 0 20px 0;
      font-weight: 700;
    }

    .booking-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid #e2e8f0;
    }

    .detail-item:last-child {
      border-bottom: none;
    }

    .detail-label {
      color: #64748b;
      font-weight: 500;
    }

    .detail-item.price .price-value {
      font-size: 1.3rem;
      font-weight: 800;
      color: #10b981;
      background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* Travelers */
    .travelers-selector {
      margin-bottom: 24px;
    }

    .selector-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .selector-header h3 {
      font-size: 1.125rem;
      color: #1e293b;
      margin: 0;
      font-weight: 700;
    }

    .btn-add {
      background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 12px 20px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
    }

    .btn-add:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
    }

    /* Traveler Form */
    .traveler-form {
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 14px;
      padding: 24px;
      margin-bottom: 20px;
      border: 1px solid #e2e8f0;
    }

    .traveler-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .traveler-header h4 {
      font-size: 1.125rem;
      color: #1e293b;
      margin: 0;
      font-weight: 700;
    }

    .btn-remove {
      width: 32px;
      height: 32px;
      background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
      color: #dc2626;
      border: none;
      border-radius: 50%;
      font-size: 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .btn-remove:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.2);
    }

    /* Form Grid */
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .form-group.full-width {
      grid-column: 1 / -1;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-group label {
      font-size: 14px;
      font-weight: 700;
      color: #374151;
      letter-spacing: 0.3px;
    }

    .form-hint {
      font-size: 12px;
      color: #6b7280;
      font-weight: 500;
    }

    .form-group input,
    .form-group select {
      padding: 14px 16px;
      border: 2px solid #d1d5db;
      border-radius: 10px;
      font-size: 14px;
      transition: all 0.3s ease;
      background: white;
      font-weight: 500;
    }

    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
    }

    .form-group input.error,
    .form-group select.error {
      border-color: #ef4444;
      background: linear-gradient(135deg, #fef2f2 0%, #fff5f5 100%);
    }

    .error-message {
      color: #ef4444;
      font-size: 12px;
      font-weight: 600;
      margin-top: 6px;
    }

    /* Phone Input */
    .phone-input {
      display: flex;
      align-items: center;
    }

    .country-code {
      background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
      padding: 14px 16px;
      border: 2px solid #d1d5db;
      border-right: none;
      border-radius: 10px 0 0 10px;
      color: #6b7280;
      font-weight: 700;
    }

    .phone-input input {
      flex: 1;
      border-radius: 0 10px 10px 0;
    }

    /* Promo Input */
    .promo-input {
      display: flex;
      gap: 16px;
    }

    .promo-input input {
      flex: 1;
    }

    .btn-apply {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 14px 28px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    }

    .btn-apply:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
    }

    /* Bouton Payer */
    .btn-pay {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 14px;
      padding: 20px 48px;
      font-weight: 800;
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      transition: all 0.3s ease;
      width: 300px;
      box-shadow: 0 8px 30px rgba(102, 126, 234, 0.4);
      letter-spacing: 0.5px;
    }

    .btn-pay:hover:not(:disabled) {
      transform: translateY(-4px);
      box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);
    }

    .btn-pay:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .pay-icon {
      font-size: 24px;
    }

    .loading-icon {
      font-size: 24px;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Form Actions */
    .form-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 40px;
      border-top: 2px solid #f1f5f9;
      margin-top: 20px;
    }

    .btn-back {
      background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
      color: #374151;
      border: none;
      border-radius: 10px;
      padding: 16px 32px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      transition: all 0.3s ease;
    }

    .btn-back:hover {
      transform: translateX(-4px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    /* Summary Card */
    .summary-card {
      background: white;
      border-radius: 20px;
      border: 1px solid #e2e8f0;
      position: sticky;
      top: 100px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.08);
      overflow: hidden;
    }

    .summary-header {
      padding: 28px;
      border-bottom: 2px solid #f1f5f9;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .summary-header h3 {
      font-size: 1.5rem;
      color: white;
      margin: 0;
      font-weight: 800;
      letter-spacing: 0.5px;
    }

    .summary-content {
      padding: 28px;
    }

    .summary-item {
      display: flex;
      justify-content: space-between;
      padding: 16px 0;
      border-bottom: 1px solid #f1f5f9;
    }

    .summary-item:last-child {
      border-bottom: none;
    }

    .item-value {
      font-weight: 700;
      color: #1e293b;
    }

    .summary-item.discount .item-value {
      color: #10b981;
      font-weight: 800;
    }

    .summary-item.total {
      font-size: 1.4rem;
      font-weight: 900;
      color: #1e293b;
      margin-top: 10px;
      padding-top: 20px;
      border-top: 2px solid #e2e8f0;
    }

    .summary-divider {
      height: 2px;
      background: linear-gradient(90deg, #e2e8f0 0%, #667eea 50%, #e2e8f0 100%);
      margin: 24px 0;
      border-radius: 2px;
    }

    /* Payment Methods */
    .payment-methods {
      margin: 28px 0;
      padding: 24px;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 14px;
      border: 1px solid #e2e8f0;
    }

    .payment-method-title {
      font-size: 14px;
      color: #64748b;
      margin-bottom: 16px;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0.5px;
    }

    .stripe-logo {
      display: flex;
      justify-content: center;
      margin: 16px 0;
      padding: 12px 24px;
      background: linear-gradient(135deg, #635bff 0%, #8a3ffc 100%);
      color: white;
      border-radius: 10px;
      font-weight: 900;
      font-size: 18px;
      letter-spacing: 1px;
    }

    .security-features {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 20px;
    }

    .security-feature {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 13px;
      color: #64748b;
      font-weight: 600;
    }

    .feature-icon {
      width: 20px;
      height: 20px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      flex-shrink: 0;
      font-weight: 900;
    }

    .summary-guarantee {
      display: flex;
      gap: 16px;
      padding: 24px;
      background: linear-gradient(135deg, #f0f9ff 0%, #e6f7ff 100%);
      border-radius: 14px;
      margin-top: 24px;
      border: 1px solid #bae6fd;
    }

    .guarantee-icon {
      font-size: 28px;
      color: #3b82f6;
    }

    .guarantee-text {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .guarantee-text strong {
      color: #1e293b;
      font-size: 15px;
      font-weight: 800;
    }

    .guarantee-text span {
      color: #64748b;
      font-size: 13px;
      font-weight: 500;
    }

    /* Responsive */
    @media (max-width: 1200px) {
      .reservation-layout {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .summary-card {
        position: static;
        margin-top: 40px;
      }
    }

    @media (max-width: 768px) {
      .container {
        padding: 0 16px;
      }

      .reservation-nav {
        flex-direction: column;
        gap: 24px;
      }

      .nav-steps {
        gap: 20px;
      }

      .form-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .form-actions {
        flex-direction: column;
        gap: 20px;
        align-items: stretch;
      }

      .btn-back,
      .btn-pay {
        width: 100%;
        justify-content: center;
      }

      .booking-details {
        grid-template-columns: 1fr;
      }

      .btn-pay {
        padding: 18px 32px;
        font-size: 16px;
      }
    }

    @media (max-width: 480px) {
      .form-section {
        padding: 20px;
      }

      .section-header {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
      }

      .selector-header {
        flex-direction: column;
        gap: 16px;
        align-items: flex-start;
      }

      .btn-add {
        width: 100%;
        justify-content: center;
      }

      .promo-input {
        flex-direction: column;
      }

      .promo-input input {
        width: 100%;
      }

      .btn-apply {
        width: 100%;
      }
    }
  `
})
export class ReservationHotelComponent implements OnInit {
  reservationForm: FormGroup;
  searchParams: any = {};
  discount = 0;
  isSubmitting = false;

  private stripePublicKey = 'pk_test_51SmMAz0iutaGg3Pkuk1BwbmRL1OvLiE6jeRTu4jkavItwm8zLXiUOpjfXrNRQn5jOYnCXKBaLcmtMgbE0VSOqKqN00CR7dK1lt';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {
    this.reservationForm = this.fb.group({
      travelers: this.fb.array([this.createTravelerFormGroup()]),
      pickupPoint: [''],
      pickupZone: [''],
      contactName: ['', Validators.required],
      contactPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      contactEmail: ['', [Validators.required, Validators.email]],
      promoCode: ['']
    });
  }

  async ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;
      this.initializeTravelers();
    });
  }

  get travelers() {
    return this.reservationForm.get('travelers') as FormArray;
  }

  createTravelerFormGroup(): FormGroup {
    return this.fb.group({
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      idType: ['', Validators.required],
      idNumber: ['', Validators.required]
    });
  }

  initializeTravelers() {
    const guests = parseInt(this.searchParams.guests) || 1;
    const currentTravelers = this.travelers.length;

    if (guests > currentTravelers) {
      for (let i = currentTravelers; i < guests; i++) {
        this.travelers.push(this.createTravelerFormGroup());
      }
    } else if (guests < currentTravelers) {
      for (let i = currentTravelers - 1; i >= guests; i--) {
        this.travelers.removeAt(i);
      }
    }
  }

  addTraveler() {
    this.travelers.push(this.createTravelerFormGroup());
  }

  removeTraveler(index: number) {
    this.travelers.removeAt(index);
  }

  calculateNights(): number {
    const checkIn = new Date(this.searchParams.checkIn);
    const checkOut = new Date(this.searchParams.checkOut);
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  }

  calculateStayTotal(): number {
    const nights = this.calculateNights();
    const price = parseFloat(this.searchParams.hotelPrice) || 0;
    const rooms = parseInt(this.searchParams.rooms) || 1;
    return nights * price * rooms;
  }

  calculateTotal(): number {
    const stayTotal = this.calculateStayTotal();
    return stayTotal - this.discount;
  }

  applyPromoCode() {
    const promoCode = this.reservationForm.get('promoCode')?.value;
    if (promoCode === 'TRAVEL20') {
      this.discount = this.calculateStayTotal() * 0.2;
    } else if (promoCode === 'WELCOME10') {
      this.discount = this.calculateStayTotal() * 0.1;
    } else {
      this.discount = 0;
      if (promoCode) {
        alert('Code promo invalide');
      }
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  private storeReservationDataLocally(reservationData: any, reservationResponse: any): void {
    try {
      const reservationDataToStore = {
        reservationId: reservationResponse.id,
        reservationNumber: reservationResponse.reservationNumber || `RES-${Date.now()}`,
        hotelName: reservationData.hotelName || this.searchParams.hotelName,
        checkIn: reservationData.checkInDate || this.searchParams.checkIn,
        checkOut: reservationData.checkOutDate || this.searchParams.checkOut,
        totalPrice: reservationData.totalPrice || this.calculateTotal(),
        contactEmail: reservationData.contactEmail,
        contactName: reservationData.contactName,
        contactPhone: reservationData.contactPhone,
        guests: reservationData.guests || this.searchParams.guests,
        rooms: reservationData.rooms || this.searchParams.rooms
      };

      localStorage.setItem('reservation_data', JSON.stringify(reservationDataToStore));
      console.log('📦 Données stockées localement');

    } catch (error) {
      console.error('❌ Erreur stockage local:', error);
    }
  }

  async onSubmit() {
    if (this.reservationForm.invalid) {
      this.reservationForm.markAllAsTouched();
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    this.isSubmitting = true;

    try {
      console.log('🏨 Début de la réservation...');

      // 1. Préparer les données
      const reservationData: ReservationData = {
        hotelId: parseInt(this.searchParams.hotelId),
        hotelName: this.searchParams.hotelName,
        hotelPrice: parseFloat(this.searchParams.hotelPrice),
        checkInDate: this.searchParams.checkIn,
        checkOutDate: this.searchParams.checkOut,
        guests: parseInt(this.searchParams.guests),
        rooms: parseInt(this.searchParams.rooms),
        travelers: this.travelers.value,
        pickupPoint: this.reservationForm.value.pickupPoint,
        pickupZone: this.reservationForm.value.pickupZone,
        contactName: this.reservationForm.value.contactName,
        contactPhone: this.reservationForm.value.contactPhone,
        contactEmail: this.reservationForm.value.contactEmail,
        promoCode: this.reservationForm.value.promoCode,
        totalPrice: this.calculateTotal()
      };

      console.log('📋 Données réservation:', reservationData);

      // 2. Créer la réservation
      let reservationResponse: ReservationApiResponse;

      try {
        const response = await this.http.post<ReservationApiResponse>(
          'http://localhost:8081/api/reservations',
          reservationData
        ).toPromise();

        if (response) {
          reservationResponse = response;
          console.log('✅ Réservation créée:', reservationResponse);
        } else {
          reservationResponse = {
            id: Date.now(),
            reservationNumber: 'TEST-' + Date.now()
          };
        }
      } catch (reservationError) {
        console.warn('⚠️ Réservation échouée, mode test');
        reservationResponse = {
          id: Date.now(),
          reservationNumber: 'TEST-' + Date.now()
        };
      }

      // 3. Stocker localement
      this.storeReservationDataLocally(reservationData, reservationResponse);

      // 4. Créer session Stripe
      console.log('💰 Création session Stripe...');

      const stripePayload = {
        reservationId: reservationResponse.id,
        amount: Math.round(this.calculateTotal() * 100),
        currency: 'eur',
        customerEmail: reservationData.contactEmail,
        successUrl: `${window.location.origin}/reservation/confirmation?success=true&reservationId=${reservationResponse.id}`,
        cancelUrl: `${window.location.origin}/reservation/hotel`
      };

      console.log('🎯 Payload Stripe:', stripePayload);

      const stripeResponse = await this.http.post<StripeApiResponse>(
        'http://localhost:8081/api/stripe/create-checkout',
        stripePayload
      ).toPromise();

      if (!stripeResponse || !stripeResponse.success) {
        throw new Error(stripeResponse?.error || 'Erreur création session Stripe');
      }

      console.log('✅ Session Stripe créée:', stripeResponse.sessionId);
      console.log('🔗 URL Checkout:', stripeResponse.checkoutUrl);

      // 5. Redirection vers Stripe
      if (stripeResponse.checkoutUrl) {
        // 🔥 CORRECTION : Utiliser les bonnes clés localStorage
        localStorage.setItem('stripe_session_id', stripeResponse.sessionId);
        localStorage.setItem('reservation_id', reservationResponse.id.toString());
        localStorage.setItem('customer_email', reservationData.contactEmail);

        console.log('💾 Données stockées:', {
          sessionId: stripeResponse.sessionId,
          reservationId: reservationResponse.id,
          email: reservationData.contactEmail
        });

        // 🔥 REDIRECTION DIRECTE
        window.location.href = stripeResponse.checkoutUrl;
      } else {
        throw new Error('URL de checkout non disponible');
      }

    } catch (error: any) {
      this.isSubmitting = false;
      console.error('💥 ERREUR:', error);

      let errorMessage = 'Erreur lors de la réservation. Veuillez réessayer.';

      if (error.status === 409) {
        errorMessage = 'Aucune chambre disponible pour ces dates.';
      } else if (error.status === 400) {
        errorMessage = 'Données invalides. Vérifiez vos informations.';
      } else if (error.status === 0) {
        errorMessage = 'Serveur non disponible. Vérifiez que Spring Boot est démarré.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      alert(`❌ ${errorMessage}`);
    }
  }

  goBack() {
    this.router.navigate(['/hotel-list'], {
      queryParams: this.searchParams
    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
}

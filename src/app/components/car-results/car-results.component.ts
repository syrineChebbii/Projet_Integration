import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-results',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  template: `
    <div class="car-results-container">
      <!-- Header -->
      <header class="results-header">
        <div class="header-background"></div>
        <div class="header-content">
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">🚗</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-actions">
              <button class="glass-btn secondary" (click)="goBackToSearch()">
                <span class="btn-icon">🔙</span>
                Nouvelle recherche
              </button>
              <a routerLink="/" class="nav-link">
                <span class="nav-icon">🏠</span>
                Accueil
              </a>
            </div>
          </nav>

          <div class="search-summary">
            <h1>Résultats de recherche</h1>
            <div class="search-details">
              <div class="detail-item">
                <span class="detail-label">📍 Prise en charge:</span>
                <span class="detail-value">{{ searchParams.pickupCity }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">🎯 Restitution:</span>
                <span class="detail-value">{{ searchParams.dropoffCity }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">📅 Période:</span>
                <span class="detail-value">{{ formatDate(searchParams.pickupDate) }} → {{ formatDate(searchParams.dropoffDate) }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">🚗 Voitures:</span>
                <span class="detail-value">{{ searchParams.carsNeeded || 1 }}</span>
              </div>
              <div class="detail-item" *ngIf="searchParams.passengers">
                <span class="detail-label">👥 Passagers:</span>
                <span class="detail-value">{{ searchParams.passengers }}</span>
              </div>
              <div class="detail-item" *ngIf="searchParams.carType">
                <span class="detail-label">🚙 Type:</span>
                <span class="detail-value">{{ searchParams.carType }}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Filtres et tri -->
      <div class="filters-section" *ngIf="cars.length > 0">
        <div class="filters-container">
          <div class="filter-group">
            <label class="filter-label">Trier par:</label>
            <select class="filter-select" [(ngModel)]="sortBy" (change)="applyFilters()">
              <option value="price_asc">Prix (Croissant)</option>
              <option value="price_desc">Prix (Décroissant)</option>
              <option value="year_desc">Année (Récent)</option>
              <option value="capacity_desc">Capacité (Max)</option>
              <option value="name_asc">Marque (A-Z)</option>
            </select>
          </div>

          <div class="filter-group">
            <label class="filter-label">Type de véhicule:</label>
            <select class="filter-select" [(ngModel)]="selectedType" (change)="applyFilters()">
              <option value="">Tous les types</option>
              <option value="Compact">Compact</option>
              <option value="Berline">Berline</option>
              <option value="SUV">SUV</option>
              <option value="Luxe">Luxe</option>
            </select>
          </div>

          <div class="filter-group">
            <label class="filter-label">Carburant:</label>
            <select class="filter-select" [(ngModel)]="selectedFuel" (change)="applyFilters()">
              <option value="">Tous</option>
              <option value="Essence">Essence</option>
              <option value="Diesel">Diesel</option>
              <option value="Électrique">Électrique</option>
              <option value="Hybride">Hybride</option>
            </select>
          </div>

          <div class="filter-group">
            <label class="filter-label">Transmission:</label>
            <select class="filter-select" [(ngModel)]="selectedTransmission" (change)="applyFilters()">
              <option value="">Toutes</option>
              <option value="Manuel">Manuel</option>
              <option value="Automatique">Automatique</option>
            </select>
          </div>
        </div>

        <div class="results-info">
          <span class="results-count">{{ filteredCars.length }} voiture(s) trouvée(s)</span>
          <button class="clear-filters" (click)="clearFilters()" *ngIf="hasActiveFilters()">
            ❌ Effacer les filtres
          </button>
        </div>
      </div>

      <!-- Résultats -->
      <div class="results-section">
        <div *ngIf="loading" class="loading-section">
          <div class="loading-spinner"></div>
          <p>Recherche des voitures disponibles...</p>
        </div>

        <div *ngIf="!loading && errorMessage" class="error-section">
          <div class="error-icon">⚠️</div>
          <h3>Erreur de recherche</h3>
          <p>{{ errorMessage }}</p>
          <button class="cta-button" (click)="goBackToSearch()">
            Retour à la recherche
          </button>
        </div>

        <div *ngIf="!loading && !errorMessage && filteredCars.length === 0 && cars.length === 0" class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>Aucune recherche effectuée</h3>
          <p>Veuillez effectuer une recherche pour voir les résultats.</p>
          <button class="cta-button" (click)="goBackToSearch()">
            Effectuer une recherche
          </button>
        </div>

        <div *ngIf="!loading && !errorMessage && filteredCars.length === 0 && cars.length > 0" class="no-results">
          <div class="no-results-icon">🚗</div>
          <h3>Aucune voiture trouvée</h3>
          <p>Aucun véhicule ne correspond à vos critères de recherche avec les filtres actuels.</p>
          <button class="cta-button" (click)="clearFilters()">
            Effacer les filtres
          </button>
        </div>

        <div class="cars-results-grid" *ngIf="!loading && !errorMessage && filteredCars.length > 0">
          <div *ngFor="let car of filteredCars" class="car-result-card">
            <div class="car-image-section">
              <img [src]="car.imageUrl" [alt]="car.brand + ' ' + car.model" 
                   (error)="handleImageError($event)" class="car-image">
              <div class="car-badge" [class]="getCarTypeClass(car.type)">{{ car.type }}</div>
              <div class="car-availability" [class.low]="car.availableCars < 3" [class.very-low]="car.availableCars === 0">
                <span *ngIf="car.availableCars > 0">{{ car.availableCars }} disponible(s)</span>
                <span *ngIf="car.availableCars === 0">Indisponible</span>
              </div>
            </div>

            <div class="car-details">
              <div class="car-header">
                <div class="car-title">
                  <h3>{{ car.brand }} {{ car.model }}</h3>
                  <div class="car-year">{{ car.yearModel }}</div>
                </div>
                <div class="car-rating">
                  <span class="rating-stars">⭐️⭐️⭐️⭐️⭐️</span>
                  <span class="rating-text">4.8/5</span>
                </div>
              </div>

              <p class="car-description">{{ car.description }}</p>

              <div class="car-specs">
                <div class="spec-group">
                  <div class="spec-item">
                    <span class="spec-icon">👤</span>
                    <span class="spec-label">{{ car.passengerCapacity }} passagers</span>
                  </div>
                  <div class="spec-item">
                    <span class="spec-icon">🧳</span>
                    <span class="spec-label">{{ car.baggageCapacity }} bagages</span>
                  </div>
                </div>
                <div class="spec-group">
                  <div class="spec-item">
                    <span class="spec-icon">⛽</span>
                    <span class="spec-label">{{ car.fuelType }}</span>
                  </div>
                  <div class="spec-item">
                    <span class="spec-icon">⚙️</span>
                    <span class="spec-label">{{ car.transmission }}</span>
                  </div>
                </div>
              </div>

              <div class="car-features">
                <span *ngIf="car.airConditioning" class="feature-tag">🌀 Climatisation</span>
                <span *ngIf="car.unlimitedMileage" class="feature-tag">∞ Kilométrage illimité</span>
                <span class="feature-tag">🛡️ Assurance incluse</span>
              </div>

              <div class="car-location">
                <div class="location-item">
                  <span class="location-icon">📍</span>
                  <span class="location-text">Prise en charge: {{ car.pickupCity }}</span>
                </div>
                <div class="location-item">
                  <span class="location-icon">🎯</span>
                  <span class="location-text">Restitution: {{ car.dropoffCity }}</span>
                </div>
              </div>
            </div>

            <div class="car-pricing">
              <div class="price-section">
                <div class="price-main">{{ car.price | currency:'EUR' }}</div>
                <div class="price-period">par jour</div>
                <div class="price-total">
                  Total estimé: <strong>{{ calculateTotal(car.price) | currency:'EUR' }}</strong>
                </div>
                <div class="price-details">
                  pour {{ calculateRentalDays() }} jour(s)
                </div>
              </div>

              <div class="action-buttons">
                <button class="book-btn primary" 
                        (click)="bookCar(car)"
                        [disabled]="car.availableCars === 0">
                  <span class="btn-icon">🚗</span>
                  {{ car.availableCars === 0 ? 'Indisponible' : 'Réserver maintenant' }}
                </button>

                <button class="book-btn secondary" (click)="viewCarDetails(car)">
                  <span class="btn-icon">ℹ️</span>
                  Voir détails
                </button>

                <div class="quick-info">
                  <div class="info-item" *ngIf="car.availableCars > 0 && car.availableCars < 3">
                    <span class="info-icon">⚠️</span>
                    <span class="info-text">Plus que {{ car.availableCars }} disponible(s)</span>
                  </div>
                  <div class="info-item">
                    <span class="info-icon">✅</span>
                    <span class="info-text">Annulation gratuite</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section informations -->
      <div class="info-section" *ngIf="filteredCars.length > 0">
        <div class="section-header">
          <h2>Pourquoi choisir TravelX ?</h2>
          <p>Nous nous engageons à vous offrir la meilleure expérience de location</p>
        </div>
        <div class="info-cards">
          <div class="info-card">
            <div class="info-icon">🛡️</div>
            <h4>Assurance incluse</h4>
            <p>Toutes nos locations incluent une assurance responsabilité civile et protection du véhicule pour votre tranquillité d'esprit</p>
          </div>
          <div class="info-card">
            <div class="info-icon">🔄</div>
            <h4>Annulation gratuite</h4>
            <p>Annulez sans frais jusqu'à 24h avant le début de votre location. Flexibilité totale</p>
          </div>
          <div class="info-card">
            <div class="info-icon">📞</div>
            <h4>Support 24h/24</h4>
            <p>Notre équipe est disponible à tout moment pour vous assister pendant votre location</p>
          </div>
          <div class="info-card">
            <div class="info-icon">🔧</div>
            <h4>Véhicules vérifiés</h4>
            <p>Tous nos véhicules sont inspectés et entretenus régulièrement pour votre sécurité</p>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="results-footer">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="brand-logo">🚗</div>
            <span class="brand-text">TravelX</span>
          </div>
          <div class="footer-links">
            <a href="#" class="footer-link">À propos</a>
            <a href="#" class="footer-link">Contact</a>
            <a href="#" class="footer-link">Conditions</a>
            <a href="#" class="footer-link">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .car-results-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: white;
    }

    .results-header {
      position: relative;
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(167, 139, 250, 0.1));
      padding-bottom: 40px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .header-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200');
      background-size: cover;
      background-position: center;
      opacity: 0.05;
    }

    .header-content {
      position: relative;
      z-index: 2;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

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

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .glass-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      color: white;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s ease;
      text-decoration: none;
      border: none;
      font-family: inherit;
    }

    .glass-btn.secondary {
      background: rgba(255, 255, 255, 0.05);
    }

    .glass-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #cbd5e1;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s ease;
    }

    .nav-link:hover {
      color: #60a5fa;
    }

    .search-summary {
      text-align: center;
      padding: 40px 0 20px;
    }

    .search-summary h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 30px;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .search-details {
      display: flex;
      justify-content: center;
      gap: 40px;
      flex-wrap: wrap;
      max-width: 800px;
      margin: 0 auto;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 15px 20px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .detail-label {
      font-size: 12px;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }

    .detail-value {
      font-weight: 700;
      color: #f8fafc;
      font-size: 14px;
    }

    .filters-section {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px 20px;
    }

    .filters-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 20px;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .filter-label {
      font-size: 14px;
      font-weight: 600;
      color: #e2e8f0;
    }

    .filter-select {
      padding: 12px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      color: white;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .filter-select:focus {
      outline: none;
      border-color: #60a5fa;
      box-shadow: 0 0 0 2px rgba(96, 165, 250, 0.2);
    }

    .filter-select option {
      background: #1e293b;
      color: white;
    }

    .results-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .results-count {
      font-weight: 600;
      color: #f8fafc;
      font-size: 16px;
    }

    .clear-filters {
      background: rgba(239, 68, 68, 0.2);
      border: 1px solid rgba(239, 68, 68, 0.4);
      color: #fca5a5;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
      border: none;
      font-family: inherit;
    }

    .clear-filters:hover {
      background: rgba(239, 68, 68, 0.3);
      transform: translateY(-1px);
    }

    .results-section {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      min-height: 400px;
    }

    .loading-section, .error-section, .no-results {
      text-align: center;
      padding: 80px 20px;
    }

    .loading-spinner {
      width: 60px;
      height: 60px;
      border: 4px solid rgba(255, 255, 255, 0.1);
      border-top: 4px solid #60a5fa;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 30px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .error-icon, .no-results-icon {
      font-size: 4rem;
      margin-bottom: 20px;
      opacity: 0.7;
    }

    .error-section h3, .no-results h3 {
      font-size: 1.5rem;
      margin-bottom: 15px;
      color: #f8fafc;
    }

    .error-section p, .no-results p {
      color: #94a3b8;
      margin-bottom: 30px;
      font-size: 16px;
      max-width: 500px;
      margin-left: auto;
      margin-right: auto;
      line-height: 1.6;
    }

    .cta-button {
      padding: 15px 30px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
      font-family: inherit;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }

    .cars-results-grid {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .car-result-card {
      display: grid;
      grid-template-columns: 300px 1fr 280px;
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      overflow: hidden;
      transition: all 0.3s ease;
      position: relative;
    }

    .car-result-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      border-color: rgba(96, 165, 250, 0.4);
    }

    .car-image-section {
      position: relative;
      overflow: hidden;
      background: #1e293b;
    }

    .car-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .car-result-card:hover .car-image {
      transform: scale(1.05);
    }

    .car-badge {
      position: absolute;
      top: 15px;
      left: 15px;
      padding: 8px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      z-index: 2;
    }

    .badge-compact {
      background: linear-gradient(135deg, rgba(34, 197, 94, 0.3), rgba(21, 128, 61, 0.3));
      border: 1px solid rgba(34, 197, 94, 0.4);
      color: #86efac;
    }

    .badge-berline {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(37, 99, 235, 0.3));
      border: 1px solid rgba(59, 130, 246, 0.4);
      color: #93c5fd;
    }

    .badge-suv {
      background: linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(147, 51, 234, 0.3));
      border: 1px solid rgba(168, 85, 247, 0.4);
      color: #d8b4fe;
    }

    .badge-luxe {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(217, 119, 6, 0.3));
      border: 1px solid rgba(245, 158, 11, 0.4);
      color: #fed7aa;
    }

    .car-availability {
      position: absolute;
      bottom: 15px;
      left: 15px;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      background: rgba(34, 197, 94, 0.2);
      border: 1px solid rgba(34, 197, 94, 0.4);
      color: #86efac;
      z-index: 2;
    }

    .car-availability.low {
      background: rgba(245, 158, 11, 0.2);
      border: 1px solid rgba(245, 158, 11, 0.4);
      color: #fed7aa;
    }

    .car-availability.very-low {
      background: rgba(239, 68, 68, 0.2);
      border: 1px solid rgba(239, 68, 68, 0.4);
      color: #fca5a5;
    }

    .car-details {
      padding: 25px;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .car-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 15px;
    }

    .car-title {
      flex: 1;
    }

    .car-header h3 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0 0 5px 0;
    }

    .car-year {
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 10px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      color: #cbd5e1;
      display: inline-block;
    }

    .car-rating {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }

    .rating-stars {
      font-size: 14px;
    }

    .rating-text {
      font-size: 12px;
      color: #94a3b8;
    }

    .car-description {
      color: #94a3b8;
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }

    .car-specs {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .spec-group {
      display: flex;
      gap: 25px;
    }

    .spec-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #cbd5e1;
    }

    .spec-icon {
      font-size: 16px;
      opacity: 0.8;
    }

    .car-features {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .feature-tag {
      background: rgba(255, 255, 255, 0.1);
      padding: 6px 10px;
      border-radius: 8px;
      font-size: 12px;
      color: #94a3b8;
      font-weight: 500;
    }

    .car-location {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 15px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .location-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #cbd5e1;
    }

    .location-icon {
      font-size: 14px;
    }

    .car-pricing {
      padding: 25px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.05);
      border-left: 1px solid rgba(255, 255, 255, 0.1);
    }

    .price-section {
      text-align: center;
      margin-bottom: 20px;
    }

    .price-main {
      font-size: 2.2rem;
      font-weight: 700;
      color: #60a5fa;
      line-height: 1;
      margin-bottom: 5px;
    }

    .price-period {
      color: #94a3b8;
      font-size: 14px;
      margin-bottom: 10px;
    }

    .price-total {
      font-size: 14px;
      color: #cbd5e1;
      margin-bottom: 5px;
    }

    .price-details {
      font-size: 12px;
      color: #94a3b8;
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .book-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 14px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
      width: 100%;
      font-family: inherit;
    }

    .book-btn.primary {
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      color: white;
    }

    .book-btn.primary:disabled {
      background: #475569;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .book-btn.primary:not(:disabled):hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(96, 165, 250, 0.4);
    }

    .book-btn.secondary {
      background: rgba(255, 255, 255, 0.1);
      color: #cbd5e1;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .book-btn.secondary:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
    }

    .quick-info {
      margin-top: 15px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: #94a3b8;
    }

    .info-section {
      max-width: 1200px;
      margin: 80px auto 40px;
      padding: 0 20px;
    }

    .section-header {
      text-align: center;
      margin-bottom: 50px;
    }

    .section-header h2 {
      font-size: 2.2rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 15px;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .section-header p {
      color: #94a3b8;
      font-size: 1.1rem;
      max-width: 600px;
      margin: 0 auto;
    }

    .info-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 25px;
    }

    .info-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 30px;
      text-align: center;
      transition: all 0.3s ease;
    }

    .info-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(96, 165, 250, 0.3);
    }

    .info-icon {
      font-size: 2.5rem;
      margin-bottom: 20px;
      display: inline-block;
    }

    .info-card h4 {
      font-size: 1.2rem;
      font-weight: 600;
      color: #f8fafc;
      margin: 0 0 15px 0;
    }

    .info-card p {
      color: #94a3b8;
      margin: 0;
      line-height: 1.5;
      font-size: 14px;
    }

    .results-footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 40px 20px;
      margin-top: 60px;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .footer-links {
      display: flex;
      gap: 25px;
    }

    .footer-link {
      color: #94a3b8;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.3s ease;
    }

    .footer-link:hover {
      color: #60a5fa;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .car-result-card {
        grid-template-columns: 250px 1fr 250px;
      }
    }

    @media (max-width: 868px) {
      .car-result-card {
        grid-template-columns: 1fr;
        grid-template-rows: auto auto auto;
      }

      .car-image-section {
        height: 250px;
      }

      .car-pricing {
        border-left: none;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }

      .spec-group {
        flex-direction: column;
        gap: 10px;
      }
    }

    @media (max-width: 768px) {
      .glass-nav {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .search-details {
        gap: 15px;
      }

      .detail-item {
        padding: 12px 15px;
      }

      .filters-container {
        grid-template-columns: 1fr;
      }

      .car-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .car-rating {
        align-items: flex-start;
        margin-top: 10px;
      }

      .footer-content {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .footer-links {
        flex-wrap: wrap;
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .search-summary h1 {
        font-size: 2rem;
      }

      .search-details {
        flex-direction: column;
        align-items: center;
      }

      .detail-item {
        width: 200px;
      }

      .car-details {
        padding: 20px;
      }

      .car-pricing {
        padding: 20px;
      }

      .info-cards {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CarResultsComponent implements OnInit {
  cars: any[] = [];
  filteredCars: any[] = [];
  loading = false;
  errorMessage = '';
  searchParams: any = {};

  // Filtres
  sortBy = 'price_asc';
  selectedType = '';
  selectedFuel = '';
  selectedTransmission = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private carService: CarService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = { ...params };
      console.log('Params reçus:', this.searchParams);
      
      if (params['pickupCity'] && params['dropoffCity']) {
        this.searchCars();
      }
    });
  }

  searchCars() {
    this.loading = true;
    this.errorMessage = '';
    
    const searchRequest = {
      pickupCity: this.searchParams.pickupCity,
      dropoffCity: this.searchParams.dropoffCity,
      pickupDate: this.searchParams.pickupDate,
      dropoffDate: this.searchParams.dropoffDate,
      carsNeeded: parseInt(this.searchParams.carsNeeded) || 1,
      passengers: this.searchParams.passengers ? parseInt(this.searchParams.passengers) : null,
      carType: this.searchParams.carType || ''
    };

    console.log('Recherche voitures:', searchRequest);

    this.carService.searchCars(searchRequest).subscribe({
      next: (cars) => {
        this.cars = cars;
        this.filteredCars = [...cars];
        this.applyFilters();
        this.loading = false;
        console.log('Voitures trouvées:', cars.length);
      },
      error: (error) => {
        console.error('Erreur lors de la recherche:', error);
        this.errorMessage = 'Une erreur est survenue lors de la recherche. Veuillez réessayer.';
        this.loading = false;
      }
    });
  }

  applyFilters() {
    // Appliquer les filtres
    this.filteredCars = this.cars.filter(car => {
      const typeMatch = !this.selectedType || car.type === this.selectedType;
      const fuelMatch = !this.selectedFuel || car.fuelType === this.selectedFuel;
      const transmissionMatch = !this.selectedTransmission || car.transmission === this.selectedTransmission;
      
      return typeMatch && fuelMatch && transmissionMatch;
    });
    
    // Appliquer le tri
    this.sortCars();
  }

  sortCars() {
    this.filteredCars.sort((a, b) => {
      switch (this.sortBy) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'year_desc':
          return b.yearModel - a.yearModel;
        case 'capacity_desc':
          return b.passengerCapacity - a.passengerCapacity;
        case 'name_asc':
          return a.brand.localeCompare(b.brand);
        default:
          return 0;
      }
    });
  }

  clearFilters() {
    this.selectedType = '';
    this.selectedFuel = '';
    this.selectedTransmission = '';
    this.sortBy = 'price_asc';
    this.filteredCars = [...this.cars];
    this.sortCars();
  }

  hasActiveFilters(): boolean {
    return !!this.selectedType || !!this.selectedFuel || !!this.selectedTransmission || this.sortBy !== 'price_asc';
  }

  calculateRentalDays(): number {
    if (!this.searchParams.pickupDate || !this.searchParams.dropoffDate) {
      return 1;
    }
    
    const start = new Date(this.searchParams.pickupDate);
    const end = new Date(this.searchParams.dropoffDate);
    const timeDiff = end.getTime() - start.getTime();
    const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    return Math.max(days, 1);
  }

  calculateTotal(price: number): number {
    const days = this.calculateRentalDays();
    return price * days;
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  bookCar(car: any) {
    if (car.availableCars === 0) return;
    
    // Navigation vers la page de réservation
    this.router.navigate(['/car-booking'], {
      queryParams: {
        carId: car.id,
        ...this.searchParams
      }
    });
  }

  viewCarDetails(car: any) {
    // Navigation vers les détails de la voiture
    this.router.navigate(['/car-details', car.id], {
      queryParams: this.searchParams
    });
  }

  goBackToSearch() {
    this.router.navigate(['/cars']);
  }

  goHome() {
    this.router.navigate(['/']);
  }

  handleImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&auto=format&fit=crop';
  }

  getCarTypeClass(type: string): string {
    switch (type.toLowerCase()) {
      case 'compact': return 'badge-compact';
      case 'berline': return 'badge-berline';
      case 'suv': return 'badge-suv';
      case 'luxe': return 'badge-luxe';
      default: return 'badge-compact';
    }
  }
}
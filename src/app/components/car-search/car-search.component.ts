import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CarService } from '../../services/car.service';

@Component({
  selector: 'app-car-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  template: `
    <div class="car-search-container">
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
          <div class="floating-elements">
            <div class="floating-element element-1">🚗</div>
            <div class="floating-element element-2">🏎️</div>
            <div class="floating-element element-3">🌍</div>
            <div class="floating-element element-4">⭐</div>
          </div>
        </div>
        
        <div class="header-content">
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">🚗</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-actions">
              <a routerLink="/" class="nav-link">
                <span class="nav-icon">🏠</span>
                Accueil
              </a>
              <a routerLink="/login" class="glass-btn primary">
                <span class="btn-icon">🔐</span>
                Se connecter
              </a>
            </div>
          </nav>

          <div class="hero-section">
            <div class="hero-content">
              <div class="search-context">
                <div class="tag-group">
                  <span class="tag tag-primary">🚗 Location 24h/24</span>
                  <span class="tag tag-secondary">⭐ Meilleur Prix Garanti</span>
                  <span class="tag tag-accent">💎 Confort Optimal</span>
                </div>
                <span class="context-label">RECHERCHE DE VOITURES</span>
                <h1 class="hero-title">
                  Louez votre voiture
                  <span class="title-gradient">en toute liberté</span>
                  <span class="title-accent">.</span>
                </h1>
                <p class="hero-subtitle">Découvrez les <span class="highlight">meilleurs véhicules</span> aux <span class="highlight">prix les plus compétitifs</span> partout en France</p>
              </div>
              
              <div class="search-form-glass">
                <div class="form-header">
                  <div class="form-title">
                    <span class="form-icon">🔍</span>
                    Recherche de Voitures
                  </div>
                  <div class="form-subtitle">Trouvez le véhicule idéal pour votre voyage</div>
                </div>

                <div class="form-grid">
                  <!-- Ville de prise en charge -->
                  <div class="form-group">
                    <label class="form-label">📍 Prise en charge</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🏙️</span>
                      <select [(ngModel)]="search.pickupCity" class="glass-select" [disabled]="loading">
                        <option value="">Sélectionnez une ville</option>
                        <option *ngFor="let city of cities" [value]="city">
                          {{ city }}
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Ville de restitution -->
                  <div class="form-group">
                    <label class="form-label">🎯 Restitution</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📍</span>
                      <select [(ngModel)]="search.dropoffCity" class="glass-select" [disabled]="loading">
                        <option value="">Sélectionnez une ville</option>
                        <option *ngFor="let city of cities" [value]="city">
                          {{ city }}
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Date de prise en charge -->
                  <div class="form-group">
                    <label class="form-label">📅 Début de location</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📅</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.pickupDate" 
                        [min]="today"
                        class="glass-input"
                        [disabled]="loading"
                      >
                    </div>
                  </div>

                  <!-- Date de restitution -->
                  <div class="form-group">
                    <label class="form-label">📅 Fin de location</label>
                    <div class="input-with-icon">
                      <span class="input-icon">⏰</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.dropoffDate" 
                        [min]="search.pickupDate || today"
                        class="glass-input"
                        [disabled]="loading"
                      >
                    </div>
                  </div>

                  <!-- Nombre de voitures -->
                  <div class="form-group">
                    <label class="form-label">🚗 Nombre de voitures</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🚗</span>
                      <select [(ngModel)]="search.carsNeeded" class="glass-select" [disabled]="loading">
                        <option [value]="1">1 voiture</option>
                        <option [value]="2">2 voitures</option>
                        <option [value]="3">3 voitures</option>
                        <option [value]="4">4 voitures</option>
                      </select>
                    </div>
                  </div>

                  <!-- Passagers -->
                  <div class="form-group">
                    <label class="form-label">👥 Passagers</label>
                    <div class="input-with-icon">
                      <span class="input-icon">👥</span>
                      <select [(ngModel)]="search.passengers" class="glass-select" [disabled]="loading">
                        <option value="">Nombre de passagers</option>
                        <option [value]="1">1 passager</option>
                        <option [value]="2">2 passagers</option>
                        <option [value]="3">3 passagers</option>
                        <option [value]="4">4 passagers</option>
                        <option [value]="5">5 passagers</option>
                        <option [value]="6">6 passagers</option>
                        <option [value]="7">7 passagers</option>
                        <option [value]="8">8 passagers</option>
                      </select>
                    </div>
                  </div>

                  <!-- Type de voiture -->
                  <div class="form-group">
                    <label class="form-label">💎 Type de véhicule</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🚙</span>
                      <select [(ngModel)]="search.carType" class="glass-select" [disabled]="loading">
                        <option value="">Tous les types</option>
                        <option value="Compact">Compact</option>
                        <option value="Berline">Berline</option>
                        <option value="SUV">SUV</option>
                        <option value="Luxe">Véhicule Luxe</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-group full-width">
                    <button 
                      class="cta-button search-btn glow-effect" 
                      (click)="onSearch()"
                      [disabled]="!isSearchValid() || loading"
                      [class.disabled]="!isSearchValid() || loading">
                      <span class="btn-content">
                        <span class="btn-icon" *ngIf="!loading">🔍</span>
                        <span class="btn-icon" *ngIf="loading">⏳</span>
                        {{ loading ? 'Recherche en cours...' : 'Rechercher les voitures' }}
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" *ngIf="!loading">
                        <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                      </svg>
                    </button>

                    <div *ngIf="!isSearchValid() && search.pickupCity && search.dropoffCity" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez sélectionner les dates de location
                    </div>

                    <div *ngIf="!search.pickupCity || !search.dropoffCity" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez sélectionner les villes de prise en charge et restitution
                    </div>

                    <div *ngIf="errorMessage" class="validation-hint error">
                      <span class="hint-icon">❌</span>
                      {{ errorMessage }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Section destinations populaires -->
      <div class="popular-destinations-section">
        <div class="section-header">
          <span class="section-label">DESTINATIONS FRÉQUENTES</span>
          <h2 class="section-title">
            Locations <span class="title-popular">Populaires</span>
          </h2>
          <p class="section-subtitle">Découvrez nos locations les plus recherchées</p>
        </div>
        
        <div class="destinations-grid">
          <div class="destination-card-glass" (click)="selectRoute('Paris', 'Paris')">
            <div class="destination-image paris"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Paris</h3>
              <p>Location en agence</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.8</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚗</span>
                  <span class="stat-value">50+ véhicules</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 35€/jour</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('Paris', 'Lyon')">
            <div class="destination-image lyon"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Lyon</h3>
              <p>Location longue distance</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.7</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚗</span>
                  <span class="stat-value">30+ véhicules</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 45€/jour</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('Marseille', 'Marseille')">
            <div class="destination-image marseille"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Marseille → Marseille</h3>
              <p>Location côtière</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.6</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚗</span>
                  <span class="stat-value">25+ véhicules</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 40€/jour</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('Nice', 'Nice')">
            <div class="destination-image nice"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Nice → Nice</h3>
              <p>Location Côte d'Azur</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.9</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚗</span>
                  <span class="stat-value">20+ véhicules</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 50€/jour</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Features -->
      <div class="features-section">
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon icon-flexibility">🔄</div>
            <h3>Flexibilité Totale</h3>
            <p>Annulation gratuite jusqu'à 24h avant et modification facile</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-comfort">💺</div>
            <h3>Confort Garanti</h3>
            <p>Véhicules récents et parfaitement entretenus pour votre sécurité</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-support">📞</div>
            <h3>Support 24h/24</h3>
            <p>Assistance routière et service client disponible à tout moment</p>
          </div>
        </div>
      </div>

      <!-- Section Résultats -->
      <div class="results-section" *ngIf="cars.length > 0">
        <div class="section-header">
          <span class="section-label">RÉSULTATS DE RECHERCHE</span>
          <h2 class="section-title">
            Véhicules <span class="title-popular">Disponibles</span>
          </h2>
          <p class="section-subtitle">{{ cars.length }} voiture(s) trouvée(s) pour votre recherche</p>
        </div>

        <div class="cars-grid">
          <div *ngFor="let car of cars" class="car-card-glass">
            <div class="car-image">
              <img [src]="car.imageUrl" [alt]="car.brand + ' ' + car.model" (error)="handleImageError($event)">
              <div class="car-badge" [class]="getCarTypeClass(car.type)">{{ car.type }}</div>
            </div>
            
            <div class="car-content">
              <div class="car-header">
                <h3>{{ car.brand }} {{ car.model }}</h3>
                <div class="car-year">{{ car.yearModel }}</div>
              </div>
              
              <div class="car-price">
                <span class="price-main">{{ car.price | currency:'EUR' }}</span>
                <span class="price-period">/jour</span>
              </div>
              
              <div class="car-features">
                <div class="feature">
                  <span class="feature-icon">👤</span>
                  <span>{{ car.passengerCapacity }} passagers</span>
                </div>
                <div class="feature">
                  <span class="feature-icon">🧳</span>
                  <span>{{ car.baggageCapacity }} bagages</span>
                </div>
                <div class="feature">
                  <span class="feature-icon">⛽</span>
                  <span>{{ car.fuelType }}</span>
                </div>
                <div class="feature">
                  <span class="feature-icon">⚙️</span>
                  <span>{{ car.transmission }}</span>
                </div>
              </div>
              
              <div class="car-options">
                <span *ngIf="car.airConditioning" class="option-tag">🌀 Climatisation</span>
                <span *ngIf="car.unlimitedMileage" class="option-tag">∞ Illimité</span>
              </div>
              
              <div class="car-availability">
                <span class="availability-text" [class.low]="car.availableCars < 3">
                  {{ car.availableCars }} disponible(s)
                </span>
              </div>
              
              <button class="book-btn glow-effect">
                <span>Réserver maintenant</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .car-search-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: white;
    }

    .glass-header {
      position: relative;
      min-height: 100vh;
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
      background-image: url('https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200');
      background-size: cover;
      background-position: center;
      filter: brightness(0.6) saturate(1.2);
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

    .floating-elements {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;
    }

    .floating-element {
      position: absolute;
      font-size: 2rem;
      opacity: 0.1;
      animation: float 6s ease-in-out infinite;
    }

    .element-1 { top: 20%; left: 10%; animation-delay: 0s; }
    .element-2 { top: 60%; right: 15%; animation-delay: 1.5s; }
    .element-3 { bottom: 30%; left: 20%; animation-delay: 3s; }
    .element-4 { top: 40%; right: 25%; animation-delay: 4.5s; }

    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(10deg); }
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
    }

    .nav-link:hover {
      color: #60a5fa;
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
    }

    .glass-btn.primary {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.3), rgba(167, 139, 250, 0.3));
      border: 1px solid rgba(96, 165, 250, 0.4);
    }

    .glass-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .glass-btn.primary:hover {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.4), rgba(167, 139, 250, 0.4));
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.3);
    }

    .hero-section {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - 120px);
      padding: 60px 0;
    }

    .hero-content {
      width: 100%;
      max-width: 900px;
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
      font-size: 4rem;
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

    .search-form-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 24px;
      padding: 40px;
      margin-top: 40px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    .form-header {
      text-align: center;
      margin-bottom: 30px;
    }

    .form-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 1.4rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 8px;
    }

    .form-icon {
      font-size: 1.6rem;
    }

    .form-subtitle {
      color: #94a3b8;
      font-size: 14px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group.full-width {
      grid-column: 1 / -1;
    }

    .form-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #e2e8f0;
      font-size: 14px;
    }

    .input-with-icon {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-icon {
      position: absolute;
      left: 15px;
      font-size: 16px;
      z-index: 2;
    }

    .glass-input, .glass-select {
      width: 100%;
      padding: 15px 15px 15px 45px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      color: white;
      font-size: 16px;
      transition: all 0.3s ease;
      box-sizing: border-box;
    }

    .glass-input:focus, .glass-select:focus {
      outline: none;
      border-color: rgba(96, 165, 250, 0.6);
      box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
      background: rgba(255, 255, 255, 0.15);
    }

    .glass-input:disabled, .glass-select:disabled {
      background: rgba(255, 255, 255, 0.05);
      color: #64748b;
      cursor: not-allowed;
    }

    .glass-select option {
      background: #1e293b;
      color: white;
    }

    .cta-button {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 18px 32px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 16px;
      transition: all 0.3s ease;
      width: 100%;
      position: relative;
      overflow: hidden;
    }

    .cta-button:hover:not(.disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }

    .cta-button.glow-effect:hover:not(.disabled) {
      animation: glow 1.5s ease-in-out infinite alternate;
    }

    @keyframes glow {
      from {
        box-shadow: 0 0 20px rgba(96, 165, 250, 0.4);
      }
      to {
        box-shadow: 0 0 30px rgba(167, 139, 250, 0.6), 0 0 40px rgba(96, 165, 250, 0.4);
      }
    }

    .cta-button.disabled {
      background: #475569;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
      color: #94a3b8;
    }

    .btn-content {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .validation-hint {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: #f87171;
      font-size: 14px;
      margin-top: 10px;
      font-weight: 500;
    }

    .validation-hint.error {
      color: #ef4444;
    }

    .hint-icon {
      font-size: 16px;
    }

    .popular-destinations-section {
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

    .section-subtitle {
      color: #94a3b8;
      font-size: 1.1rem;
      margin: 0;
    }

    .destinations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 25px;
    }

    .destination-card-glass {
      position: relative;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.4s ease;
      height: 350px;
    }

    .destination-card-glass:hover {
      transform: translateY(-8px);
      box-shadow: 
        0 20px 40px rgba(0, 0, 0, 0.3),
        0 0 0 1px rgba(255, 255, 255, 0.1);
    }

    .destination-image {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-size: cover;
      background-position: center;
      transition: transform 0.5s ease;
    }

    .destination-card-glass:hover .destination-image {
      transform: scale(1.1);
    }

    .paris {
      background-image: url('https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400');
    }

    .lyon {
      background-image: url('https://images.unsplash.com/photo-1565992441121-4367c2967103?w=400');
    }

    .marseille {
      background-image: url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400');
    }

    .nice {
      background-image: url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400');
    }

    .destination-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, transparent 30%, rgba(15, 23, 42, 0.95));
    }

    .destination-badge {
      position: absolute;
      top: 20px;
      right: 20px;
      padding: 8px 12px;
      border-radius: 15px;
      font-size: 12px;
      font-weight: 600;
      z-index: 3;
    }

    .badge-france {
      background: linear-gradient(135deg, rgba(0, 85, 164, 0.3), rgba(239, 65, 53, 0.3));
      border: 1px solid rgba(0, 85, 164, 0.4);
      color: #93c5fd;
    }

    .destination-content {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 25px;
      z-index: 2;
    }

    .destination-content h3 {
      font-size: 1.4rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0 0 5px 0;
    }

    .destination-content p {
      color: #94a3b8;
      margin: 0 0 15px 0;
      font-size: 14px;
    }

    .destination-stats {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
    }

    .stat {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: #cbd5e1;
    }

    .stat-icon {
      font-size: 14px;
    }

    .stat-value {
      font-weight: 600;
    }

    .destination-cta {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #60a5fa;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .destination-card-glass:hover .destination-cta {
      transform: translateX(5px);
      color: #a78bfa;
    }

    .features-section {
      padding: 60px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .feature-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 30px;
      text-align: center;
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(96, 165, 250, 0.3);
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 15px;
      display: inline-block;
    }

    .icon-flexibility {
      filter: drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3));
    }

    .icon-comfort {
      filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.3));
    }

    .icon-support {
      filter: drop-shadow(0 4px 8px rgba(245, 158, 11, 0.3));
    }

    .feature-card h3 {
      font-size: 1.2rem;
      font-weight: 600;
      color: #f8fafc;
      margin: 0 0 10px 0;
    }

    .feature-card p {
      color: #94a3b8;
      margin: 0;
      line-height: 1.5;
    }

    .results-section {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .cars-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 25px;
    }

    .car-card-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .car-card-glass:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      border-color: rgba(96, 165, 250, 0.4);
    }

    .car-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .car-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .car-card-glass:hover .car-image img {
      transform: scale(1.05);
    }

    .car-badge {
      position: absolute;
      top: 15px;
      left: 15px;
      padding: 6px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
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

    .car-content {
      padding: 25px;
    }

    .car-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .car-header h3 {
      font-size: 1.3rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0;
    }

    .car-year {
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 8px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      color: #cbd5e1;
    }

    .car-price {
      margin-bottom: 20px;
    }

    .price-main {
      font-size: 1.8rem;
      font-weight: 700;
      color: #60a5fa;
    }

    .price-period {
      color: #94a3b8;
      font-size: 0.9rem;
    }

    .car-features {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 15px;
    }

    .feature {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: #cbd5e1;
    }

    .feature-icon {
      font-size: 16px;
      opacity: 0.8;
    }

    .car-options {
      display: flex;
      gap: 8px;
      margin-bottom: 15px;
      flex-wrap: wrap;
    }

    .option-tag {
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 11px;
      color: #94a3b8;
    }

    .car-availability {
      margin-bottom: 20px;
    }

    .availability-text {
      font-size: 14px;
      color: #86efac;
      font-weight: 600;
    }

    .availability-text.low {
      color: #f87171;
    }

    .book-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .book-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(96, 165, 250, 0.4);
    }

    @media (max-width: 768px) {
      .header-content {
        padding: 0 16px;
      }

      .glass-nav {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .nav-actions {
        flex-direction: column;
        gap: 15px;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .search-form-glass {
        padding: 25px;
      }

      .form-grid {
        grid-template-columns: 1fr;
        gap: 15px;
      }

      .section-title {
        font-size: 2rem;
      }

      .destinations-grid {
        grid-template-columns: 1fr;
      }

      .destination-card-glass {
        height: 300px;
      }

      .cars-grid {
        grid-template-columns: 1fr;
      }

      .tag-group {
        flex-direction: column;
        align-items: center;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
      }

      .search-form-glass {
        padding: 20px;
        border-radius: 16px;
      }

      .popular-destinations-section {
        padding: 60px 16px;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .car-features {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CarSearchComponent implements OnInit {
  search = {
    pickupCity: '',
    dropoffCity: '',
    pickupDate: '',
    dropoffDate: '',
    carsNeeded: 1,
    passengers: null as number | null,
    carType: ''
  };

  today = new Date().toISOString().split('T')[0];
  cities = ['Paris', 'Lyon', 'Marseille', 'Nice'];
  cars: any[] = [];
  loading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private carService: CarService
  ) {}

  ngOnInit() {
    this.testConnection();
  }

  testConnection() {
    this.carService.testApi().subscribe({
      next: (response) => console.log('✅ Connexion API voitures réussie:', response),
      error: (error) => console.error('❌ Erreur connexion API voitures:', error)
    });
  }
onSearch() {
  if (this.isSearchValid()) {
    this.loading = true;
    this.errorMessage = '';

    const queryParams = {
      pickupCity: this.search.pickupCity,
      dropoffCity: this.search.dropoffCity,
      pickupDate: this.search.pickupDate,
      dropoffDate: this.search.dropoffDate,
      carsNeeded: this.search.carsNeeded,
      passengers: this.search.passengers,
      carType: this.search.carType
    };

    console.log('Redirection vers car-results avec params:', queryParams);

    // Redirection vers la page des résultats
    this.router.navigate(['/car-results'], { queryParams });
  }
}

  selectRoute(pickup: string, dropoff: string) {
    this.search.pickupCity = pickup;
    this.search.dropoffCity = dropoff;
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.search.pickupDate = tomorrow.toISOString().split('T')[0];
    
    const afterTomorrow = new Date();
    afterTomorrow.setDate(afterTomorrow.getDate() + 3);
    this.search.dropoffDate = afterTomorrow.toISOString().split('T')[0];
  }

  isSearchValid(): boolean {
    return !!this.search.pickupCity && 
           !!this.search.dropoffCity && 
           !!this.search.pickupDate && 
           !!this.search.dropoffDate;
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
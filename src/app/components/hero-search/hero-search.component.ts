import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-hero-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="hero-search-container">
      <!-- Header avec effet Glassmorphism -->
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
          <div class="floating-elements">
            <div class="floating-element element-1">✈️</div>
            <div class="floating-element element-2">🌍</div>
            <div class="floating-element element-3">🏨</div>
            <div class="floating-element element-4">⭐</div>
          </div>
        </div>
        
        <div class="header-content">
          <!-- Navigation transparente -->
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">✈️</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-actions">
              <a routerLink="/hotel-search" class="nav-link">
                <span class="nav-icon">🏨</span>
                Hôtels
              </a>
              <a routerLink="/reclamation" class="nav-link">
                <span class="nav-icon">⚠️</span>
                Réclamation
              </a>
              <a routerLink="/dashboard" class="nav-link">
                <span class="nav-icon">📊</span>
                Dashboard
              </a>
              <a routerLink="/cars" class="nav-link">
                <span class="nav-icon">🚗</span>
                Voitures
              </a>
              <a routerLink="/login" class="glass-btn primary">
                <span class="btn-icon">🔐</span>
                Se connecter
              </a>
            </div>
          </nav>

          <!-- Hero Section -->
          <div class="hero-section">
            <div class="hero-content">
              <div class="search-context">
                <div class="tag-group">
                  <span class="tag tag-primary">✈️ Vols Internationaux</span>
                  <span class="tag tag-secondary">⭐ Meilleur Prix Garanti</span>
                  <span class="tag tag-accent">🔒 Paiement Sécurisé</span>
                </div>
                <span class="context-label">VOTRE AVENTURE COMMENCE ICI</span>
                <h1 class="hero-title">
                  Explorez le monde
                  <span class="title-gradient">avec nous</span>
                  <span class="title-accent">.</span>
                </h1>
                <p class="hero-subtitle">Trouvez les <span class="highlight">meilleurs vols</span> aux <span class="highlight">prix les plus bas</span> vers toutes les destinations</p>
              </div>
              
              <!-- Search Form -->
              <div class="search-form-glass">
                <div class="form-header">
                  <div class="form-title">
                    <span class="form-icon">✈️</span>
                    Recherche de Vols
                  </div>
                  <div class="form-subtitle">Comparez les prix de centaines de compagnies aériennes</div>
                </div>

                <!-- Navigation Tabs -->
                <div class="service-tabs-glass">
                  <button 
                    *ngFor="let tab of tabs" 
                    [class.active]="activeTab === tab.id"
                    (click)="onTabClick(tab.id)"
                    class="tab-btn-glass">
                    {{tab.label}}
                  </button>
                </div>

                <!-- Flight Search Form -->
                <div class="form-grid" *ngIf="activeTab === 'flight'">
                  <!-- Flight Options -->
                  <div class="form-group full-width">
                    <div class="flight-options-glass">
                      <label class="option-checkbox-glass">
                        <input type="checkbox" [(ngModel)]="searchOptions.roundTrip">
                        <span class="checkmark-glass"></span>
                        Aller-retour
                      </label>
                      <label class="option-checkbox-glass">
                        <input type="checkbox" [(ngModel)]="searchOptions.oneWay">
                        <span class="checkmark-glass"></span>
                        Aller simple
                      </label>
                      <label class="option-checkbox-glass">
                        <input type="checkbox" [(ngModel)]="searchOptions.multiDestination">
                        <span class="checkmark-glass"></span>
                        Multidestination
                      </label>
                      <label class="option-checkbox-glass">
                        <input type="checkbox" [(ngModel)]="searchOptions.directOnly">
                        <span class="checkmark-glass"></span>
                        Vol direct
                      </label>
                    </div>
                  </div>

                  <!-- Airport Selection -->
                  <div class="form-group">
                    <label class="form-label">📍 Départ de</label>
                    <div class="input-with-icon">
                      <span class="input-icon">✈️</span>
                      <select [(ngModel)]="search.from" class="glass-select airport-select">
                        <option value="">Sélectionnez un aéroport</option>
                        <optgroup *ngFor="let group of airportGroups" [label]="group.label">
                          <option *ngFor="let airport of group.airports" [value]="airport.code">
                            {{airport.name}} ({{airport.code}})
                          </option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">🎯 Arrivée à</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📍</span>
                      <select [(ngModel)]="search.to" class="glass-select airport-select">
                        <option value="">Sélectionnez un aéroport</option>
                        <optgroup *ngFor="let group of airportGroups" [label]="group.label">
                          <option *ngFor="let airport of group.airports" [value]="airport.code">
                            {{airport.name}} ({{airport.code}})
                          </option>
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <!-- Dates -->
                  <div class="form-group">
                    <label class="form-label">📅 Date de départ</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📅</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.departureDate" 
                        [min]="today"
                        class="glass-input"
                      >
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">📅 Date de retour</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🔄</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.returnDate" 
                        [disabled]="!searchOptions.roundTrip" 
                        [min]="search.departureDate || today"
                        class="glass-input"
                      >
                    </div>
                  </div>

                  <!-- Passengers -->
                  <div class="form-group">
                    <label class="form-label">👥 Passagers</label>
                    <div class="input-with-icon">
                      <span class="input-icon">👥</span>
                      <select [(ngModel)]="search.passengers" class="glass-select passengers-select">
                        <option value="adults-1">1 Adulte - Économique</option>
                        <option value="adults-2">2 Adultes - Économique</option>
                        <option value="adults-1-business">1 Adulte - Business</option>
                        <option value="adults-2-business">2 Adultes - Business</option>
                        <option value="family">Famille (2+1)</option>
                      </select>
                    </div>
                  </div>

                  <!-- Search Button -->
                  <div class="form-group full-width">
                    <button 
                      class="cta-button search-btn glow-effect" 
                      (click)="onSearch()"
                      [routerLink]="['/flights']" 
                      [queryParams]="getSearchQueryParams()"
                      [disabled]="!isSearchValid()"
                      [class.disabled]="!isSearchValid()">
                      <span class="btn-content">
                        <span class="btn-icon">🔍</span>
                        Rechercher des vols
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                      </svg>
                    </button>

                    <div *ngIf="!isSearchValid()" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez sélectionner les aéroports de départ et d'arrivée
                    </div>
                  </div>
                </div>

                <!-- Service Message for other tabs -->
                <div *ngIf="activeTab !== 'flight'" class="service-message-glass">
                  <h3>Service {{getActiveTabLabel()}}</h3>
                  <p>Cliquez sur le bouton ci-dessous pour accéder à la recherche {{getActiveTabLabel().toLowerCase()}}</p>
                  <button 
                    class="cta-button service-btn" 
                    (click)="navigateToService()">
                    <span class="btn-content">
                      <span class="btn-icon">🔍</span>
                      Accéder à la recherche {{getActiveTabLabel().toLowerCase()}}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Features Section -->
      <div class="features-section">
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon icon-security">🔒</div>
            <h3>Paiement Sécurisé</h3>
            <p>Transactions cryptées et protégées pour votre tranquillité d'esprit</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-support">🎯</div>
            <h3>Assistance 24h/24</h3>
            <p>Notre équipe est disponible à tout moment pour vous accompagner</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-premium">💎</div>
            <h3>Service Premium</h3>
            <p>Expérience de voyage exceptionnelle avec nos services exclusifs</p>
          </div>
        </div>
      </div>

      <!-- Popular Destinations -->
      <div class="popular-destinations-section">
        <div class="section-header">
          <span class="section-label">DESTINATIONS TENDANCES</span>
          <h2 class="section-title">
            Explorez les <span class="title-popular">Destinations</span> Populaires
          </h2>
          <p class="section-subtitle">Découvrez nos destinations les plus recherchées</p>
        </div>
        
        <div class="destinations-grid">
          <div class="destination-card-glass" (click)="selectDestination('Paris')">
            <div class="destination-image paris"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris</h3>
              <p>La ville lumière</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.9</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">✈️</span>
                  <span class="stat-value">50+ vols/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Découvrir Paris</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectDestination('New York')">
            <div class="destination-image newyork"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-usa">🇺🇸 États-Unis</div>
            <div class="destination-content">
              <h3>New York</h3>
              <p>The Big Apple</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.8</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">✈️</span>
                  <span class="stat-value">40+ vols/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Vivre NYC</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectDestination('Tokyo')">
            <div class="destination-image tokyo"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-japan">🇯🇵 Japon</div>
            <div class="destination-content">
              <h3>Tokyo</h3>
              <p>Métropole futuriste</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.9</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">✈️</span>
                  <span class="stat-value">30+ vols/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Explorer Tokyo</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectDestination('Dubai')">
            <div class="destination-image dubai"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-uae">🇦🇪 Émirats Arabes</div>
            <div class="destination-content">
              <h3>Dubaï</h3>
              <p>Perle du désert</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.7</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">✈️</span>
                  <span class="stat-value">35+ vols/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Découvrir Dubaï</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recommended Places Section -->
      <div class="recommended-places-section">
        <div class="section-header">
          <span class="section-label">INSPIRATION VOYAGE</span>
          <h2 class="section-title">
            Lieux <span class="title-popular">susceptibles de vous plaire</span>
          </h2>
          <p class="section-subtitle">Découvrez des endroits exceptionnels recommandés spécialement pour vous</p>
        </div>
        
        <div class="places-grid-glass">
          <div 
            class="place-card-glass" 
            *ngFor="let place of recommendedPlaces"
            [routerLink]="['/place', place.id]"
          >
            <div class="place-image-glass">
              <div class="image-placeholder">{{place.city.charAt(0)}}</div>
            </div>
            <div class="place-content-glass">
              <div class="place-header">
                <h3 class="place-city">{{place.city}}</h3>
                <h4 class="place-name">{{place.name}}</h4>
              </div>
              <div class="place-rating">
                <div class="stars">
                  <span class="star filled">★</span>
                  <span class="star filled">★</span>
                  <span class="star filled">★</span>
                  <span class="star filled">★</span>
                  <span class="star filled">★</span>
                </div>
                <div class="rating-info">
                  <span class="score">{{place.rating}}</span>
                  <span class="reviews">- {{place.reviews}} avis</span>
                </div>
              </div>
              <p class="place-categories">{{place.categories}}</p>
              <div class="place-description">{{place.description}}</div>
              <div class="place-address">
                <span class="address-icon">📍</span>
                {{place.address}}
              </div>
            </div>
            <div class="place-overlay"></div>
          </div>
        </div>
      </div>

      <!-- Quick Services Navigation -->
      <div class="quick-services-section">
        <div class="section-header">
          <h2 class="section-title">Nos <span class="title-popular">Services</span></h2>
          <p class="section-subtitle">Découvrez tous nos services de voyage</p>
        </div>
        <div class="services-grid">
          <div class="service-card" (click)="onTabClick('flight')">
            <div class="service-icon">✈️</div>
            <h3>Vols</h3>
            <p>Meilleurs prix garantis</p>
          </div>
          <div class="service-card" (click)="onTabClick('hotel')">
            <div class="service-icon">🏨</div>
            <h3>Hôtels</h3>
            <p>Plus de 1M d'établissements</p>
          </div>
          <div class="service-card" (click)="onTabClick('train')">
            <div class="service-icon">🚆</div>
            <h3>Trains</h3>
            <p>Réseau international</p>
          </div>
          <div class="service-card" (click)="onTabClick('car')">
            <div class="service-icon">🚗</div>
            <h3>Location</h3>
            <p>Véhicules partout</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero-search-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: white;
    }

    /* Glass Header */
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
      background-image: url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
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

    /* Floating Elements */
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

    /* Hero Section */
    .hero-section {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - 120px);
      padding: 60px 0;
    }

    .hero-content {
      width: 100%;
      max-width: 1000px;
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

    /* Search Form Glass */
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

    /* Service Tabs */
    .service-tabs-glass {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 30px;
      flex-wrap: wrap;
    }

    .tab-btn-glass {
      padding: 12px 20px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      color: #cbd5e1;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
      font-size: 14px;
    }

    .tab-btn-glass.active {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.3), rgba(167, 139, 250, 0.3));
      border-color: rgba(96, 165, 250, 0.4);
      color: white;
    }

    .tab-btn-glass:hover {
      background: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }

    /* Form Grid */
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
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

    .glass-input::placeholder {
      color: #94a3b8;
    }

    .glass-input:focus, .glass-select:focus {
      outline: none;
      border-color: rgba(96, 165, 250, 0.6);
      box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
      background: rgba(255, 255, 255, 0.15);
    }

    .glass-input:disabled {
      background: rgba(255, 255, 255, 0.05);
      color: #64748b;
      cursor: not-allowed;
    }

    .glass-select option {
      background: #1e293b;
      color: white;
    }

    /* Flight Options */
    .flight-options-glass {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .option-checkbox-glass {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #cbd5e1;
      cursor: pointer;
      font-size: 14px;
      transition: color 0.3s ease;
    }

    .option-checkbox-glass:hover {
      color: white;
    }

    .option-checkbox-glass input[type="checkbox"] {
      display: none;
    }

    .checkmark-glass {
      width: 18px;
      height: 18px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .option-checkbox-glass input[type="checkbox"]:checked + .checkmark-glass {
      background: #60a5fa;
      border-color: #60a5fa;
    }

    .checkmark-glass::after {
      content: '✓';
      color: white;
      font-size: 12px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .option-checkbox-glass input[type="checkbox"]:checked + .checkmark-glass::after {
      opacity: 1;
    }

    /* CTA Button */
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

    .hint-icon {
      font-size: 16px;
    }

    /* Service Message */
    .service-message-glass {
      text-align: center;
      padding: 40px 20px;
    }

    .service-message-glass h3 {
      color: #f8fafc;
      margin-bottom: 10px;
      font-size: 1.5rem;
    }

    .service-message-glass p {
      color: #94a3b8;
      margin-bottom: 25px;
    }

    .service-btn {
      max-width: 300px;
      margin: 0 auto;
    }

    /* Features Section */
    .features-section {
      padding: 80px 20px;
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

    .icon-security {
      filter: drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3));
    }

    .icon-support {
      filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.3));
    }

    .icon-premium {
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

    /* Popular Destinations Section */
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
      background-image: url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400');
    }

    .newyork {
      background-image: url('https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400');
    }

    .tokyo {
      background-image: url('https://images.unsplash.com/photo-1540959733332-9abcb6c7c097?w=400');
    }

    .dubai {
      background-image: url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400');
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

    .badge-usa {
      background: linear-gradient(135deg, rgba(179, 25, 66, 0.3), rgba(60, 59, 110, 0.3));
      border: 1px solid rgba(179, 25, 66, 0.4);
      color: #fca5a5;
    }

    .badge-japan {
      background: linear-gradient(135deg, rgba(188, 0, 45, 0.3), rgba(255, 255, 255, 0.3));
      border: 1px solid rgba(188, 0, 45, 0.4);
      color: #fecaca;
    }

    .badge-uae {
      background: linear-gradient(135deg, rgba(0, 115, 82, 0.3), rgba(255, 0, 0, 0.3));
      border: 1px solid rgba(0, 115, 82, 0.4);
      color: #86efac;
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

    /* Recommended Places Section */
    .recommended-places-section {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .places-grid-glass {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
    }

    .place-card-glass {
      position: relative;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.4s ease;
      min-height: 280px;
    }

    .place-card-glass:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(96, 165, 250, 0.3);
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
    }

    .place-image-glass {
      height: 160px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 3rem;
      font-weight: bold;
      position: relative;
    }

    .image-placeholder {
      background: rgba(0, 0, 0, 0.3);
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
    }

    .place-content-glass {
      padding: 25px;
      position: relative;
      z-index: 2;
    }

    .place-header {
      margin-bottom: 15px;
    }

    .place-city {
      font-size: 1.3rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0 0 5px 0;
    }

    .place-name {
      font-size: 1.1rem;
      color: #60a5fa;
      margin: 0;
      font-weight: 600;
    }

    .place-rating {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }

    .stars {
      display: flex;
      gap: 2px;
    }

    .star {
      color: #fbbf24;
      font-size: 1.1rem;
    }

    .star.filled {
      color: #fbbf24;
    }

    .rating-info {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 0.9rem;
    }

    .score {
      font-weight: 700;
      color: #f8fafc;
    }

    .reviews {
      color: #94a3b8;
    }

    .place-categories {
      color: #a78bfa;
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .place-description {
      color: #cbd5e1;
      font-size: 0.95rem;
      line-height: 1.5;
      margin-bottom: 15px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .place-address {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #94a3b8;
      font-size: 0.9rem;
    }

    .address-icon {
      font-size: 1rem;
    }

    .place-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(167, 139, 250, 0.1));
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .place-card-glass:hover .place-overlay {
      opacity: 1;
    }

    /* Quick Services Navigation */
    .quick-services-section {
      padding: 80px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 25px;
    }

    .service-card {
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 30px 20px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .service-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(96, 165, 250, 0.3);
    }

    .service-icon {
      font-size: 2.5rem;
      margin-bottom: 15px;
      display: inline-block;
    }

    .service-card h3 {
      font-size: 1.2rem;
      font-weight: 600;
      color: #f8fafc;
      margin: 0 0 10px 0;
    }

    .service-card p {
      color: #94a3b8;
      margin: 0;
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

      .service-tabs-glass {
        flex-direction: column;
        align-items: center;
      }

      .tab-btn-glass {
        width: 100%;
        max-width: 200px;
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

      .places-grid-glass {
        grid-template-columns: 1fr;
      }

      .place-card-glass {
        min-height: 250px;
      }

      .tag-group {
        flex-direction: column;
        align-items: center;
      }

      .services-grid {
        grid-template-columns: repeat(2, 1fr);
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

      .popular-destinations-section,
      .recommended-places-section {
        padding: 60px 16px;
      }

      .services-grid {
        grid-template-columns: 1fr;
      }

      .place-image-glass {
        height: 120px;
      }

      .place-content-glass {
        padding: 20px;
      }
    }
  `]
})
export class HeroSearchComponent {
  activeTab = 'flight';
  
  tabs = [
    { id: 'flight', label: '✈️ Vol' },
    { id: 'hotel', label: '🏨 Hôtel' },
    { id: 'train', label: '🚆 Train' },
    { id: 'car', label: '🚗 Véhicules' },
    { id: 'package', label: '🎯 Vol + Hôtel' },
    { id: 'activities', label: '🏛️ Attractions' }
  ];

  searchOptions = {
    roundTrip: true,
    oneWay: false,
    multiDestination: false,
    directOnly: false
  };

  search = {
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    passengers: 'adults-1'
  };

  today = new Date().toISOString().split('T')[0];

  airportGroups = [
    {
      label: '🇫🇷 France',
      airports: [
        { code: 'CDG', name: 'Paris Charles de Gaulle' },
        { code: 'ORY', name: 'Paris Orly' },
        { code: 'LYS', name: 'Lyon-Saint Exupéry' },
        { code: 'MRS', name: 'Marseille Provence' },
        { code: 'NCE', name: 'Nice Côte d\'Azur' }
      ]
    },
    {
      label: '🌍 Europe',
      airports: [
        { code: 'LHR', name: 'Londres Heathrow' },
        { code: 'AMS', name: 'Amsterdam Schiphol' },
        { code: 'FRA', name: 'Francfort' },
        { code: 'MAD', name: 'Madrid Barajas' },
        { code: 'BCN', name: 'Barcelone El Prat' }
      ]
    },
    {
      label: '🌏 Asie',
      airports: [
        { code: 'DXB', name: 'Dubaï International' },
        { code: 'HKG', name: 'Hong Kong International' },
        { code: 'SIN', name: 'Singapour Changi' },
        { code: 'BKK', name: 'Bangkok Suvarnabhumi' },
        { code: 'NRT', name: 'Tokyo Narita' }
      ]
    },
    {
      label: '🌎 Amérique',
      airports: [
        { code: 'JFK', name: 'New York JFK' },
        { code: 'LAX', name: 'Los Angeles' },
        { code: 'YYZ', name: 'Toronto Pearson' },
        { code: 'MIA', name: 'Miami International' },
        { code: 'GRU', name: 'São Paulo Guarulhos' }
      ]
    }
  ];

  recommendedPlaces = [
    {
      id: 1,
      city: 'Édimbourg',
      name: 'Château d\'Édimbourg',
      rating: '4.7',
      reviews: '2 453',
      categories: 'Bâtiments historiques - Vue nocturne',
      description: 'Le château d\'Édimbourg est une forteresse historique qui domine la skyline de la capitale écossaise. Perché sur un rocher volcanique, il offre une vue panoramique imprenable sur la ville.',
      address: 'Castlehill, Edinburgh EH1 2NG, Royaume-Uni'
    },
    {
      id: 2,
      city: 'Xian',
      name: 'Armée de terre cuite',
      rating: '4.7',
      reviews: '128 791',
      categories: 'Bâtiments historiques - Musées', 
      description: 'L\'armée de terre cuite est une collection de sculptures en terre cuite représentant les armées de Qin Shi Huang, le premier empereur de Chine.',
      address: 'Lintong District, Xi\'an, Shaanxi, Chine'
    },
    {
      id: 3,
      city: 'Paris',
      name: 'Musée d\'Orsay',
      rating: '4.8',
      reviews: '3 551',
      categories: 'Musées',
      description: 'Installé dans l\'ancienne gare d\'Orsay, le musée d\'Orsay abrite la plus grande collection d\'œuvres impressionnistes et post-impressionnistes au monde.',
      address: '1 Rue de la Légion d\'Honneur, 75007 Paris, France'
    },
    {
      id: 4,
      city: 'Paris',
      name: 'Tour Eiffel',
      rating: '4.6',
      reviews: '156 789',
      categories: 'Monument - Vue panoramique',
      description: 'Symbole de Paris et de la France, la Tour Eiffel est l\'un des monuments les plus visités au monde.',
      address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France'
    }
  ];

  constructor(private router: Router) {}

  onTabClick(tabId: string) {
    this.activeTab = tabId;
    
    if (tabId === 'hotel') {
      this.router.navigate(['/hotel-search']);
    } else if (tabId === 'train') {
      this.router.navigate(['/train-search']);
    } else if (tabId === 'car') {
      this.router.navigate(['/cars']);
    }
  }

  navigateToService() {
    switch (this.activeTab) {
      case 'hotel':
        this.router.navigate(['/hotel-search']);
        break;
      case 'train':
        this.router.navigate(['/train-search']);
        break;
      case 'car':
        this.router.navigate(['/cars']);
        break;
      case 'package':
        // this.router.navigate(['/package-search']);
        break;
      case 'activities':
        // this.router.navigate(['/activities-search']);
        break;
      default:
        break;
    }
  }

  getActiveTabLabel(): string {
    const tab = this.tabs.find(t => t.id === this.activeTab);
    return tab ? tab.label.replace(/[^a-zA-ZÀ-ÿ\s]/g, '') : '';
  }

  onSearch() {
    console.log('Recherche effectuée:', {
      ...this.search,
      options: this.searchOptions
    });
  }

  getSearchQueryParams() {
    return {
      from: this.search.from,
      to: this.search.to,
      departureDate: this.search.departureDate,
      returnDate: this.search.returnDate || '',
      passengers: this.search.passengers,
      roundTrip: this.searchOptions.roundTrip.toString(),
      oneWay: this.searchOptions.oneWay.toString(),
      multiDestination: this.searchOptions.multiDestination.toString(),
      directOnly: this.searchOptions.directOnly.toString()
    };
  }

  isSearchValid(): boolean {
    return !!this.search.from && 
           !!this.search.to && 
           !!this.search.departureDate && 
           !!this.search.passengers;
  }

  selectDestination(destination: string) {
    if (destination === 'Paris') {
      this.search.from = 'CDG';
      this.search.to = 'ORY';
    } else if (destination === 'New York') {
      this.search.from = 'CDG';
      this.search.to = 'JFK';
    } else if (destination === 'Tokyo') {
      this.search.from = 'CDG';
      this.search.to = 'NRT';
    } else if (destination === 'Dubai') {
      this.search.from = 'CDG';
      this.search.to = 'DXB';
    }
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 8);
    
    this.search.departureDate = tomorrow.toISOString().split('T')[0];
    this.search.returnDate = nextWeek.toISOString().split('T')[0];
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
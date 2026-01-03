// src/app/components/train-search/train-search.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { TrainService, Station, SearchRequestDTO, TrainResponseDTO } from '../../services/train.service';

@Component({
  selector: 'app-train-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  template: `
    <div class="train-search-container">
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
          <div class="floating-elements">
            <div class="floating-element element-1">🚆</div>
            <div class="floating-element element-2">✈️</div>
            <div class="floating-element element-3">🌍</div>
            <div class="floating-element element-4">⭐</div>
          </div>
        </div>
        
        <div class="header-content">
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">✈️</div>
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
                  <span class="tag tag-primary">🚆 TGV & TER</span>
                  <span class="tag tag-secondary">⭐ Meilleur Prix Garanti</span>
                  <span class="tag tag-accent">💎 Confort Optimal</span>
                </div>
                <span class="context-label">RECHERCHE DE TRAINS</span>
                <h1 class="hero-title">
                  Voyagez en train
                  <span class="title-gradient">en toute sérénité</span>
                  <span class="title-accent">.</span>
                </h1>
                <p class="hero-subtitle">Découvrez les <span class="highlight">meilleurs trajets</span> aux <span class="highlight">prix les plus compétitifs</span> à travers l'Europe</p>
              </div>
              
              <div class="search-form-glass">
                <div class="form-header">
                  <div class="form-title">
                    <span class="form-icon">🔍</span>
                    Recherche de Trains
                  </div>
                  <div class="form-subtitle">Trouvez le train idéal pour votre voyage</div>
                </div>

                <div class="form-grid">
                  <!-- Gare de départ -->
                  <div class="form-group">
                    <label class="form-label">📍 Départ de</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🚉</span>
                      <select [(ngModel)]="search.from" class="glass-select" [disabled]="loadingStations">
                        <option value="">Sélectionnez une gare</option>
                        <option *ngFor="let station of stations" [value]="station.code">
                          {{station.name}} ({{station.code}})
                        </option>
                      </select>
                    </div>
                    <div *ngIf="loadingStations" class="loading-text">
                      <span class="loading-spinner">⏳</span>
                      Chargement des gares...
                    </div>
                  </div>

                  <!-- Gare d'arrivée -->
                  <div class="form-group">
                    <label class="form-label">🎯 Arrivée à</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📍</span>
                      <select [(ngModel)]="search.to" class="glass-select" [disabled]="loadingStations">
                        <option value="">Sélectionnez une gare</option>
                        <option *ngFor="let station of stations" [value]="station.code">
                          {{station.name}} ({{station.code}})
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Date de départ -->
                  <div class="form-group">
                    <label class="form-label">📅 Date de voyage</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📅</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.departureDate" 
                        [min]="today"
                        class="glass-input"
                        [disabled]="loadingSearch"
                      >
                    </div>
                  </div>

                  <!-- Passagers -->
                  <div class="form-group">
                    <label class="form-label">👥 Voyageurs</label>
                    <div class="input-with-icon">
                      <span class="input-icon">👥</span>
                      <select [(ngModel)]="search.passengers" class="glass-select" [disabled]="loadingSearch">
                        <option [value]="1">1 voyageur</option>
                        <option [value]="2">2 voyageurs</option>
                        <option [value]="3">3 voyageurs</option>
                        <option [value]="4">4 voyageurs</option>
                        <option [value]="5">5 voyageurs</option>
                        <option [value]="6">6 voyageurs</option>
                      </select>
                    </div>
                  </div>

                  <!-- Classe -->
                  <div class="form-group">
                    <label class="form-label">💺 Classe</label>
                    <div class="input-with-icon">
                      <span class="input-icon">💎</span>
                      <select [(ngModel)]="search.class" class="glass-select" [disabled]="loadingSearch">
                        <option value="SECOND_CLASS">2nde classe</option>
                        <option value="FIRST_CLASS">1ère classe</option>
                        <option value="BUSINESS">Business</option>
                        <option value="PREMIUM">Premium</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-group full-width">
                    <button 
                      class="cta-button search-btn glow-effect" 
                      (click)="onSearch()"
                      [disabled]="!isSearchValid() || loadingSearch"
                      [class.disabled]="!isSearchValid() || loadingSearch">
                      <span class="btn-content">
                        <span class="btn-icon" *ngIf="!loadingSearch">🔍</span>
                        <span class="btn-icon" *ngIf="loadingSearch">⏳</span>
                        {{ loadingSearch ? 'Recherche en cours...' : 'Rechercher les trains' }}
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" *ngIf="!loadingSearch">
                        <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                      </svg>
                    </button>

                    <div *ngIf="!isSearchValid() && search.from && search.to" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez sélectionner une date de voyage
                    </div>

                    <div *ngIf="!search.from || !search.to" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez sélectionner les gares de départ et d'arrivée
                    </div>

                    <div *ngIf="errorMessage" class="validation-hint error">
                      <span class="hint-icon">❌</span>
                      {{ errorMessage }}
                    </div>

                    <div *ngIf="stations.length === 0 && !loadingStations" class="validation-hint error">
                      <span class="hint-icon">❌</span>
                      Impossible de charger les gares. Vérifiez la connexion au serveur.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Section destinations populaires -->
      <div class="popular-destinations-section" *ngIf="!loadingStations && stations.length > 0">
        <div class="section-header">
          <span class="section-label">DESTINATIONS FRÉQUENTES</span>
          <h2 class="section-title">
            Trajets <span class="title-popular">Populaires</span>
          </h2>
          <p class="section-subtitle">Découvrez nos trajets les plus recherchés</p>
        </div>
        
        <div class="destinations-grid">
          <div class="destination-card-glass" (click)="selectRoute('PAR', 'LYS')">
            <div class="destination-image lyon"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Lyon</h3>
              <p>TGV en 2h</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.8</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚆</span>
                  <span class="stat-value">25+ trains/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 25€</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('PAR', 'MRS')">
            <div class="destination-image marseille"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Marseille</h3>
              <p>TGV en 3h15</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.7</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚆</span>
                  <span class="stat-value">20+ trains/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 35€</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('PAR', 'BOD')">
            <div class="destination-image bordeaux"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Bordeaux</h3>
              <p>TGV en 2h05</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.6</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚆</span>
                  <span class="stat-value">18+ trains/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 30€</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div class="destination-card-glass" (click)="selectRoute('PAR', 'LIL')">
            <div class="destination-image lille"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-france">🇫🇷 France</div>
            <div class="destination-content">
              <h3>Paris → Lille</h3>
              <p>TGV en 1h</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.5</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🚆</span>
                  <span class="stat-value">30+ trains/jour</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>À partir de 20€</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Features -->
      <div class="features-section" *ngIf="!loadingStations">
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon icon-speed">⚡</div>
            <h3>Rapidité Garantie</h3>
            <p>TGV et trains à grande vitesse pour des trajets optimisés</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-comfort">💺</div>
            <h3>Confort Optimal</h3>
            <p>Sièges spacieux et services à bord pour un voyage agréable</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-eco">🌱</div>
            <h3>Voyage Écoresponsable</h3>
            <p>Le train, le mode de transport le plus écologique</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .train-search-container {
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
      background-image: url('https://img.shetu66.com/2024/06/13/171823729328507533.png');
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

    .loading-text {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #94a3b8;
      font-size: 12px;
      margin-top: 5px;
    }

    .loading-spinner {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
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

    .lyon {
      background-image: url('https://images.unsplash.com/photo-1565992441121-4367c2967103?w=400');
    }

    .marseille {
      background-image: url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400');
    }

    .bordeaux {
      background-image: url('https://images.unsplash.com/photo-1596484552836-4d1a3c9b9c0a?w=400');
    }

    .lille {
      background-image: url('https://images.unsplash.com/photo-1620336656466-89e99c52c5a3?w=400');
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

    .icon-speed {
      filter: drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3));
    }

    .icon-comfort {
      filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.3));
    }

    .icon-eco {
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
    }
  `]
})
export class TrainSearchComponent implements OnInit {
  search = {
    from: '',
    to: '',
    departureDate: '',
    passengers: 2,
    class: 'SECOND_CLASS'
  };

  today = new Date().toISOString().split('T')[0];
  stations: Station[] = [];
  loadingStations = false;
  loadingSearch = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private trainService: TrainService
  ) {}

  ngOnInit() {
    this.loadStations();
  }

  loadStations() {
    this.loadingStations = true;
    this.trainService.getAllStations().subscribe({
      next: (stations: Station[]) => {
        this.stations = stations;
        this.loadingStations = false;
        console.log('Stations chargées:', this.stations);
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des gares:', error);
        this.errorMessage = 'Erreur lors du chargement des gares. Veuillez réessayer.';
        this.loadingStations = false;
      }
    });
  }

  onSearch() {
    if (this.isSearchValid()) {
      this.loadingSearch = true;
      
      const searchRequest: SearchRequestDTO = {
        from: this.search.from,
        to: this.search.to,
        passengers: this.search.passengers,
        date: this.search.departureDate
      };

      console.log('Envoi de la recherche:', searchRequest);

      this.trainService.searchTrains(searchRequest).subscribe({
        next: (trains: TrainResponseDTO[]) => {
          this.loadingSearch = false;
          console.log('Trains reçus:', trains);
          
          // Naviguer vers la page des résultats avec les données
          this.router.navigate(['/train-results'], {
            queryParams: {
              from: this.search.from,
              to: this.search.to,
              date: this.search.departureDate,
              passengers: this.search.passengers,
              class: this.search.class
            },
            state: { trains: trains }
          });
        },
        error: (error: any) => {
          console.error('Erreur lors de la recherche:', error);
          this.errorMessage = 'Erreur lors de la recherche des trains. Veuillez réessayer.';
          this.loadingSearch = false;
        }
      });
    }
  }

  selectRoute(from: string, to: string) {
    this.search.from = from;
    this.search.to = to;
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.search.departureDate = tomorrow.toISOString().split('T')[0];
  }

  isSearchValid(): boolean {
    return !!this.search.from && 
           !!this.search.to && 
           !!this.search.departureDate;
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
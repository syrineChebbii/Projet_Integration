import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-hotel-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="hotel-search-container">
      <!-- Header avec effet Glassmorphism -->
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
          <div class="floating-elements">
            <div class="floating-element element-1">🏨</div>
            <div class="floating-element element-2">✈️</div>
            <div class="floating-element element-3">🌴</div>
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
              <a routerLink="/" class="nav-link">
                <span class="nav-icon">🏠</span>
                Accueil
              </a>
              <a routerLink="/login" class="glass-btn primary">
                <span class="btn-icon">🔐</span>
                Se connecter
              </a>
<<<<<<< HEAD
              
=======
>>>>>>> frontend_CRUD
            </div>
          </nav>

          <!-- Hero Section -->
          <div class="hero-section">
            <div class="hero-content">
              <div class="search-context">
                <div class="tag-group">
                  <span class="tag tag-primary">🏨 Hôtels de Luxe</span>
                  <span class="tag tag-secondary">⭐ 4+ Étoiles</span>
                  <span class="tag tag-accent">💎 Premium</span>
                </div>
                <span class="context-label">RECHERCHE HÔTELS EXCLUSIFS</span>
                <h1 class="hero-title">
                  Trouvez l'hôtel
                  <span class="title-gradient">parfait</span>
                  <span class="title-accent">.</span>
                </h1>
                <p class="hero-subtitle">Découvrez les <span class="highlight">meilleurs hôtels</span> aux <span class="highlight">prix exceptionnels</span> dans le monde entier</p>
              </div>
              
              <!-- Search Form -->
              <div class="search-form-glass">
                <div class="form-header">
                  <div class="form-title">
                    <span class="form-icon">🔍</span>
                    Recherche Avancée
                  </div>
                  <div class="form-subtitle">Trouvez l'hôtel idéal en quelques clics</div>
                </div>

                <div class="form-grid">
                  <div class="form-group full-width">
                    <label class="form-label">📍 Destination</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🌍</span>
                      <input 
                        type="text" 
                        [(ngModel)]="search.destination" 
                        placeholder="Ex: Rome, Paris, Londres..."
                        class="glass-input"
                        (keyup.enter)="onSearch()"
                      >
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">📅 Arrivée</label>
                    <div class="input-with-icon">
                      <span class="input-icon">📅</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.checkIn" 
                        [min]="today"
                        class="glass-input"
                      >
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">📅 Départ</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🚪</span>
                      <input 
                        type="date" 
                        [(ngModel)]="search.checkOut" 
                        [min]="search.checkIn || today"
                        class="glass-input"
                        [disabled]="!search.checkIn"
                      >
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">👥 Voyageurs</label>
                    <div class="input-with-icon">
                      <span class="input-icon">👥</span>
                      <select [(ngModel)]="search.guests" class="glass-select">
                        <option value="1">1 voyageur</option>
                        <option value="2" selected>2 voyageurs</option>
                        <option value="3">3 voyageurs</option>
                        <option value="4">4 voyageurs</option>
                        <option value="5">5 voyageurs</option>
                        <option value="6">6+ voyageurs</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-group">
                    <label class="form-label">🚪 Chambres</label>
                    <div class="input-with-icon">
                      <span class="input-icon">🛏️</span>
                      <select [(ngModel)]="search.rooms" class="glass-select">
                        <option value="1" selected>1 chambre</option>
                        <option value="2">2 chambres</option>
                        <option value="3">3 chambres</option>
                        <option value="4">4+ chambres</option>
                      </select>
                    </div>
                  </div>

                  <div class="form-group full-width">
                    <button 
                      class="cta-button search-btn glow-effect" 
                      (click)="onSearch()"
                      [disabled]="!isSearchValid()"
                      [class.disabled]="!isSearchValid()">
                      <span class="btn-content">
                        <span class="btn-icon">🔍</span>
                        Rechercher des hôtels
                      </span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                      </svg>
                    </button>

                    <div *ngIf="!isSearchValid()" class="validation-hint">
                      <span class="hint-icon">⚠️</span>
                      Veuillez remplir la destination et les dates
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
          <span class="section-label">EXPLORER LE MONDE</span>
          <h2 class="section-title">
            Destinations <span class="title-popular">Populaires</span>
          </h2>
          <p class="section-subtitle">Découvrez nos destinations les plus prisées</p>
        </div>
        
        <div class="destinations-grid">
          <div class="destination-card-glass" (click)="selectDestination('Rome')">
            <div class="destination-image rome"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-italy">🇮🇹 Italie</div>
            <div class="destination-content">
              <h3>Rome</h3>
              <p>La ville éternelle</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.8</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🏨</span>
                  <span class="stat-value">120+ hôtels</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Explorer Rome</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                </svg>
              </div>
            </div>
          </div>
          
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
                  <span class="stat-icon">🏨</span>
                  <span class="stat-value">200+ hôtels</span>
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
          
          <div class="destination-card-glass" (click)="selectDestination('Londres')">
            <div class="destination-image london"></div>
            <div class="destination-overlay"></div>
            <div class="destination-badge badge-uk">🇬🇧 Royaume-Uni</div>
            <div class="destination-content">
              <h3>Londres</h3>
              <p>Tradition et modernité</p>
              <div class="destination-stats">
                <div class="stat">
                  <span class="stat-icon">⭐</span>
                  <span class="stat-value">4.7</span>
                </div>
                <div class="stat">
                  <span class="stat-icon">🏨</span>
                  <span class="stat-value">180+ hôtels</span>
                </div>
              </div>
              <div class="destination-cta">
                <span>Visiter Londres</span>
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
                  <span class="stat-icon">🏨</span>
                  <span class="stat-value">250+ hôtels</span>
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
        </div>
      </div>

      <!-- Section Features -->
      <div class="features-section">
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon icon-best-price">💰</div>
            <h3>Meilleur Prix Garanti</h3>
            <p>Trouvez les prix les plus bas ou nous remboursons la différence</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-support">🎯</div>
            <h3>Support 24/7</h3>
            <p>Notre équipe est disponible à tout moment pour vous aider</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon icon-quality">⭐</div>
            <h3>Qualité Vérifiée</h3>
            <p>Tous nos hôtels sont inspectés et notés par des experts</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hotel-search-container {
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
      background-image: url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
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

    .rome {
      background-image: url('https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400');
    }

    .paris {
      background-image: url('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400');
    }

    .london {
      background-image: url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400');
    }

    .newyork {
      background-image: url('https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400');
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

    .badge-italy {
      background: linear-gradient(135deg, rgba(0, 146, 70, 0.3), rgba(206, 43, 55, 0.3));
      border: 1px solid rgba(0, 146, 70, 0.4);
      color: #86efac;
    }

    .badge-france {
      background: linear-gradient(135deg, rgba(0, 85, 164, 0.3), rgba(239, 65, 53, 0.3));
      border: 1px solid rgba(0, 85, 164, 0.4);
      color: #93c5fd;
    }

    .badge-uk {
      background: linear-gradient(135deg, rgba(1, 33, 105, 0.3), rgba(200, 16, 46, 0.3));
      border: 1px solid rgba(1, 33, 105, 0.4);
      color: #a5b4fc;
    }

    .badge-usa {
      background: linear-gradient(135deg, rgba(179, 25, 66, 0.3), rgba(60, 59, 110, 0.3));
      border: 1px solid rgba(179, 25, 66, 0.4);
      color: #fca5a5;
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

    /* Features Section */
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

    .icon-best-price {
      filter: drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3));
    }

    .icon-support {
      filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.3));
    }

    .icon-quality {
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
export class HotelSearchComponent {
  search = {
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    rooms: '1'
  };

  today = new Date().toISOString().split('T')[0];

  constructor(private router: Router) {}

  onSearch() {
    if (this.isSearchValid()) {
      console.log('🔍 Recherche hôtels:', this.search);
      this.router.navigate(['/hotels'], {
        queryParams: this.getSearchParams()
      });
    }
  }

  selectDestination(destination: string) {
    this.search.destination = destination;
    // Définir des dates par défaut (demain pour checkIn, +2 jours pour checkOut)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dayAfterTomorrow = new Date();
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 3);
    
    this.search.checkIn = tomorrow.toISOString().split('T')[0];
    this.search.checkOut = dayAfterTomorrow.toISOString().split('T')[0];
  }

  getSearchParams() {
    return {
      destination: this.search.destination,
      checkIn: this.search.checkIn,
      checkOut: this.search.checkOut,
      guests: this.search.guests,
      rooms: this.search.rooms
    };
  }

  isSearchValid(): boolean {
    return !!this.search.destination && 
           !!this.search.checkIn && 
           !!this.search.checkOut;
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
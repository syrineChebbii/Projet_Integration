import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

interface Hotel {
  id: number;
  name: string;
  address: string;
  city: string;
  country: string;
  rating: number;
  pricePerNight: number;
  imageUrl: string;
  amenities: string[];
  description: string;
  availableRooms: number;
}

@Component({
  selector: 'app-hotel-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="hotel-list-container">
      <!-- Header avec effet Glassmorphism -->
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image" [style.background-image]="'url(' + headerImage + ')'"></div>
          <div class="background-overlay"></div>
        </div>

        <div class="header-content">
          <!-- Navigation transparente -->
          <nav class="glass-nav">
            <div class="nav-brand" (click)="goHome()">
              <div class="brand-logo">✈️</div>
              <span class="brand-text">TravelX</span>
            </div>
            <div class="nav-actions">
              <button class="glass-btn" (click)="goBack()">
                <span class="btn-icon">←</span>
                Retour
              </button>
            </div>
          </nav>

          <!-- Hero Section -->
          <div class="hero-section">
            <div class="hero-content">
              <div class="search-context">
                <span class="context-label">RECHERCHE HÔTELS</span>
                <h1 class="hero-title">
                  {{searchParams.destination}}
                  <span class="title-accent">.</span>
                </h1>
              </div>

              <div class="search-details">
                <div class="detail-cards">
                  <div class="detail-card">
                    <div class="detail-icon">📅</div>
                    <div class="detail-info">
                      <span class="detail-label">Dates</span>
                      <span class="detail-value">{{formatDate(searchParams.checkIn)}} - {{formatDate(searchParams.checkOut)}}</span>
                    </div>
                  </div>
                  <div class="detail-card">
                    <div class="detail-icon">👥</div>
                    <div class="detail-info">
                      <span class="detail-label">Voyageurs</span>
                      <span class="detail-value">{{searchParams.guests}} personne(s)</span>
                    </div>
                  </div>
                  <div class="detail-card">
                    <div class="detail-icon">🚪</div>
                    <div class="detail-info">
                      <span class="detail-label">Chambres</span>
                      <span class="detail-value">{{searchParams.rooms}} chambre(s)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Results Counter -->
            <div class="results-counter">
              <div class="counter-content">
                <span class="counter-number">{{hotels.length}}</span>
                <span class="counter-label">hôtels disponibles</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Floating Filter Bar -->
      <div class="filter-bar">
        <div class="filter-content">
          <div class="filter-main">
            <div class="filter-tabs">
              <button class="filter-tab"
                      *ngFor="let filter of quickFilters"
                      [class.active]="filter.active"
                      (click)="toggleFilter(filter)">
                {{filter.label}}
              </button>
            </div>

            <div class="filter-controls">
              <div class="control-group">
                <label>Trier par</label>
                <select [(ngModel)]="sortBy" (change)="sortHotels()" class="glass-select">
                  <option value="price">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Meilleures notes</option>
                  <option value="name">Ordre alphabétique</option>
                </select>
              </div>

              <div class="view-toggle">
                <button class="view-option" [class.active]="viewMode === 'grid'" (click)="setViewMode('grid')">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                    <rect x="1" y="1" width="6" height="6" rx="1"/>
                    <rect x="10" y="1" width="6" height="6" rx="1"/>
                    <rect x="1" y="10" width="6" height="6" rx="1"/>
                    <rect x="10" y="10" width="6" height="6" rx="1"/>
                  </svg>
                </button>
                <button class="view-option" [class.active]="viewMode === 'list'" (click)="setViewMode('list')">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                    <rect x="1" y="1" width="16" height="2" rx="1"/>
                    <rect x="1" y="8" width="16" height="2" rx="1"/>
                    <rect x="1" y="15" width="16" height="2" rx="1"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <main class="main-content">
        <!-- Loading State -->
        <div *ngIf="isLoading" class="loading-container">
          <div class="loading-content">
            <div class="loading-wave">
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
            </div>
            <h3>Exploration des meilleures options</h3>
            <p>Nous analysons notre collection d'hôtels premium à {{searchParams.destination}}</p>
          </div>
        </div>

        <!-- Hotels Grid -->
        <div *ngIf="!isLoading && hotels.length > 0"
             [class.grid-view]="viewMode === 'grid'"
             [class.list-view]="viewMode === 'list'"
             class="hotels-container">

          <div *ngFor="let hotel of hotels; let i = index" class="hotel-item">
            <!-- Premium Badge -->
            <div class="premium-badge" *ngIf="hotel.rating >= 4.5">
              <span class="badge-star">⭐</span>
              Premium
            </div>

            <!-- Glass Card -->
            <div class="glass-card">
              <!-- Image Section -->
              <div class="card-media">
                <div class="media-container">
                  <img [src]="hotel.imageUrl" [alt]="hotel.name" (error)="handleImageError($event)">
                  <div class="media-overlay">
                    <button class="heart-btn">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 3.5L8.5 2.5C6.5 0.5 3 1 1.5 3.5C0.5 5.5 1 8 3 9.5L10 15L17 9.5C19 8 19.5 5.5 18.5 3.5C17 1 13.5 0.5 11.5 2.5L10 3.5Z"
                              stroke="currentColor" stroke-width="1.5" fill="none"/>
                      </svg>
                    </button>
                    <div class="rating-bubble">
                      <span class="rating-value">{{hotel.rating}}</span>
                      <span class="rating-max">/5</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Content Section -->
              <div class="card-body">
                <div class="card-header">
                  <div class="title-section">
                    <h3 class="hotel-title">{{hotel.name}}</h3>
                    <div class="location">
                      <span class="location-pin">📍</span>
                      {{hotel.city}}
                    </div>
                  </div>
                  <div class="price-section">
                    <div class="price-display">
                      <span class="price-currency">€</span>
                      <span class="price-amount">{{hotel.pricePerNight}}</span>
                    </div>
                    <span class="price-period">par nuit</span>
                  </div>
                </div>

                <p class="hotel-excerpt">{{hotel.description}}</p>

                <!-- Features -->
                <div class="features-grid">
                  <div class="feature-item" *ngFor="let amenity of hotel.amenities?.slice(0, 3) || []">
                    <span class="feature-dot"></span>
                    <span class="feature-text">{{amenity}}</span>
                  </div>
                  <div class="feature-more" *ngIf="(hotel.amenities?.length || 0) > 3">
                    +{{(hotel.amenities?.length || 0) - 3}} autres
                  </div>
                </div>

                <!-- Action Bar -->
                <div class="action-section">
                  <div class="availability-status">
                    <div class="status-indicator" [class.low]="hotel.availableRooms < 3"></div>
                    <span class="status-text">{{hotel.availableRooms}} chambres restantes</span>
                  </div>
                  <button class="cta-button" (click)="viewHotelDetails(hotel.id); $event.stopPropagation()">
                    <span>Réserver</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!isLoading && hotels.length === 0 && !error" class="empty-container">
          <div class="empty-illustration">
            <div class="illustration-circle"></div>
            <div class="illustration-building">🏨</div>
          </div>
          <h3>Aucun hôtel trouvé</h3>
          <p>Aucun hôtel ne correspond à votre recherche pour "{{searchParams.destination}}". Essayez d'autres critères.</p>
          <button class="action-button" (click)="goBack()">Nouvelle recherche</button>
        </div>

        <!-- Error State -->
        <div *ngIf="error" class="error-container">
          <div class="error-illustration">
            <div class="illustration-circle error"></div>
            <div class="illustration-warning">⚠️</div>
          </div>
          <h3>Erreur de connexion</h3>
          <p>{{error}}</p>
          <button class="action-button" (click)="loadHotels()">Réessayer</button>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .hotel-list-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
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
      background-size: cover;
      background-position: center;
      filter: brightness(0.7);
      transition: transform 1s ease;
    }

    .glass-header:hover .background-image {
      transform: scale(1.05);
    }

    .background-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(
        135deg,
        rgba(15, 23, 42, 0.9) 0%,
        rgba(30, 41, 59, 0.7) 50%,
        rgba(15, 23, 42, 0.9) 100%
      );
    }

    .header-content {
      position: relative;
      z-index: 2;
      max-width: 1400px;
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
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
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
    }

    .glass-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    /* Hero Section */
    .hero-section {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 60px;
      align-items: end;
      padding: 60px 0 80px;
    }

    .search-context {
      margin-bottom: 30px;
    }

    .context-label {
      font-size: 14px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1;
      margin: 10px 0 0 0;
      background: linear-gradient(135deg, #f8fafc, #cbd5e1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .title-accent {
      color: #60a5fa;
      -webkit-text-fill-color: #60a5fa;
    }

    .detail-cards {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .detail-card {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 20px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      min-width: 200px;
    }

    .detail-icon {
      font-size: 24px;
      opacity: 0.9;
    }

    .detail-info {
      display: flex;
      flex-direction: column;
    }

    .detail-label {
      font-size: 12px;
      color: #94a3b8;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .detail-value {
      font-size: 14px;
      font-weight: 600;
      margin-top: 4px;
    }

    /* Results Counter */
    .results-counter {
      text-align: center;
    }

    .counter-content {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 30px;
      min-width: 160px;
    }

    .counter-number {
      display: block;
      font-size: 3rem;
      font-weight: 800;
      line-height: 1;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .counter-label {
      font-size: 14px;
      color: #94a3b8;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    /* Filter Bar */
    .filter-bar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .filter-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 20px;
    }

    .filter-main {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 0;
    }

    .filter-tabs {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .filter-tab {
      padding: 10px 20px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 25px;
      color: #94a3b8;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .filter-tab:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }

    .filter-tab.active {
      background: rgba(96, 165, 250, 0.2);
      border-color: rgba(96, 165, 250, 0.4);
      color: #60a5fa;
    }

    .filter-controls {
      display: flex;
      align-items: center;
      gap: 30px;
    }

    .control-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .control-group label {
      font-size: 14px;
      color: #94a3b8;
      font-weight: 500;
    }

    .glass-select {
      padding: 10px 16px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 10px;
      color: white;
      cursor: pointer;
      font-size: 14px;
    }

    .glass-select option {
      background: #1e293b;
      color: white;
    }

    .view-toggle {
      display: flex;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 4px;
    }

    .view-option {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      background: transparent;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      color: #64748b;
      transition: all 0.3s ease;
    }

    .view-option:hover {
      color: white;
    }

    .view-option.active {
      background: rgba(96, 165, 250, 0.2);
      color: #60a5fa;
    }

    /* Main Content */
    .main-content {
      max-width: 1400px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    /* Loading State */
    .loading-container {
      text-align: center;
      padding: 80px 20px;
    }

    .loading-wave {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 30px;
    }

    .wave-bar {
      width: 6px;
      height: 30px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      border-radius: 3px;
      animation: wave 1.2s infinite ease-in-out;
    }

    .wave-bar:nth-child(2) { animation-delay: -1.1s; }
    .wave-bar:nth-child(3) { animation-delay: -1.0s; }
    .wave-bar:nth-child(4) { animation-delay: -0.9s; }
    .wave-bar:nth-child(5) { animation-delay: -0.8s; }

    @keyframes wave {
      0%, 40%, 100% { transform: scaleY(0.6); }
      20% { transform: scaleY(1); }
    }

    .loading-content h3 {
      font-size: 1.5rem;
      margin-bottom: 12px;
      color: #f8fafc;
    }

    .loading-content p {
      color: #94a3b8;
      font-size: 16px;
    }

    /* Hotels Container */
    .hotels-container {
      padding: 20px 0;
    }

    .hotels-container.grid-view {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
      gap: 30px;
    }

    .hotels-container.list-view {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .hotel-item {
      position: relative;
    }

    .premium-badge {
      position: absolute;
      top: 20px;
      left: 20px;
      z-index: 10;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .badge-star {
      font-size: 14px;
    }

    /* Glass Card */
    .glass-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 24px;
      overflow: hidden;
      transition: all 0.4s ease;
      position: relative;
    }

    .glass-card:hover {
      transform: translateY(-8px);
      box-shadow:
        0 20px 40px rgba(0, 0, 0, 0.3),
        0 0 0 1px rgba(255, 255, 255, 0.1);
    }

    .list-view .glass-card {
      display: flex;
    }

    .list-view .card-media {
      flex: 0 0 300px;
    }

    /* Card Media */
    .card-media {
      position: relative;
      height: 260px;
      overflow: hidden;
    }

    .media-container {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .media-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .glass-card:hover .media-container img {
      transform: scale(1.1);
    }

    .media-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.4));
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 20px;
    }

    .heart-btn {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #64748b;
      transition: all 0.3s ease;
    }

    .heart-btn:hover {
      background: white;
      color: #ef4444;
      transform: scale(1.1);
    }

    .rating-bubble {
      background: rgba(255, 255, 255, 0.9);
      padding: 8px 12px;
      border-radius: 20px;
      display: flex;
      align-items: center;
      gap: 4px;
      font-weight: 600;
    }

    .rating-value {
      color: #1e293b;
      font-size: 14px;
    }

    .rating-max {
      color: #64748b;
      font-size: 12px;
    }

    /* Card Body */
    .card-body {
      padding: 30px;
    }

    .list-view .card-body {
      flex: 1;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
    }

    .hotel-title {
      font-size: 1.4rem;
      font-weight: 700;
      color: #f8fafc;
      margin: 0 0 8px 0;
      line-height: 1.3;
    }

    .location {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #94a3b8;
      font-size: 14px;
    }

    .location-pin {
      font-size: 12px;
    }

    .price-section {
      text-align: right;
    }

    .price-display {
      display: flex;
      align-items: baseline;
      gap: 2px;
    }

    .price-currency {
      font-size: 16px;
      color: #94a3b8;
      font-weight: 600;
    }

    .price-amount {
      font-size: 2rem;
      font-weight: 800;
      color: #f8fafc;
      line-height: 1;
    }

    .price-period {
      font-size: 12px;
      color: #94a3b8;
      margin-top: 2px;
    }

    .hotel-excerpt {
      color: #cbd5e1;
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 25px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* Features Grid */
    .features-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 25px;
    }

    .feature-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .feature-dot {
      width: 6px;
      height: 6px;
      background: #60a5fa;
      border-radius: 50%;
    }

    .feature-text {
      font-size: 13px;
      color: #94a3b8;
    }

    .feature-more {
      font-size: 13px;
      color: #60a5fa;
      font-weight: 500;
    }

    /* Action Section */
    .action-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .availability-status {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .status-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
    }

    .status-indicator.low {
      background: #ef4444;
    }

    .status-text {
      font-size: 14px;
      color: #94a3b8;
    }

    .cta-button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }

    /* Empty & Error States */
    .empty-container, .error-container {
      text-align: center;
      padding: 80px 20px;
      max-width: 400px;
      margin: 0 auto;
    }

    .empty-illustration, .error-illustration {
      position: relative;
      margin-bottom: 30px;
    }

    .illustration-circle {
      width: 120px;
      height: 120px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      margin: 0 auto;
    }

    .illustration-circle.error {
      background: rgba(239, 68, 68, 0.1);
    }

    .illustration-building, .illustration-warning {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 40px;
    }

    .empty-container h3, .error-container h3 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 12px;
    }

    .empty-container p, .error-container p {
      color: #94a3b8;
      line-height: 1.6;
      margin-bottom: 25px;
    }

    .action-button {
      padding: 14px 28px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      color: white;
      border: none;
      border-radius: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .action-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .hero-section {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .hero-title {
        font-size: 3rem;
      }

      .hotels-container.grid-view {
        grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
      }
    }

    @media (max-width: 768px) {
      .header-content {
        padding: 0 16px;
      }

      .main-content {
        padding: 20px 16px;
      }

      .glass-nav {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .filter-main {
        flex-direction: column;
        gap: 20px;
        align-items: stretch;
      }

      .filter-tabs {
        justify-content: center;
      }

      .filter-controls {
        justify-content: space-between;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .detail-cards {
        justify-content: center;
      }

      .hotels-container.grid-view {
        grid-template-columns: 1fr;
      }

      .list-view .glass-card {
        flex-direction: column;
      }

      .list-view .card-media {
        flex: none;
        height: 200px;
      }

      .card-header {
        flex-direction: column;
        gap: 15px;
      }

      .price-section {
        text-align: left;
      }

      .action-section {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }

      .cta-button {
        width: 100%;
        justify-content: center;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
      }

      .detail-card {
        min-width: 100%;
      }

      .glass-card {
        border-radius: 16px;
      }

      .card-body {
        padding: 20px;
      }
    }
  `]
})
export class HotelListComponent implements OnInit {
  hotels: Hotel[] = [];
  searchParams: any = {};
  sortBy = 'price';
  isLoading = false;
  error = '';
  viewMode = 'grid';

  headerImage = this.getHeaderImage();

  quickFilters = [
    { label: '⭐ 4+ étoiles', active: false, type: 'rating' },
    { label: '💎 Luxe', active: false, type: 'luxury' },
    { label: '🏊 Piscine', active: false, type: 'amenity' },
    { label: '🅿️ Parking', active: false, type: 'amenity' },
    { label: '🐾 Animaux', active: false, type: 'amenity' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;
      this.headerImage = this.getHeaderImage();
      this.loadHotels();
    });
  }

  getHeaderImage(): string {
    const destination = this.searchParams.destination?.toLowerCase() || 'default';

    const cityImages: {[key: string]: string} = {
      'rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80',
      'londres': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      'default': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
    };

    return cityImages[destination] || cityImages['default'];
  }

  loadHotels() {
    if (!this.searchParams.destination) {
      this.hotels = [];
      return;
    }

    this.isLoading = true;
    this.error = '';
    this.hotels = [];

    const apiUrl = `http://localhost:8081/api/hotels?destination=${encodeURIComponent(this.searchParams.destination)}`;

    this.http.get<Hotel[]>(apiUrl)
      .subscribe({
        next: (hotels) => {
          this.hotels = hotels;
          this.sortHotels();
          this.isLoading = false;
        },
        error: (error: HttpErrorResponse) => {
          this.error = `Erreur ${error.status}: ${error.message}`;
          this.isLoading = false;
          this.hotels = [];
        }
      });
  }

  sortHotels() {
    if (!this.hotels.length) return;

    const hotelsCopy = [...this.hotels];

    switch (this.sortBy) {
      case 'price':
        hotelsCopy.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case 'price-desc':
        hotelsCopy.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case 'rating':
        hotelsCopy.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        hotelsCopy.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    this.hotels = hotelsCopy;
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short'
    });
  }

  toggleFilter(filter: any) {
    filter.active = !filter.active;
  }

  setViewMode(mode: string) {
    this.viewMode = mode;
  }

  handleImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop';
  }

  viewHotelDetails(hotelId: number) {
    // Trouver l'hôtel sélectionné dans la liste
    const selectedHotel = this.hotels.find(h => h.id === hotelId);

    if (!selectedHotel) {
      console.error('Hôtel non trouvé:', hotelId);
      return;
    }

    console.log('Réservation pour l\'hôtel:', selectedHotel.name);

    // Naviguer vers la page de réservation avec toutes les informations
    this.router.navigate(['/reservation'], {
      queryParams: {
        // Paramètres de recherche existants
        destination: this.searchParams.destination || '',
        checkIn: this.searchParams.checkIn || '',
        checkOut: this.searchParams.checkOut || '',
        guests: this.searchParams.guests || 1,
        rooms: this.searchParams.rooms || 1,

        // Informations de l'hôtel sélectionné
        hotelId: hotelId,
        hotelName: selectedHotel.name,
        hotelPrice: selectedHotel.pricePerNight,
        hotelImage: selectedHotel.imageUrl,
        hotelRating: selectedHotel.rating,
        hotelAddress: selectedHotel.address,
        hotelCity: selectedHotel.city,
        hotelCountry: selectedHotel.country,
        hotelAmenities: selectedHotel.amenities?.join(','),
        hotelAvailableRooms: selectedHotel.availableRooms
      }
    });
  }

  goBack() {
    this.router.navigate(['/hotel-search']);
  }

  goHome() {
    this.router.navigate(['/']);
  }
}

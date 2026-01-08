// src/app/components/dashboard/dashboard.component.ts
import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { DashboardService, DashboardStats, RecentBooking, PopularDestination } from '../services/dashboard.service';
import { Subscription } from 'rxjs';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule, FormsModule],
  template: `
    <div class="dashboard-container">
      <!-- Sidebar Navigation -->
      <nav class="sidebar">
        <div class="sidebar-header">
          <div class="logo" (click)="goHome()">
            <span class="logo-icon">🚀</span>
            <div class="logo-text">
              <span class="logo-main">TravelX</span>
              <span class="logo-sub">Pro</span>
            </div>
          </div>
          <button class="sidebar-toggle" (click)="toggleSidebar()">
            <span class="toggle-icon">≡</span>
          </button>
        </div>

        <div class="sidebar-menu">
          <div class="menu-section">
            <div class="section-label">MAIN</div>
            <a class="menu-item active" routerLink="/dashboard">
              <span class="menu-icon">📊</span>
              <span class="menu-text">Dashboard</span>
            </a>
            <a class="menu-item" routerLink="/admin/bookings">
              <span class="menu-icon">📅</span>
              <span class="menu-text">Réservations</span>
              <span class="menu-badge">24</span>
            </a>
            <a class="menu-item" routerLink="/admin/users">
              <span class="menu-icon">👥</span>
              <span class="menu-text">Utilisateurs</span>
            </a>
          </div>

          <div class="menu-section">
            <div class="section-label">SERVICES</div>
            <a class="menu-item" routerLink="/admin/flights">
              <span class="menu-icon">✈️</span>
              <span class="menu-text">Vols</span>
            </a>
            <a class="menu-item" routerLink="/admin/hotels">
              <span class="menu-icon">🏨</span>
              <span class="menu-text">Hôtels</span>
            </a>
            <a class="menu-item" routerLink="/admin/cars">
              <span class="menu-icon">🚗</span>
              <span class="menu-text">Voitures</span>
            </a>
            <a class="menu-item" routerLink="/admin/trains">
              <span class="menu-icon">🚆</span>
              <span class="menu-text">Trains</span>
            </a>
          </div>

          <div class="menu-section">
            <div class="section-label">ANALYTICS</div>
            <a class="menu-item" routerLink="/admin/reports">
              <span class="menu-icon">📈</span>
              <span class="menu-text">Rapports</span>
            </a>
            <a class="menu-item" routerLink="/admin/analytics">
              <span class="menu-icon">📊</span>
              <span class="menu-text">Analytique</span>
            </a>
            <a class="menu-item" routerLink="/admin/export">
              <span class="menu-icon">📤</span>
              <span class="menu-text">Export</span>
            </a>
          </div>
        </div>

        <div class="sidebar-footer">
          <div class="user-profile">
            <div class="user-avatar">
              <div class="avatar-fallback">A</div>
            </div>
            <div class="user-info">
              <div class="user-name">Admin TravelX</div>
              <div class="user-email">admin&#64;travelx.com</div>
            </div>
            <button class="logout-btn" (click)="logout()" title="Déconnexion">
              <span class="logout-icon">🚪</span>
            </button>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="main-content" [class.sidebar-collapsed]="sidebarCollapsed">
        <!-- Top Bar -->
        <div class="top-bar">
          <div class="top-bar-left">
            <div class="page-title">
              <h1>Tableau de Bord</h1>
              <span class="page-subtitle">Vue d'ensemble des performances</span>
            </div>
          </div>

          <div class="top-bar-right">
            <div class="search-box">
              <span class="search-icon">🔍</span>
              <input type="text" placeholder="Rechercher..." class="search-input">
            </div>

            <div class="top-bar-actions">
              <button class="action-btn notification-btn" (click)="toggleNotifications()">
                <span class="action-icon">🔔</span>
                <span *ngIf="unreadNotifications > 0" class="notification-indicator">{{ unreadNotifications }}</span>
              </button>
              <button class="action-btn refresh-btn" (click)="loadDashboardData()" [disabled]="loading">
                <span class="action-icon" [class.spinning]="loading">🔄</span>
              </button>
              <div class="date-time">
                <span class="time">{{ currentTime | date:'HH:mm' }}</span>
                <span class="date">{{ currentDate | date:'dd/MM/yyyy' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Overview Cards -->
        <div class="stats-overview">
          <div class="stat-card primary">
            <div class="stat-header">
              <div class="stat-icon">
                <span>💰</span>
              </div>
              <div class="stat-trend positive">
                <span class="trend-icon">↗</span>
                <span class="trend-value">+12.5%</span>
              </div>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.revenueTotal | currency:'EUR':'symbol':'1.0-0' }}</div>
              <div class="stat-label">Revenu Total</div>
            </div>
            <div class="stat-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 85%"></div>
              </div>
              <span class="progress-text">85% de l'objectif</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon">
                <span>📊</span>
              </div>
              <div class="stat-trend positive">
                <span class="trend-icon">↗</span>
                <span class="trend-value">+8.2%</span>
              </div>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.totalBookings | number }}</div>
              <div class="stat-label">Réservations</div>
            </div>
            <div class="stat-detail">
              <div class="detail-item">
                <span class="detail-label">Confirmées</span>
                <span class="detail-value">{{ confirmedBookings }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">En attente</span>
                <span class="detail-value">{{ pendingBookings }}</span>
              </div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon">
                <span>👥</span>
              </div>
              <div class="stat-trend positive">
                <span class="trend-icon">↗</span>
                <span class="trend-value">+15.3%</span>
              </div>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stats.totalUsers | number }}</div>
              <div class="stat-label">Utilisateurs</div>
            </div>
            <div class="stat-growth">
              <span class="growth-text">+245 nouveaux ce mois</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-header">
              <div class="stat-icon">
                <span>⭐</span>
              </div>
              <div class="stat-trend positive">
                <span class="trend-icon">↗</span>
                <span class="trend-value">+2.1%</span>
              </div>
            </div>
            <div class="stat-content">
              <div class="stat-value">4.8</div>
              <div class="stat-label">Satisfaction</div>
            </div>
            <div class="rating-stars">
              <span class="star filled">★</span>
              <span class="star filled">★</span>
              <span class="star filled">★</span>
              <span class="star filled">★</span>
              <span class="star">★</span>
            </div>
          </div>
        </div>
        <!-- Quick Management Actions -->
        <div class="quick-management">
          <div class="section-header">
            <h2>Gestion Rapide</h2>
            <p>Accès rapide aux fonctions d'administration</p>
          </div>

          <div class="management-grid">
            <!-- Gestion des Vols -->
            <div class="management-card" (click)="navigateTo('admin/flights')">
              <div class="management-icon flight">
                <i class="fas fa-plane"></i>
              </div>
              <div class="management-content">
                <h4>Gestion des Vols</h4>
                <p>Créer, modifier, supprimer et lister tous les vols</p>
              </div>
              <div class="management-action">
                <span class="action-text">Accéder →</span>
              </div>
            </div>

            <!-- Gestion des Utilisateurs -->
            <div class="management-card" (click)="navigateTo('admin/users')">
              <div class="management-icon user">
                <i class="fas fa-users"></i>
              </div>
              <div class="management-content">
                <h4>Gestion des Utilisateurs</h4>
                <p>Gérer les comptes utilisateurs, rôles et permissions</p>
              </div>
              <div class="management-action">
                <span class="action-text">Accéder →</span>
              </div>
            </div>

            <!-- Créer un Nouveau Vol -->


            <!-- Gestion des Circuits -->
            <div class="management-card" (click)="navigateTo('admin/circuits')">
              <div class="management-icon circuit">
                <i class="fas fa-map-marked-alt"></i>
              </div>
              <div class="management-content">
                <h4>Gestion des Circuits</h4>
                <p>Gérer les circuits touristiques</p>
              </div>
              <div class="management-action">
                <span class="action-text">Accéder →</span>
              </div>
            </div>

            <!-- Créer un Nouveau Circuit -->


            <!-- Gestion des Hôtels -->
            <div class="management-card" (click)="navigateTo('admin/hotels')">
              <div class="management-icon hotel">
                <i class="fas fa-hotel"></i>
              </div>
              <div class="management-content">
                <h4>Gestion des Hôtels</h4>
                <p>Gérer tous les hôtels disponibles</p>
              </div>
              <div class="management-action">
                <span class="action-text">Accéder →</span>
              </div>
            </div>



            <!-- Créer un Utilisateur -->

          </div>
        </div>
        <!-- Main Charts Section -->
        <div class="main-charts">
          <!-- Revenue Chart -->
          <div class="chart-card large">
            <div class="chart-header">
              <div class="chart-title">
                <h3>Performance des Revenus</h3>
                <p>Évolution mensuelle du chiffre d'affaires</p>
              </div>
              <div class="chart-controls">
                <select [(ngModel)]="selectedPeriod" (change)="updateRevenueChart()" class="chart-select">
                  <option value="month">Ce mois</option>
                  <option value="quarter">Ce trimestre</option>
                  <option value="year">Cette année</option>
                </select>
                <button class="chart-action-btn" (click)="exportChart('revenue')">
                  <span>📥</span>
                </button>
              </div>
            </div>
            <div class="chart-container">
              <canvas #revenueChartCanvas></canvas>
            </div>
            <div class="chart-footer">
              <div class="chart-summary">
                <div class="summary-item">
                  <span class="summary-label">Moyenne mensuelle</span>
                  <span class="summary-value">{{ getMonthlyAverage() | currency:'EUR':'symbol':'1.0-0' }}</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">Croissance YTD</span>
                  <span class="summary-value positive">+18.2%</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">Objectif annuel</span>
                  <span class="summary-value">{{ revenueTarget | currency:'EUR':'symbol':'1.0-0' }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Booking Distribution -->
          <div class="chart-card">
            <div class="chart-header">
              <div class="chart-title">
                <h3>Distribution des Réservations</h3>
                <p>Par type de service</p>
              </div>
              <div class="chart-legend">
                <div class="legend-item">
                  <span class="legend-dot flight"></span>
                  <span class="legend-text">Vols</span>
                </div>
                <div class="legend-item">
                  <span class="legend-dot hotel"></span>
                  <span class="legend-text">Hôtels</span>
                </div>
                <div class="legend-item">
                  <span class="legend-dot car"></span>
                  <span class="legend-text">Voitures</span>
                </div>
              </div>
            </div>
            <div class="chart-container">
              <canvas #bookingDistributionChart></canvas>
            </div>
            <div class="chart-metrics">
              <div class="metric">
                <span class="metric-value">{{ stats.totalFlights }}</span>
                <span class="metric-label">Vols réservés</span>
              </div>
              <div class="metric">
                <span class="metric-value">{{ stats.totalHotels }}</span>
                <span class="metric-label">Nuits hôtel</span>
              </div>
              <div class="metric">
                <span class="metric-value">{{ stats.totalCars }}</span>
                <span class="metric-label">Locations voiture</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity & Top Destinations -->
        <div class="activity-section">
          <!-- Recent Bookings -->
          <div class="activity-card">
            <div class="activity-header">
              <h3>Activité Récente</h3>
              <a routerLink="/admin/bookings" class="view-all">Voir tout →</a>
            </div>
            <div class="activity-list">
              <div *ngFor="let activity of recentActivities" class="activity-item">
                <div class="activity-icon" [ngClass]="activity.type">
                  <span>{{ getActivityIcon(activity.type) }}</span>
                </div>
                <div class="activity-content">
                  <div class="activity-title">{{ activity.title }}</div>
                  <div class="activity-meta">
                    <span class="activity-time">{{ activity.time }}</span>
                    <span class="activity-user">{{ activity.user }}</span>
                  </div>
                </div>
                <div class="activity-amount" *ngIf="activity.amount">
                  {{ activity.amount | currency:'EUR':'symbol' }}
                </div>
              </div>
            </div>
          </div>

          <!-- Top Destinations -->
          <div class="destinations-card">
            <div class="destinations-header">
              <h3>Destinations Top</h3>
              <div class="view-toggle">
                <button class="view-btn" [class.active]="!showMap" (click)="showMap = false">Liste</button>
                <button class="view-btn" [class.active]="showMap" (click)="showMap = true">Carte</button>
              </div>
            </div>

            <div *ngIf="!showMap" class="destinations-list">
              <div *ngFor="let destination of popularDestinations; let i = index" class="destination-item">
                <div class="destination-rank">
                  <span class="rank-number">#{{ i + 1 }}</span>
                  <span class="rank-trend" [class.up]="destination.trend === 'up'" [class.down]="destination.trend === 'down'">
                    {{ destination.trend === 'up' ? '↗' : '↘' }}
                  </span>
                </div>
                <div class="destination-info">
                  <div class="destination-name">{{ destination.city }}</div>
                  <div class="destination-country">{{ destination.country }}</div>
                  <div class="destination-stats">
                    <span class="stat">{{ destination.bookingsCount }} réservations</span>
                    <span class="stat">{{ destination.averageRating }}/5</span>
                  </div>
                </div>
                <div class="destination-growth">
                  <span class="growth-rate">+{{ destination.growthRate }}%</span>
                </div>
              </div>
            </div>

            <div *ngIf="showMap" class="destinations-map">
              <div class="map-container">
                <div class="map-point" *ngFor="let point of mapPoints"
                     [style.left]="point.x + '%'"
                     [style.top]="point.y + '%'">
                  <div class="point-marker" [style.--point-size]="point.size"></div>
                  <div class="point-label">{{ point.label }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Performance Metrics -->
        <div class="metrics-section">
          <!-- Occupancy Rate -->
          <div class="metric-card">
            <div class="metric-header">
              <h3>Taux d'Occupation</h3>
              <span class="metric-period">Ce mois</span>
            </div>
            <div class="metric-content">
              <div class="occupancy-gauge">
                <div class="gauge-circle">
                  <div class="gauge-fill" [style.transform]="'rotate(' + (occupancyRate * 1.8) + 'deg)'"></div>
                  <div class="gauge-center">
                    <span class="gauge-value">{{ occupancyRate }}%</span>
                  </div>
                </div>
                <div class="occupancy-stats">
                  <div class="stat">
                    <span class="stat-label">Hôtels</span>
                    <span class="stat-value">{{ hotelOccupancy }}%</span>
                  </div>
                  <div class="stat">
                    <span class="stat-label">Vols</span>
                    <span class="stat-value">{{ flightOccupancy }}%</span>
                  </div>
                  <div class="stat">
                    <span class="stat-label">Trains</span>
                    <span class="stat-value">{{ trainOccupancy }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Service Performance -->
          <div class="metric-card">
            <div class="metric-header">
              <h3>Performance des Services</h3>
              <span class="metric-period">Derniers 30 jours</span>
            </div>
            <div class="metric-content">
              <div class="service-metrics">
                <div *ngFor="let service of serviceMetrics" class="service-metric">
                  <div class="service-info">
                    <div class="service-icon" [ngClass]="service.type">
                      <span>{{ getServiceIcon(service.type) }}</span>
                    </div>
                    <div class="service-details">
                      <div class="service-name">{{ service.name }}</div>
                      <div class="service-stats">{{ service.bookings }} réservations</div>
                    </div>
                  </div>
                  <div class="service-growth" [class.positive]="service.growth > 0" [class.negative]="service.growth < 0">
                    <span class="growth-value">{{ service.growth > 0 ? '+' : '' }}{{ service.growth }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="metric-card">
            <div class="metric-header">
              <h3>Statistiques Rapides</h3>
              <button class="refresh-small" (click)="refreshQuickStats()" [disabled]="loading">
                <span [class.spinning]="loading">🔄</span>
              </button>
            </div>
            <div class="metric-content">
              <div class="quick-stats">
                <div class="quick-stat">
                  <div class="stat-icon">
                    <span>⏱️</span>
                  </div>
                  <div class="stat-details">
                    <div class="stat-value">{{ avgResponseTime }} min</div>
                    <div class="stat-label">Temps réponse moyen</div>
                  </div>
                </div>
                <div class="quick-stat">
                  <div class="stat-icon">
                    <span>📱</span>
                  </div>
                  <div class="stat-details">
                    <div class="stat-value">{{ mobileBookingsPercentage }}%</div>
                    <div class="stat-label">Réservations mobile</div>
                  </div>
                </div>
                <div class="quick-stat">
                  <div class="stat-icon">
                    <span>🔄</span>
                  </div>
                  <div class="stat-details">
                    <div class="stat-value">{{ repeatCustomers }}%</div>
                    <div class="stat-label">Clients fidèles</div>
                  </div>
                </div>
                <div class="quick-stat">
                  <div class="stat-icon">
                    <span>💬</span>
                  </div>
                  <div class="stat-details">
                    <div class="stat-value">{{ satisfactionRate }}%</div>
                    <div class="stat-label">Satisfaction clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Notifications Panel -->
      <div class="notifications-panel" [class.show]="showNotifications">
        <div class="notifications-header">
          <h3>Notifications</h3>
          <button class="close-btn" (click)="closeNotifications()">×</button>
        </div>
        <div class="notifications-list">
          <div *ngFor="let notification of notifications" class="notification-item">
            <div class="notification-icon" [ngClass]="notification.type">
              <span>{{ notification.icon }}</span>
            </div>
            <div class="notification-content">
              <div class="notification-title">{{ notification.title }}</div>
              <div class="notification-message">{{ notification.message }}</div>
              <div class="notification-time">{{ notification.time }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }

    .dashboard-container {
      display: flex;
      height: 100%;
      background: #0f172a;
      color: #e2e8f0;
    }

    /* Sidebar */
    .sidebar {
      width: 280px;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      border-right: 1px solid #334155;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
      z-index: 100;
      position: relative;
    }

    .sidebar-header {
      padding: 1.5rem;
      border-bottom: 1px solid #334155;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
    }

    .logo-icon {
      font-size: 1.75rem;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .logo-text {
      display: flex;
      flex-direction: column;
    }

    .logo-main {
      font-size: 1.25rem;
      font-weight: 800;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .logo-sub {
      font-size: 0.75rem;
      color: #94a3b8;
      font-weight: 600;
      letter-spacing: 1px;
    }

    .sidebar-toggle {
      background: transparent;
      border: 1px solid #475569;
      color: #cbd5e1;
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .sidebar-toggle:hover {
      background: rgba(255, 255, 255, 0.05);
      border-color: #60a5fa;
    }

    .sidebar-menu {
      flex: 1;
      padding: 1.5rem 0;
      overflow-y: auto;
    }

    .menu-section {
      margin-bottom: 2rem;
      padding: 0 1.5rem;
    }

    .section-label {
      font-size: 0.75rem;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 1rem;
      font-weight: 600;
    }

    .menu-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      color: #cbd5e1;
      text-decoration: none;
      border-radius: 8px;
      margin-bottom: 0.5rem;
      transition: all 0.3s ease;
      position: relative;
    }

    .menu-item:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #ffffff;
    }

    .menu-item.active {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
      border-left: 3px solid #60a5fa;
    }

    .menu-icon {
      font-size: 1.125rem;
      width: 24px;
      text-align: center;
    }

    .menu-text {
      flex: 1;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .menu-badge {
      background: #ef4444;
      color: white;
      font-size: 0.75rem;
      padding: 0.125rem 0.5rem;
      border-radius: 10px;
      font-weight: 600;
    }

    .sidebar-footer {
      padding: 1.5rem;
      border-top: 1px solid #334155;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #60a5fa, #a78bfa);
      overflow: hidden;
    }

    .avatar-fallback {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 1rem;
    }

    .user-info {
      flex: 1;
    }

    .user-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: #ffffff;
    }

    .user-email {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .logout-btn {
      background: transparent;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 6px;
      transition: all 0.3s ease;
    }

    .logout-btn:hover {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    /* Main Content */
    .main-content {
      flex: 1;
      overflow-y: auto;
      padding: 2rem;
      transition: all 0.3s ease;
    }

    .main-content.sidebar-collapsed {
      margin-left: -280px;
    }

    /* Top Bar */
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #334155;
    }

    .page-title h1 {
      font-size: 1.75rem;
      font-weight: 700;
      margin: 0 0 0.25rem 0;
      color: #ffffff;
    }

    .page-subtitle {
      font-size: 0.875rem;
      color: #94a3b8;
    }

    .top-bar-right {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .search-box {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid #475569;
      border-radius: 10px;
      padding: 0.5rem 1rem;
      min-width: 300px;
    }

    .search-icon {
      color: #94a3b8;
      margin-right: 0.5rem;
    }

    .search-input {
      background: transparent;
      border: none;
      color: #ffffff;
      font-size: 0.875rem;
      width: 100%;
      outline: none;
    }

    .search-input::placeholder {
      color: #64748b;
    }

    .top-bar-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .action-btn {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid #475569;
      color: #cbd5e1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: all 0.3s ease;
    }

    .action-btn:hover {
      background: rgba(96, 165, 250, 0.1);
      border-color: #60a5fa;
      color: #60a5fa;
    }

    .action-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .notification-indicator {
      position: absolute;
      top: -5px;
      right: -5px;
      background: #ef4444;
      color: white;
      font-size: 0.75rem;
      padding: 0.125rem 0.375rem;
      border-radius: 50%;
      font-weight: 600;
    }

    .date-time {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      min-width: 100px;
    }

    .time {
      font-size: 1.125rem;
      font-weight: 600;
      color: #ffffff;
    }

    .date {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    /* Stats Overview */
    .stats-overview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 1.5rem;
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      border-color: #60a5fa;
      box-shadow: 0 10px 30px rgba(96, 165, 250, 0.1);
    }

    .stat-card.primary {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.15), rgba(167, 139, 250, 0.05));
      border-color: rgba(96, 165, 250, 0.3);
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .stat-card.primary .stat-icon {
      background: rgba(96, 165, 250, 0.2);
      color: #60a5fa;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .stat-trend.positive {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .stat-trend.negative {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    .stat-content {
      margin-bottom: 1rem;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 0.25rem;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #94a3b8;
    }

    .stat-progress {
      margin-top: 1rem;
    }

    .progress-bar {
      height: 6px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 3px;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #60a5fa, #a78bfa);
      border-radius: 3px;
    }

    .progress-text {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .stat-detail {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 1rem;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
    }

    .detail-label {
      font-size: 0.75rem;
      color: #64748b;
      margin-bottom: 0.125rem;
    }

    .detail-value {
      font-size: 0.875rem;
      font-weight: 600;
      color: #ffffff;
    }

    .stat-growth {
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid #334155;
    }

    .growth-text {
      font-size: 0.75rem;
      color: #10b981;
    }

    .rating-stars {
      display: flex;
      gap: 0.125rem;
      margin-top: 0.5rem;
    }

    .star {
      color: #475569;
      font-size: 0.875rem;
    }

    .star.filled {
      color: #fbbf24;
    }

    /* Main Charts */
    .main-charts {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    @media (max-width: 1200px) {
      .main-charts {
        grid-template-columns: 1fr;
      }
    }

    .chart-card {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
      border: 1px solid #334155;
      border-radius: 16px;
      backdrop-filter: blur(10px);
      overflow: hidden;
    }

    .chart-card.large {
      grid-column: span 1;
    }

    .chart-header {
      padding: 1.5rem 1.5rem 1rem;
      border-bottom: 1px solid #334155;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .chart-title h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0 0 0.25rem 0;
    }

    .chart-title p {
      font-size: 0.875rem;
      color: #94a3b8;
      margin: 0;
    }

    .chart-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .chart-select {
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid #475569;
      border-radius: 8px;
      color: #ffffff;
      font-size: 0.875rem;
      cursor: pointer;
      min-width: 120px;
    }

    .chart-action-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid #475569;
      color: #cbd5e1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .chart-action-btn:hover {
      background: rgba(96, 165, 250, 0.1);
      border-color: #60a5fa;
      color: #60a5fa;
    }

    .chart-container {
      height: 300px;
      padding: 1rem 1.5rem;
      position: relative;
    }

    .chart-footer {
      padding: 1rem 1.5rem 1.5rem;
      border-top: 1px solid #334155;
    }

    .chart-summary {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }

    .summary-item {
      display: flex;
      flex-direction: column;
    }

    .summary-label {
      font-size: 0.75rem;
      color: #94a3b8;
      margin-bottom: 0.25rem;
    }

    .summary-value {
      font-size: 1rem;
      font-weight: 600;
      color: #ffffff;
    }

    .summary-value.positive {
      color: #10b981;
    }

    .chart-legend {
      display: flex;
      gap: 1rem;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .legend-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }

    .legend-dot.flight {
      background: #60a5fa;
    }

    .legend-dot.hotel {
      background: #a78bfa;
    }

    .legend-dot.car {
      background: #10b981;
    }

    .legend-text {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .chart-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      padding: 1rem 1.5rem 1.5rem;
      border-top: 1px solid #334155;
    }

    .metric {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .metric-value {
      font-size: 1.25rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .metric-label {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    /* Activity Section */
    .activity-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    @media (max-width: 1200px) {
      .activity-section {
        grid-template-columns: 1fr;
      }
    }

    .activity-card, .destinations-card {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
      border: 1px solid #334155;
      border-radius: 16px;
      backdrop-filter: blur(10px);
      overflow: hidden;
    }

    .activity-header, .destinations-header {
      padding: 1.5rem;
      border-bottom: 1px solid #334155;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .activity-header h3, .destinations-header h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0;
    }

    .view-all {
      color: #60a5fa;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .view-all:hover {
      color: #a78bfa;
    }

    .activity-list {
      padding: 0;
    }

    .activity-item {
      display: flex;
      align-items: center;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #334155;
      transition: all 0.3s ease;
    }

    .activity-item:hover {
      background: rgba(255, 255, 255, 0.02);
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      margin-right: 1rem;
      flex-shrink: 0;
    }

    .activity-icon.flight {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .activity-icon.hotel {
      background: rgba(167, 139, 250, 0.1);
      color: #a78bfa;
    }

    .activity-icon.car {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .activity-icon.train {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .activity-content {
      flex: 1;
      min-width: 0;
    }

    .activity-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: #ffffff;
      margin-bottom: 0.25rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .activity-meta {
      display: flex;
      gap: 1rem;
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .activity-amount {
      font-weight: 600;
      color: #10b981;
      font-size: 0.875rem;
    }

    /* Destinations */
    .view-toggle {
      display: flex;
      gap: 0.25rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      padding: 0.25rem;
    }

    .view-btn {
      padding: 0.375rem 0.75rem;
      background: transparent;
      border: none;
      border-radius: 6px;
      color: #94a3b8;
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .view-btn.active {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .destinations-list {
      padding: 0;
    }

    .destination-item {
      display: flex;
      align-items: center;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #334155;
      transition: all 0.3s ease;
    }

    .destination-item:hover {
      background: rgba(255, 255, 255, 0.02);
    }

    .destination-item:last-child {
      border-bottom: none;
    }

    .destination-rank {
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 1rem;
      min-width: 40px;
    }

    .rank-number {
      font-size: 1.125rem;
      font-weight: 700;
      color: #60a5fa;
      margin-bottom: 0.125rem;
    }

    .rank-trend {
      font-size: 0.75rem;
      font-weight: 600;
    }

    .rank-trend.up {
      color: #10b981;
    }

    .rank-trend.down {
      color: #ef4444;
    }

    .destination-info {
      flex: 1;
      min-width: 0;
    }

    .destination-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 0.125rem;
    }

    .destination-country {
      font-size: 0.75rem;
      color: #94a3b8;
      margin-bottom: 0.5rem;
    }

    .destination-stats {
      display: flex;
      gap: 1rem;
      font-size: 0.75rem;
      color: #64748b;
    }

    .destination-growth {
      min-width: 60px;
      text-align: right;
    }

    .growth-rate {
      font-size: 0.875rem;
      font-weight: 600;
      color: #10b981;
    }

    .destinations-map {
      height: 300px;
      position: relative;
      padding: 1.5rem;
    }

    .map-container {
      position: relative;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #1e293b, #0f172a);
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #475569;
    }

    .map-point {
      position: absolute;
      transform: translate(-50%, -50%);
    }

    .point-marker {
      width: calc(var(--point-size, 20) * 1px);
      height: calc(var(--point-size, 20) * 1px);
      background: #60a5fa;
      border-radius: 50%;
      box-shadow: 0 0 20px rgba(96, 165, 250, 0.5);
      position: relative;
    }

    .point-label {
      position: absolute;
      top: -25px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(30, 41, 59, 0.9);
      color: white;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
      white-space: nowrap;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .map-point:hover .point-label {
      opacity: 1;
    }

    /* Metrics Section */
    .metrics-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .metric-card {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
      border: 1px solid #334155;
      border-radius: 16px;
      backdrop-filter: blur(10px);
      overflow: hidden;
    }

    .metric-header {
      padding: 1.5rem;
      border-bottom: 1px solid #334155;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .metric-header h3 {
      font-size: 1.125rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0;
    }

    .metric-period {
      font-size: 0.75rem;
      color: #94a3b8;
      font-weight: 500;
    }

    .metric-content {
      padding: 1.5rem;
    }

    .occupancy-gauge {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .gauge-circle {
      position: relative;
      width: 120px;
      height: 120px;
      flex-shrink: 0;
    }

    .gauge-circle::before {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      border: 10px solid #334155;
      border-radius: 50%;
    }

    .gauge-fill {
      position: absolute;
      width: 100%;
      height: 100%;
      border: 10px solid #10b981;
      border-radius: 50%;
      clip-path: polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%, 50% 0%);
      transform: rotate(0deg);
      transform-origin: center;
      transition: transform 1s ease;
    }

    .gauge-center {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .gauge-value {
      font-size: 1.75rem;
      font-weight: 700;
      color: #10b981;
    }

    .occupancy-stats {
      flex: 1;
    }

    .stat {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 0;
      border-bottom: 1px solid #334155;
    }

    .stat:last-child {
      border-bottom: none;
    }

    .stat-label {
      font-size: 0.875rem;
      color: #94a3b8;
    }

    .stat-value {
      font-size: 1rem;
      font-weight: 600;
      color: #ffffff;
    }

    .service-metrics {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .service-metric {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem;
      background: rgba(255, 255, 255, 0.02);
      border-radius: 10px;
    }

    .service-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .service-icon {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
    }

    .service-icon.flight {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .service-icon.hotel {
      background: rgba(167, 139, 250, 0.1);
      color: #a78bfa;
    }

    .service-icon.car {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .service-icon.train {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .service-details {
      display: flex;
      flex-direction: column;
    }

    .service-name {
      font-size: 0.875rem;
      font-weight: 500;
      color: #ffffff;
    }

    .service-stats {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .service-growth {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .service-growth.positive {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .service-growth.negative {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    .quick-stats {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .quick-stat {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.02);
      border-radius: 10px;
      transition: all 0.3s ease;
    }

    .quick-stat:hover {
      background: rgba(255, 255, 255, 0.05);
      transform: translateY(-2px);
    }

    .stat-icon {
      width: 40px;
      height: 40px;
      background: rgba(96, 165, 250, 0.1);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #60a5fa;
      font-size: 1.25rem;
    }

    .stat-details {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 1.125rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.125rem;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #94a3b8;
    }

    .refresh-small {
      background: transparent;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 6px;
      transition: all 0.3s ease;
    }

    .refresh-small:hover {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    /* Notifications Panel */
    .notifications-panel {
      position: fixed;
      top: 0;
      right: -400px;
      bottom: 0;
      width: 400px;
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      border-left: 1px solid #334155;
      z-index: 1000;
      transition: right 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .notifications-panel.show {
      right: 0;
    }

    .notifications-header {
      padding: 1.5rem;
      border-bottom: 1px solid #334155;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .notifications-header h3 {
      font-size: 1.25rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0;
    }

    .close-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
      border: none;
      color: #94a3b8;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      transition: all 0.3s ease;
    }

    .close-btn:hover {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    .notifications-list {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
    }

    .notification-item {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: rgba(255, 255, 255, 0.02);
      border-radius: 10px;
      margin-bottom: 0.5rem;
      transition: all 0.3s ease;
    }

    .notification-item:hover {
      background: rgba(255, 255, 255, 0.05);
    }

    .notification-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      flex-shrink: 0;
    }

    .notification-icon.info {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .notification-icon.warning {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .notification-icon.success {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .notification-content {
      flex: 1;
      min-width: 0;
    }

    .notification-title {
      font-size: 0.875rem;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .notification-message {
      font-size: 0.75rem;
      color: #94a3b8;
      margin-bottom: 0.5rem;
      line-height: 1.4;
    }

    .notification-time {
      font-size: 0.75rem;
      color: #64748b;
    }

    /* Animations */
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .spinning {
      animation: spin 1s linear infinite;
    }

    /* Responsive Design */
    @media (max-width: 1400px) {
      .sidebar {
        width: 240px;
      }

      .main-content.sidebar-collapsed {
        margin-left: -240px;
      }
    }

    @media (max-width: 1200px) {
      .stats-overview {
        grid-template-columns: repeat(2, 1fr);
      }

      .metrics-section {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 992px) {
      .sidebar {
        position: fixed;
        left: -280px;
        height: 100%;
      }

      .sidebar.show {
        left: 0;
      }

      .main-content {
        margin-left: 0 !important;
        padding: 1.5rem;
      }

      .stats-overview {
        grid-template-columns: 1fr;
      }

      .main-charts, .activity-section {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .main-content {
        padding: 1rem;
      }

      .top-bar {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }

      .top-bar-right {
        width: 100%;
        justify-content: space-between;
      }

      .search-box {
        min-width: auto;
        flex: 1;
      }

      .chart-summary {
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      .quick-stats {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 576px) {
      .top-bar-right {
        flex-direction: column;
        gap: 1rem;
      }

      .top-bar-actions {
        width: 100%;
        justify-content: space-between;
      }

      .notifications-panel {
        width: 100%;
        right: -100%;
      }
    }

    /* Scrollbar Styling */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb {
      background: #475569;
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background: #64748b;
    }
    /* Quick Management Section */
    .quick-management {
      background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.8));
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      backdrop-filter: blur(10px);
    }

    .section-header {
      margin-bottom: 1.5rem;
    }

    .section-header h2 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #ffffff;
      margin: 0 0 0.25rem 0;
    }

    .section-header p {
      font-size: 0.875rem;
      color: #94a3b8;
      margin: 0;
    }

    .management-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1rem;
    }

    @media (max-width: 1400px) {
      .management-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      }
    }

    @media (max-width: 1200px) {
      .management-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .management-grid {
        grid-template-columns: 1fr;
      }
    }

    .management-card {
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid #475569;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .management-card:hover {
      background: rgba(96, 165, 250, 0.05);
      border-color: #60a5fa;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.1);
    }

    .management-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #60a5fa, #a78bfa);
      transform: translateX(-100%);
      transition: transform 0.3s ease;
    }

    .management-card:hover::before {
      transform: translateX(0);
    }

    .management-icon {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .management-icon.flight {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .management-icon.user {
      background: rgba(139, 92, 246, 0.1);
      color: #8b5cf6;
    }

    .management-icon.add {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .management-icon.circuit {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .management-icon.hotel {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }

    .management-icon.user-add {
      background: rgba(14, 165, 233, 0.1);
      color: #0ea5e9;
    }

    .management-content {
      flex: 1;
      min-width: 0;
    }

    .management-content h4 {
      font-size: 1rem;
      font-weight: 600;
      color: #ffffff;
      margin: 0 0 0.25rem 0;
    }

    .management-content p {
      font-size: 0.75rem;
      color: #94a3b8;
      margin: 0;
      line-height: 1.4;
    }

    .management-action {
      opacity: 0;
      transform: translateX(10px);
      transition: all 0.3s ease;
    }

    .management-card:hover .management-action {
      opacity: 1;
      transform: translateX(0);
    }

    .action-text {
      color: #60a5fa;
      font-size: 0.875rem;
      font-weight: 500;
      white-space: nowrap;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('revenueChartCanvas') revenueChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('bookingDistributionChart') bookingDistributionChart!: ElementRef<HTMLCanvasElement>;

  currentDate = new Date();
  currentTime = new Date();
  loading = true;
  error: string | null = null;

  // UI State
  sidebarCollapsed = false;
  showNotifications = false;
  showMap = false;
  selectedPeriod = 'month';

  // Data
  stats: DashboardStats = {
    totalFlights: 0,
    totalHotels: 0,
    totalCars: 0,
    totalTrains: 0,
    totalUsers: 0,
    totalBookings: 0,
    revenueTotal: 0,
    occupancyRate: 0
  };

  recentBookings: RecentBooking[] = [];
  popularDestinations: PopularDestination[] = [];

  // Calculated stats
  revenueTarget = 1000000;
  revenueGrowth = 18.2;
  occupancyRate = 0;
  hotelOccupancy = 0;
  flightOccupancy = 0;
  trainOccupancy = 0;
  confirmedBookings = 0;
  pendingBookings = 0;
  cancelledBookings = 0;

  avgResponseTime = 15;
  mobileBookingsPercentage = 65;
  repeatCustomers = 42;
  satisfactionRate = 92;

  unreadNotifications = 3;

  // Charts
  private revenueChart!: Chart;
  private bookingDistributionChartInstance!: Chart;
  private subscriptions: Subscription[] = [];
  private timeInterval: any;

  // Sample data
  recentActivities = [
    { type: 'flight', title: 'Nouvelle réservation Paris - Tokyo', user: 'Jean Dupont', time: '10 min', amount: 1250 },
    { type: 'hotel', title: 'Check-in Hôtel Plaza Athénée', user: 'Marie Martin', time: '45 min', amount: 850 },
    { type: 'car', title: 'Location voiture premium', user: 'Pierre Dubois', time: '1h', amount: 320 },
    { type: 'train', title: 'Billet TGV Paris - Marseille', user: 'Sophie Bernard', time: '2h', amount: 95 },
    { type: 'flight', title: 'Annulation vol CDG - JFK', user: 'Thomas Petit', time: '3h', amount: -850 }
  ];

  mapPoints = [
    { x: 30, y: 45, size: 35, label: 'Paris' },
    { x: 45, y: 40, size: 30, label: 'Londres' },
    { x: 20, y: 55, size: 40, label: 'New York' },
    { x: 65, y: 50, size: 25, label: 'Dubai' },
    { x: 75, y: 40, size: 28, label: 'Tokyo' }
  ];

  serviceMetrics = [
    { type: 'flight', name: 'Vols', bookings: 156, growth: 12.5 },
    { type: 'hotel', name: 'Hôtels', bookings: 342, growth: 8.2 },
    { type: 'car', name: 'Voitures', bookings: 89, growth: 15.3 },
    { type: 'train', name: 'Trains', bookings: 67, growth: -3.2 }
  ];

  notifications = [
    { type: 'info', icon: '📊', title: 'Rapport mensuel disponible', message: 'Le rapport de performance du mois est prêt.', time: '10 min' },
    { type: 'warning', icon: '⚠️', title: 'Maintenance planifiée', message: 'Le système sera indisponible demain de 02:00 à 04:00.', time: '1h' },
    { type: 'success', icon: '🎉', title: 'Objectif atteint', message: 'L\'objectif de vente mensuel a été dépassé de 15%.', time: '3h' },
    { type: 'info', icon: '👤', title: 'Nouvel utilisateur', message: 'Un nouvel administrateur a été ajouté au système.', time: '5h' }
  ];

  constructor(
    private router: Router,
    private dashboardService: DashboardService
  ) {}

  ngOnInit() {
    // Update time every second
    this.timeInterval = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);

    this.loadDashboardData();

    // Auto-refresh every 5 minutes
    setInterval(() => {
      this.loadDashboardData();
    }, 300000);
  }

  ngOnDestroy() {
    clearInterval(this.timeInterval);
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.revenueChart) this.revenueChart.destroy();
    if (this.bookingDistributionChartInstance) this.bookingDistributionChartInstance.destroy();
  }

  loadDashboardData() {
    this.loading = true;
    this.error = null;

    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.subscriptions = [];

    // Load stats
    const statsSub = this.dashboardService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.occupancyRate = this.stats.occupancyRate;
        this.calculateDerivedStats();
        this.loading = false;
        this.initializeCharts();
      },
      error: (error) => {
        console.error('Erreur API Dashboard:', error);
        this.error = 'Impossible de charger les données. Vérifiez votre connexion.';
        this.loading = false;
        // Load sample data for demo
        this.loadSampleData();
      }
    });

    // Load bookings
    const bookingsSub = this.dashboardService.getRecentBookings().subscribe({
      next: (bookings) => {
        this.recentBookings = bookings;
        this.calculateBookingStats();
      },
      error: (error) => {
        console.error('Erreur API Réservations:', error);
        // Use sample bookings
        this.recentBookings = this.getSampleBookings();
        this.calculateBookingStats();
      }
    });

    // Load destinations
    const destinationsSub = this.dashboardService.getPopularDestinations().subscribe({
      next: (destinations) => {
        this.popularDestinations = destinations;
      },
      error: (error) => {
        console.error('Erreur API Destinations:', error);
        // Use sample destinations
        this.popularDestinations = this.getSampleDestinations();
      }
    });

    this.subscriptions.push(statsSub, bookingsSub, destinationsSub);
  }

  loadSampleData() {
    this.stats = {
      totalFlights: 156,
      totalHotels: 342,
      totalCars: 89,
      totalTrains: 67,
      totalUsers: 1245,
      totalBookings: 2456,
      revenueTotal: 1254300,
      occupancyRate: 85
    };

    this.recentBookings = this.getSampleBookings();
    this.popularDestinations = this.getSampleDestinations();
    this.calculateDerivedStats();
    this.calculateBookingStats();
    this.initializeCharts();
  }

  getSampleBookings(): RecentBooking[] {
    const now = new Date();
    return [
      { id: 1001, type: 'FLIGHT', description: 'Paris - New York', customerName: 'Jean Dupont', date: now.toISOString(), amount: 1250, status: 'CONFIRMED' },
      { id: 1002, type: 'HOTEL', description: 'Hilton Paris Opera', customerName: 'Marie Martin', date: new Date(now.getTime() - 3600000).toISOString(), amount: 320, status: 'CONFIRMED' },
      { id: 1003, type: 'CAR', description: 'Location Mercedes Classe E', customerName: 'Pierre Dubois', date: new Date(now.getTime() - 7200000).toISOString(), amount: 450, status: 'PENDING' },
      { id: 1004, type: 'TRAIN', description: 'TGV Paris - Marseille', customerName: 'Sophie Bernard', date: new Date(now.getTime() - 10800000).toISOString(), amount: 95, status: 'CONFIRMED' },
      { id: 1005, type: 'FLIGHT', description: 'Dubai - Singapore', customerName: 'Thomas Petit', date: new Date(now.getTime() - 14400000).toISOString(), amount: 1850, status: 'CONFIRMED' }
    ];
  }

  getSampleDestinations(): PopularDestination[] {
    return [
      { city: 'Paris', country: 'France', bookingsCount: 245, averageRating: 4.8, trend: 'up', growthRate: 12 },
      { city: 'Londres', country: 'Royaume-Uni', bookingsCount: 198, averageRating: 4.6, trend: 'up', growthRate: 8 },
      { city: 'New York', country: 'USA', bookingsCount: 176, averageRating: 4.9, trend: 'up', growthRate: 15 },
      { city: 'Tokyo', country: 'Japon', bookingsCount: 154, averageRating: 4.7, trend: 'down', growthRate: -3 },
      { city: 'Dubai', country: 'Émirats Arabes Unis', bookingsCount: 132, averageRating: 4.5, trend: 'up', growthRate: 21 }
    ];
  }

  calculateDerivedStats() {
    this.hotelOccupancy = Math.floor(Math.random() * 20) + 70;
    this.flightOccupancy = Math.floor(Math.random() * 25) + 65;
    this.trainOccupancy = Math.floor(Math.random() * 30) + 60;
  }

  calculateBookingStats() {
    this.confirmedBookings = this.recentBookings.filter(b => b.status === 'CONFIRMED').length;
    this.pendingBookings = this.recentBookings.filter(b => b.status === 'PENDING').length;
    this.cancelledBookings = this.recentBookings.filter(b => b.status === 'CANCELLED').length;
  }

  initializeCharts() {
    this.initializeRevenueChart();
    this.initializeBookingDistributionChart();
  }

  initializeRevenueChart() {
    const ctx = this.revenueChartCanvas.nativeElement;

    const gradient = ctx.getContext('2d')?.createLinearGradient(0, 0, 0, 300);
    gradient?.addColorStop(0, 'rgba(96, 165, 250, 0.4)');
    gradient?.addColorStop(1, 'rgba(96, 165, 250, 0.05)');

    const data = [65000, 72000, 81000, 92000, 105000, 125000, 140000, 132000, 145000, 160000, 175000, 190000];

    this.revenueChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
        datasets: [{
          label: 'Revenu (€)',
          data: data,
          borderColor: '#60a5fa',
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointBackgroundColor: '#3b82f6',
          pointBorderColor: '#1e293b',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            titleColor: '#f1f5f9',
            bodyColor: '#cbd5e1',
            padding: 12,
            cornerRadius: 8,
            borderColor: '#334155',
            borderWidth: 1
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: {
              callback: (value) => value + '€',
              color: '#94a3b8'
            },
            border: { color: '#334155' }
          },
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.03)' },
            ticks: { color: '#94a3b8' },
            border: { color: '#334155' }
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        }
      }
    });
  }

  initializeBookingDistributionChart() {
    const ctx = this.bookingDistributionChart.nativeElement;

    this.bookingDistributionChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Vols', 'Hôtels', 'Voitures', 'Trains'],
        datasets: [{
          data: [
            this.stats.totalFlights,
            this.stats.totalHotels,
            this.stats.totalCars,
            this.stats.totalTrains
          ],
          backgroundColor: [
            '#60a5fa',
            '#a78bfa',
            '#10b981',
            '#f59e0b'
          ],
          borderWidth: 2,
          borderColor: '#0f172a'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(30, 41, 59, 0.95)',
            titleColor: '#f1f5f9',
            bodyColor: '#cbd5e1',
            padding: 12,
            cornerRadius: 8,
            borderColor: '#334155',
            borderWidth: 1
          }
        },
        cutout: '70%'
      }
    });
  }

  // Helper methods
  getActivityIcon(type: string): string {
    switch (type) {
      case 'flight': return '✈️';
      case 'hotel': return '🏨';
      case 'car': return '🚗';
      case 'train': return '🚆';
      default: return '📋';
    }
  }

  getServiceIcon(type: string): string {
    switch (type) {
      case 'flight': return '✈️';
      case 'hotel': return '🏨';
      case 'car': return '🚗';
      case 'train': return '🚆';
      default: return '📋';
    }
  }

  getMonthlyAverage(): number {
    const total = this.stats.revenueTotal;
    return total > 0 ? total / 12 : 0;
  }

  // UI Actions
  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleNotifications() {
    this.showNotifications = !this.showNotifications;
    if (this.showNotifications) {
      this.unreadNotifications = 0;
    }
  }

  closeNotifications() {
    this.showNotifications = false;
  }

  updateRevenueChart() {
    // Simulate data update
    const newData = Array.from({ length: 12 }, () => Math.floor(Math.random() * 100000) + 50000);
    if (this.revenueChart) {
      this.revenueChart.data.datasets[0].data = newData;
      this.revenueChart.update();
    }
  }

  refreshQuickStats() {
    this.avgResponseTime = Math.floor(Math.random() * 10) + 10;
    this.mobileBookingsPercentage = Math.floor(Math.random() * 20) + 60;
    this.repeatCustomers = Math.floor(Math.random() * 20) + 35;
    this.satisfactionRate = Math.floor(Math.random() * 10) + 85;
  }

  exportChart(chartType: string) {
    console.log(`Exporting ${chartType} chart...`);
    // Implement chart export
  }

  goHome() {
    this.router.navigate(['/']);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
  // Navigation helper method
  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}

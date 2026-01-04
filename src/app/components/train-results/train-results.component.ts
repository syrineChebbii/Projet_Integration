// src/app/components/train-results/train-results.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { TrainService, TrainResponseDTO, Station } from '../../services/train.service';

interface Train {
  id: number;
  number: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  class: string;
  availableSeats: number;
  type: string;
  departureStationCode: string;
  arrivalStationCode: string;
}

@Component({
  selector: 'app-train-results',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <div class="train-results-container">
      <header class="glass-header">
        <div class="header-background">
          <div class="background-image"></div>
          <div class="background-overlay"></div>
          <div class="floating-elements">
            <div class="floating-element element-1">🚆</div>
            <div class="floating-element element-2">⏱️</div>
            <div class="floating-element element-3">💰</div>
            <div class="floating-element element-4">⭐</div>
          </div>
        </div>
        
        <div class="header-content">
          <div class="results-hero">
            <div class="search-context">
              <div class="tag-group">
                <span class="tag tag-primary">🚆 Résultats</span>
                <span class="tag tag-secondary">⭐ Meilleur Prix</span>
                <span class="tag tag-accent">⚡ Rapide</span>
              </div>
              <span class="context-label">RÉSULTATS DE RECHERCHE</span>
              <h1 class="hero-title">
                Trajets disponibles
                <span class="title-gradient">pour vous</span>
                <span class="title-accent">.</span>
              </h1>
              <div class="search-summary-glass">
                <p>{{getStationName(searchParams.from)}} → {{getStationName(searchParams.to)}}</p>
                <p>📅 {{searchParams.date}} | 👥 {{searchParams.passengers}} voyageur(s)</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div class="main-content">
        <div class="filters-glass">
          <div class="filter-group">
            <label class="filter-label">Trier par :</label>
            <select [(ngModel)]="selectedFilter" (change)="applyFilters()" class="glass-select">
              <option value="all">Tous les trains</option>
              <option value="fastest">Les plus rapides</option>
              <option value="cheapest">Les moins chers</option>
              <option value="morning">Départ matin</option>
              <option value="afternoon">Départ après-midi</option>
            </select>
          </div>
          <div class="results-count-glass">
            <span class="count-number">{{filteredTrains.length}}</span>
            <span class="count-label">train(s) trouvé(s)</span>
          </div>
        </div>

        <div class="trains-grid">
          <div *ngFor="let train of filteredTrains" class="train-card-glass">
            <div class="train-card-header">
              <div class="train-identity">
                <span class="train-number">{{train.number}}</span>
                <span class="train-type-badge {{train.type.toLowerCase()}}">{{train.type}}</span>
              </div>
              <div class="price-tag">
                <span class="price-amount">{{train.price}}€</span>
                <span class="price-info">par personne</span>
              </div>
            </div>

            <div class="train-journey">
              <div class="journey-point">
                <div class="time">{{formatTime(train.departureTime)}}</div>
                <div class="station">{{getStationName(train.departureStationCode)}}</div>
              </div>
              
              <div class="journey-line">
                <div class="duration-badge">{{train.duration}}</div>
                <div class="line"></div>
              </div>
              
              <div class="journey-point">
                <div class="time">{{formatTime(train.arrivalTime)}}</div>
                <div class="station">{{getStationName(train.arrivalStationCode)}}</div>
              </div>
            </div>

            <div class="train-details">
              <div class="detail-item">
                <span class="detail-icon">💺</span>
                <span class="detail-text">{{getClassLabel(train.class)}}</span>
              </div>
              <div class="detail-item">
                <span class="detail-icon">🪑</span>
                <span class="detail-text">{{train.availableSeats}} places</span>
              </div>
            </div>

            <button class="book-btn-glass" (click)="bookTrain(train)">
              <span class="btn-content">
                <span class="btn-icon">🎫</span>
                Choisir ce train
              </span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z"/>
              </svg>
            </button>
          </div>
        </div>

        <div *ngIf="filteredTrains.length === 0" class="no-results-glass">
          <div class="no-results-content">
            <div class="no-results-icon">🚆</div>
            <h3>Aucun train trouvé</h3>
            <p>Essayez de modifier vos critères de recherche</p>
            <button class="back-btn-glass" (click)="goBack()">
              <span class="btn-icon">↶</span>
              Nouvelle recherche
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .train-results-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      color: white;
    }

    .glass-header {
      position: relative;
      min-height: 60vh;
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
      background-image: url('https://img.freepik.com/premium-photo/train-railroad-sunset-background_735245-129.jpg');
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

    .results-hero {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      padding: 60px 0;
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

    .search-summary-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 16px;
      padding: 20px;
      margin-top: 30px;
      display: inline-block;
    }

    .search-summary-glass p {
      margin: 5px 0;
      color: #e2e8f0;
      font-size: 1.1rem;
    }

    .main-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .filters-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      padding: 25px;
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }

    .filter-group {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .filter-label {
      color: #e2e8f0;
      font-weight: 600;
      font-size: 14px;
    }

    .glass-select {
      padding: 10px 15px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      color: white;
      font-size: 14px;
      cursor: pointer;
    }

    .glass-select option {
      background: #1e293b;
      color: white;
    }

    .results-count-glass {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #e2e8f0;
    }

    .count-number {
      font-size: 1.5rem;
      font-weight: 700;
      color: #60a5fa;
    }

    .count-label {
      font-size: 14px;
    }

    .trains-grid {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .train-card-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      padding: 30px;
      transition: all 0.4s ease;
      position: relative;
      overflow: hidden;
    }

    .train-card-glass:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(96, 165, 250, 0.3);
      box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
    }

    .train-card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 25px;
    }

    .train-identity {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .train-number {
      font-size: 1.3rem;
      font-weight: 700;
      color: #f8fafc;
    }

    .train-type-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .train-type-badge.tgv {
      background: linear-gradient(135deg, rgba(96, 165, 250, 0.3), rgba(59, 130, 246, 0.3));
      border: 1px solid rgba(96, 165, 250, 0.4);
      color: #bfdbfe;
    }

    .train-type-badge.ter {
      background: linear-gradient(135deg, rgba(167, 139, 250, 0.3), rgba(139, 92, 246, 0.3));
      border: 1px solid rgba(167, 139, 250, 0.4);
      color: #ddd6fe;
    }

    .train-type-badge.intercites {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.3), rgba(217, 119, 6, 0.3));
      border: 1px solid rgba(245, 158, 11, 0.4);
      color: #fed7aa;
    }

    .train-type-badge.eurostar {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(5, 150, 105, 0.3));
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #a7f3d0;
    }

    .price-tag {
      text-align: right;
    }

    .price-amount {
      font-size: 2rem;
      font-weight: 700;
      color: #10b981;
      display: block;
    }

    .price-info {
      font-size: 12px;
      color: #94a3b8;
    }

    .train-journey {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 25px;
      position: relative;
    }

    .journey-point {
      text-align: center;
      flex: 1;
    }

    .time {
      font-size: 1.4rem;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 5px;
    }

    .station {
      color: #94a3b8;
      font-size: 0.9rem;
    }

    .journey-line {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 2;
      position: relative;
    }

    .duration-badge {
      background: rgba(255, 255, 255, 0.1);
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.9rem;
      color: #cbd5e1;
      font-weight: 500;
      margin-bottom: 10px;
    }

    .line {
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.5), transparent);
      position: relative;
    }

    .line::before {
      content: '→';
      position: absolute;
      right: -5px;
      top: -10px;
      color: #60a5fa;
      font-size: 1.2rem;
    }

    .train-details {
      display: flex;
      gap: 20px;
      margin-bottom: 25px;
      flex-wrap: wrap;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #cbd5e1;
      font-size: 0.9rem;
    }

    .detail-icon {
      font-size: 1rem;
    }

    .book-btn-glass {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 15px 25px;
      background: linear-gradient(135deg, #60a5fa, #a78bfa, #f472b6);
      color: white;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 600;
      font-size: 1rem;
      transition: all 0.3s ease;
      width: 100%;
      position: relative;
      overflow: hidden;
    }

    .book-btn-glass:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
    }

    .btn-content {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .no-results-glass {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 20px;
      padding: 60px 40px;
      text-align: center;
    }

    .no-results-content {
      max-width: 400px;
      margin: 0 auto;
    }

    .no-results-icon {
      font-size: 4rem;
      margin-bottom: 20px;
      opacity: 0.7;
    }

    .no-results-glass h3 {
      color: #f8fafc;
      margin-bottom: 10px;
      font-size: 1.5rem;
    }

    .no-results-glass p {
      color: #94a3b8;
      margin-bottom: 25px;
    }

    .back-btn-glass {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 24px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 10px;
      color: white;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .back-btn-glass:hover {
      background: rgba(255, 255, 255, 0.15);
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .filters-glass {
        flex-direction: column;
        align-items: stretch;
      }

      .filter-group {
        flex-direction: column;
        align-items: stretch;
      }

      .train-card-header {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }

      .price-tag {
        text-align: left;
      }

      .train-journey {
        flex-direction: column;
        gap: 20px;
      }

      .journey-line {
        order: -1;
        margin: 10px 0;
      }

      .line {
        width: 80%;
      }

      .main-content {
        padding: 20px 16px;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
      }

      .train-card-glass {
        padding: 20px;
      }

      .price-amount {
        font-size: 1.5rem;
      }
    }
  `]
})
export class TrainResultsComponent implements OnInit {
  searchParams: any = {};
  trains: Train[] = [];
  filteredTrains: Train[] = [];
  selectedFilter = 'all';
  stations: Station[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainService: TrainService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;
      this.loadTrains();
    });

    this.loadStations();
  }

  loadStations() {
    this.trainService.getAllStations().subscribe({
      next: (stations: Station[]) => {
        this.stations = stations;
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des gares:', error);
      }
    });
  }

  loadTrains() {
    // Récupérer les trains depuis l'état de navigation ou refaire une recherche
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['trains']) {
      this.trains = navigation.extras.state['trains'];
      this.filteredTrains = [...this.trains];
    } else {
      // Si pas de données en cache, refaire la recherche
      const searchRequest = {
        from: this.searchParams.from,
        to: this.searchParams.to,
        passengers: parseInt(this.searchParams.passengers) || 1,
        date: this.searchParams.date
      };

      this.trainService.searchTrains(searchRequest).subscribe({
        next: (trains: TrainResponseDTO[]) => {
          this.trains = trains.map(train => this.mapTrainResponseToTrain(train));
          this.filteredTrains = [...this.trains];
        },
        error: (error: any) => {
          console.error('Erreur lors du chargement des trains:', error);
        }
      });
    }
  }

  mapTrainResponseToTrain(response: TrainResponseDTO): Train {
    return {
      id: response.id,
      number: response.number,
      from: response.departureStation,
      to: response.arrivalStation,
      departureTime: response.departureTime,
      arrivalTime: response.arrivalTime,
      duration: response.duration,
      price: response.price,
      class: response.class,
      availableSeats: response.availableSeats,
      type: response.type,
      departureStationCode: response.departureStationCode,
      arrivalStationCode: response.arrivalStationCode
    };
  }

  applyFilters() {
    switch(this.selectedFilter) {
      case 'fastest':
        this.filteredTrains = [...this.trains].sort((a, b) => 
          this.durationToMinutes(a.duration) - this.durationToMinutes(b.duration)
        );
        break;
      case 'cheapest':
        this.filteredTrains = [...this.trains].sort((a, b) => a.price - b.price);
        break;
      case 'morning':
        this.filteredTrains = this.trains.filter(train => {
          const hour = parseInt(this.formatTime(train.departureTime).split(':')[0]);
          return hour >= 6 && hour < 12;
        });
        break;
      case 'afternoon':
        this.filteredTrains = this.trains.filter(train => {
          const hour = parseInt(this.formatTime(train.departureTime).split(':')[0]);
          return hour >= 12 && hour < 18;
        });
        break;
      default:
        this.filteredTrains = [...this.trains];
    }
  }

  durationToMinutes(duration: string): number {
    const [hours, minutes] = duration.split('h').map(Number);
    return hours * 60 + (minutes || 0);
  }

  getStationName(code: string): string {
    const station = this.stations.find(s => s.code === code);
    return station ? station.name : code;
  }

  formatTime(timeString: string): string {
    // Convertir le format HH:mm:ss en HH:mm
    if (timeString.includes(':')) {
      return timeString.substring(0, 5);
    }
    return timeString;
  }

  getClassLabel(trainClass: string): string {
    const classLabels: { [key: string]: string } = {
      'SECOND_CLASS': '2nde classe',
      'FIRST_CLASS': '1ère classe',
      'BUSINESS': 'Business',
      'PREMIUM': 'Premium'
    };
    return classLabels[trainClass] || trainClass;
  }

  bookTrain(train: Train) {
    this.router.navigate(['/train-booking', train.id], {
      queryParams: {
        ...this.searchParams,
        trainNumber: train.number,
        price: train.price
      }
    });
  }

  goBack() {
    this.router.navigate(['/train-search']);
  }
}
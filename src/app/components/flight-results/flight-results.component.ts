import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Flight {
  id: number;
  flightNumber: string;
  airline: string;
  airlineCode: string;
  from: string;
  to: string;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  price: number;
  availableSeats: number;
  aircraftType: string;
}

@Component({
  selector: 'app-flight-results',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="results-container">
      <!-- Header -->
      <header class="results-header">
        <button routerLink="/" class="back-button">← Retour à l'accueil</button>
        <h1>Résultats de votre recherche</h1>
      </header>

      <!-- Résumé de la recherche -->
      <div class="search-summary" *ngIf="searchParams">
        <div class="summary-card">
          <div class="route">
            <span class="from">{{ searchParams.fromCity || searchParams.from }}</span>
            <span class="arrow">→</span>
            <span class="to">{{ searchParams.toCity || searchParams.to }}</span>
          </div>
          <div class="dates">
            <span class="date">Aller: {{ formatDate(searchParams.departureDate) }}</span>
            <span class="date" *ngIf="searchParams.returnDate">Retour: {{ formatDate(searchParams.returnDate) }}</span>
          </div>
          <div class="passengers">{{ searchParams.passengers }} passager(s)</div>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Recherche des vols en cours...</p>
      </div>

      <!-- Résultats -->
      <div *ngIf="!loading" class="results-content">
        <!-- Aucun résultat -->
        <div *ngIf="flights.length === 0" class="no-results">
          <h2>✈️ Aucun vol disponible</h2>
          <p>Nous n'avons trouvé aucun vol correspondant à vos critères de recherche.</p>
          <button routerLink="/" class="retry-btn">Nouvelle recherche</button>
        </div>

        <!-- Liste des vols -->
        <div *ngIf="flights.length > 0" class="flights-list">
          <h2>{{ flights.length }} vol(s) trouvé(s)</h2>
          
          <div *ngFor="let flight of flights" class="flight-card">
            <div class="flight-header">
              <div class="airline-info">
                <div class="airline-logo">{{ flight.airlineCode }}</div>
                <div class="airline-details">
                  <h3>{{ flight.airline }}</h3>
                  <p class="flight-number">{{ flight.flightNumber }}</p>
                </div>
              </div>
              <div class="price-section">
                <div class="price">{{ flight.price }} €</div>
                <button class="select-btn" (click)="selectFlight(flight)">Sélectionner</button>
              </div>
            </div>

            <div class="flight-details">
              <div class="time-section">
                <div class="time-block">
                  <div class="time">{{ formatTime(flight.departureTime) }}</div>
                  <div class="city">{{ flight.fromCity }} ({{ flight.from }})</div>
                </div>
                
                <div class="duration-section">
                  <div class="duration-line"></div>
                  <div class="duration">{{ formatDuration(flight.durationMinutes) }}</div>
                  <div class="duration-line"></div>
                </div>
                
                <div class="time-block">
                  <div class="time">{{ formatTime(flight.arrivalTime) }}</div>
                  <div class="city">{{ flight.toCity }} ({{ flight.to }})</div>
                </div>
              </div>

              <div class="flight-info">
                <span class="aircraft">{{ flight.aircraftType }}</span>
                <span class="seats">{{ flight.availableSeats }} sièges disponibles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .results-container {
      min-height: 100vh;
      background: #f8f9fa;
      font-family: 'Poppins', sans-serif;
    }

    .results-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px 50px;
      color: white;
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .back-button {
      background: rgba(255, 255, 255, 0.2);
      border: 2px solid rgba(255, 255, 255, 0.5);
      color: white;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .back-button:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }

    .search-summary {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .summary-card {
      background: white;
      padding: 20px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
    }

    .route {
      display: flex;
      align-items: center;
      gap: 15px;
      font-size: 1.2rem;
      font-weight: bold;
    }

    .arrow {
      color: #667eea;
      font-size: 1.5rem;
    }

    .dates, .passengers {
      color: #666;
      font-weight: 500;
    }

    .loading-state {
      text-align: center;
      padding: 60px 20px;
    }

    .spinner {
      border: 4px solid #f3f3f3;
      border-top: 4px solid #667eea;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .results-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .no-results {
      text-align: center;
      padding: 60px 20px;
      background: white;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .retry-btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 12px 30px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      margin-top: 20px;
      transition: all 0.3s ease;
    }

    .retry-btn:hover {
      background: #5a6fd8;
      transform: translateY(-2px);
    }

    .flights-list h2 {
      color: #2c3e50;
      margin-bottom: 30px;
    }

    .flight-card {
      background: white;
      border-radius: 15px;
      padding: 25px;
      margin-bottom: 20px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: all 0.3s ease;
    }

    .flight-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .flight-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .airline-info {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .airline-logo {
      width: 50px;
      height: 50px;
      background: #667eea;
      color: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 1.1rem;
    }

    .airline-details h3 {
      margin: 0 0 5px 0;
      color: #2c3e50;
    }

    .flight-number {
      color: #666;
      font-size: 0.9rem;
      margin: 0;
    }

    .price-section {
      text-align: right;
    }

    .price {
      font-size: 1.8rem;
      font-weight: bold;
      color: #667eea;
      margin-bottom: 10px;
    }

    .select-btn {
      background: #667eea;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .select-btn:hover {
      background: #5a6fd8;
      transform: translateY(-2px);
    }

    .flight-details {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .time-section {
      display: flex;
      align-items: center;
      gap: 20px;
      flex: 1;
    }

    .time-block {
      text-align: center;
    }

    .time {
      font-size: 1.4rem;
      font-weight: bold;
      color: #2c3e50;
      margin-bottom: 5px;
    }

    .city {
      color: #666;
      font-size: 0.9rem;
    }

    .duration-section {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
    }

    .duration-line {
      flex: 1;
      height: 2px;
      background: #e1e5e9;
    }

    .duration {
      color: #666;
      font-size: 0.9rem;
      white-space: nowrap;
    }

    .flight-info {
      display: flex;
      flex-direction: column;
      gap: 5px;
      text-align: right;
    }

    .aircraft, .seats {
      color: #666;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .results-header {
        padding: 20px;
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }

      .summary-card {
        flex-direction: column;
        align-items: flex-start;
      }

      .flight-header, .flight-details {
        flex-direction: column;
        gap: 15px;
      }

      .time-section {
        flex-direction: column;
        gap: 10px;
      }

      .duration-section {
        flex-direction: row;
        gap: 5px;
      }
    }
  `]
})
export class FlightResultsComponent implements OnInit {
  flights: Flight[] = [];
  loading = false;
  searchParams: any;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;
      this.searchFlights();
    });
  }

  searchFlights() {
    this.loading = true;
    this.flights = [];

    const apiUrl = `http://localhost:8081/api/flights/search`;
    
    this.http.get<Flight[]>(apiUrl, { params: this.searchParams }).subscribe({
      next: (flights) => {
        this.flights = flights;
        this.loading = false;
        
        // Mettre à jour les noms de ville si disponibles
        if (flights.length > 0 && !this.searchParams.fromCity) {
          this.searchParams.fromCity = flights[0].fromCity;
          this.searchParams.toCity = flights[0].toCity;
        }
      },
      error: (error) => {
        console.error('Erreur lors de la recherche:', error);
        this.loading = false;
        alert('Erreur lors de la recherche des vols. Vérifiez votre connexion.');
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatTime(dateTime: string): string {
    return new Date(dateTime).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatDuration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h${mins > 0 ? mins : ''}`;
  }

  selectFlight(flight: Flight) {
    console.log('Vol sélectionné:', flight);
    // Rediriger vers la page de réservation
    // this.router.navigate(['/booking'], { state: { flight } });
  }
}
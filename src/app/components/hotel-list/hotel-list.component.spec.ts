import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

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
      <header class="header">
        <div class="logo">
          <h1>TravelX</h1>
        </div>
        <nav class="nav">
          <button (click)="goBack()" class="back-btn">← Retour</button>
        </nav>
      </header>

      <div class="search-info">
        <h2>Hôtels à {{searchParams.destination}}</h2>
        <p>{{searchParams.checkIn}} - {{searchParams.checkOut}} • {{searchParams.guests}} voyageurs • {{searchParams.rooms}} chambre(s)</p>
      </div>

      <div class="filters">
        <select [(ngModel)]="sortBy" (change)="sortHotels()" class="sort-select">
          <option value="price">Prix croissant</option>
          <option value="rating">Meilleures notes</option>
          <option value="name">Nom A-Z</option>
        </select>
        
        <div *ngIf="isLoading" class="loading">🔄 Chargement des hôtels...</div>
      </div>

      <div class="hotels-grid">
        <div *ngFor="let hotel of hotels" class="hotel-card" (click)="viewHotelDetails(hotel.id)">
          <div class="hotel-image">
            <img [src]="hotel.imageUrl" [alt]="hotel.name" (error)="handleImageError($event)">
            <div class="rating-badge">{{hotel.rating}}/5</div>
          </div>
          
          <div class="hotel-info">
            <h3>{{hotel.name}}</h3>
            <p class="location">{{hotel.address}}, {{hotel.city}}, {{hotel.country}}</p>
            <p class="description">{{hotel.description}}</p>
            
            <div class="amenities">
              <span *ngFor="let amenity of hotel.amenities.slice(0, 3)" class="amenity-tag">
                {{amenity}}
              </span>
              <span *ngIf="hotel.amenities.length > 3" class="amenity-more">
                +{{hotel.amenities.length - 3}} plus
              </span>
            </div>
          </div>

          <div class="hotel-pricing">
            <div class="price">€{{hotel.pricePerNight}}</div>
            <div class="price-label">par nuit</div>
            <div class="availability" [class.low]="hotel.availableRooms < 5">
              {{hotel.availableRooms}} chambres disponibles
            </div>
            <button class="book-btn">Voir disponibilités</button>
          </div>
        </div>
      </div>

      <div *ngIf="hotels.length === 0 && !isLoading && !error" class="no-results">
        <h3>Aucun hôtel trouvé pour "{{searchParams.destination}}"</h3>
        <p>Essayez de modifier vos critères de recherche</p>
        <button (click)="goBack()" class="retry-btn">Modifier la recherche</button>
      </div>

      <div *ngIf="error" class="error-message">
        <h3>❌ Erreur lors du chargement</h3>
        <p>{{error}}</p>
        <button (click)="loadHotels()" class="retry-btn">🔄 Réessayer</button>
      </div>
    </div>
  `,
  styles: [`
    .hotel-list-container {
      min-height: 100vh;
      background: #f8f9fa;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 50px;
      background: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .logo h1 {
      color: #667eea;
      margin: 0;
    }

    .back-btn {
      padding: 10px 20px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
    }

    .back-btn:hover {
      background: #5a6fd8;
    }

    .search-info {
      padding: 30px 50px;
      background: white;
      margin-bottom: 20px;
    }

    .search-info h2 {
      color: #2c3e50;
      margin: 0 0 10px 0;
    }

    .search-info p {
      color: #7f8c8d;
      margin: 0;
    }

    .filters {
      padding: 0 50px 20px;
    }

    .sort-select {
      padding: 10px 15px;
      border: 2px solid #e1e5e9;
      border-radius: 10px;
      font-size: 14px;
      width: 200px;
      cursor: pointer;
    }

    .loading {
      color: #3498db;
      font-weight: bold;
      margin-top: 10px;
      padding: 10px;
      background: #ebf5fb;
      border-radius: 5px;
      display: inline-block;
    }

    .hotels-grid {
      padding: 0 50px 50px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .hotel-card {
      display: flex;
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .hotel-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.2);
    }

    .hotel-image {
      position: relative;
      flex: 0 0 300px;
    }

    .hotel-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .rating-badge {
      position: absolute;
      top: 10px;
      right: 10px;
      background: #2ecc71;
      color: white;
      padding: 5px 10px;
      border-radius: 20px;
      font-weight: bold;
      font-size: 12px;
    }

    .hotel-info {
      flex: 1;
      padding: 20px;
    }

    .hotel-info h3 {
      margin: 0 0 10px 0;
      color: #2c3e50;
      font-size: 1.4rem;
    }

    .location {
      color: #7f8c8d;
      margin-bottom: 10px;
      font-size: 14px;
    }

    .description {
      color: #5d6d7e;
      margin-bottom: 15px;
      line-height: 1.5;
      font-size: 14px;
    }

    .amenities {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .amenity-tag {
      background: #ecf0f1;
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 12px;
      color: #2c3e50;
    }

    .amenity-more {
      color: #3498db;
      font-size: 12px;
      font-style: italic;
    }

    .hotel-pricing {
      flex: 0 0 200px;
      padding: 20px;
      text-align: center;
      border-left: 1px solid #ecf0f1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .price {
      font-size: 24px;
      font-weight: bold;
      color: #e74c3c;
      margin-bottom: 5px;
    }

    .price-label {
      color: #7f8c8d;
      font-size: 12px;
      margin-bottom: 10px;
    }

    .availability {
      font-size: 12px;
      color: #2ecc71;
      margin-bottom: 15px;
    }

    .availability.low {
      color: #e74c3c;
    }

    .book-btn {
      background: #3498db;
      color: white;
      border: none;
      padding: 12px 15px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: background-color 0.3s ease;
    }

    .book-btn:hover {
      background: #2980b9;
    }

    .no-results, .error-message {
      text-align: center;
      padding: 50px;
      margin: 20px 50px;
      border-radius: 15px;
    }

    .no-results {
      background: white;
      color: #7f8c8d;
    }

    .no-results h3 {
      margin-bottom: 10px;
      color: #2c3e50;
    }

    .error-message {
      background: #fdf2f2;
      color: #e74c3c;
    }

    .error-message h3 {
      margin-bottom: 10px;
    }

    .retry-btn {
      background: #3498db;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      margin-top: 15px;
      transition: background-color 0.3s ease;
    }

    .retry-btn:hover {
      background: #2980b9;
    }

    @media (max-width: 768px) {
      .header, .search-info, .filters, .hotels-grid {
        padding: 20px;
      }

      .hotel-card {
        flex-direction: column;
      }

      .hotel-image {
        flex: 0 0 200px;
      }

      .hotel-pricing {
        border-left: none;
        border-top: 1px solid #ecf0f1;
      }

      .sort-select {
        width: 100%;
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

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;
      console.log('Paramètres de recherche:', params);
      this.loadHotels();
    });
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
    
    console.log('🔄 Chargement des hôtels depuis:', apiUrl);
    
    this.http.get<Hotel[]>(apiUrl)
      .subscribe({
        next: (hotels) => {
          console.log('✅ Hôtels reçus:', hotels);
          this.hotels = hotels;
          this.sortHotels();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('❌ Erreur API:', error);
          this.error = error.message || 'Impossible de charger les hôtels. Vérifiez que le serveur backend est démarré sur le port 8081.';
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
      case 'rating':
        hotelsCopy.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        hotelsCopy.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    
    this.hotels = hotelsCopy;
  }

  handleImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop';
  }

  viewHotelDetails(hotelId: number) {
    this.router.navigate(['/hotel', hotelId], {
      queryParams: this.searchParams
    });
  }

  goBack() {
    this.router.navigate(['/hotel-search']);
  }
}
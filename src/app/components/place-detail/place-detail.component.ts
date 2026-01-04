// place-detail.component.ts
import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

// Import Leaflet
import * as L from 'leaflet';

// Correction pour les icônes Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

@Component({
  selector: 'app-place-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="place-detail-container">
      <!-- Header -->
      <header class="detail-header">
        <button routerLink="/" class="back-button">← Retour à l'accueil</button>
        <h1>Détails du lieu</h1>
      </header>

      <!-- Place Content -->
      <div class="place-content" *ngIf="place">
        <div class="place-hero">
          <img [src]="place.image" [alt]="place.name" class="place-image">
          <div class="place-overlay">
            <h1 class="place-title">{{ place.name }}</h1>
            <div class="place-location">
              <span class="city">{{ place.city }}</span>
              <span class="categories">{{ place.categories }}</span>
            </div>
          </div>
        </div>

        <div class="place-details">
          <div class="detail-section">
            <h2>À propos</h2>
            <p class="description">{{ place.description }}</p>
          </div>

          <div class="detail-section">
            <h2>Informations</h2>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Note</span>
                <div class="rating-display">
                  <span class="stars">★★★★★</span>
                  <span class="score">{{ place.rating }}</span>
                </div>
              </div>
              <div class="info-item">
                <span class="info-label">Avis</span>
                <span class="reviews">{{ place.reviews }} avis</span>
              </div>
              <div class="info-item">
                <span class="info-label">Catégorie</span>
                <span class="categories">{{ place.categories }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Ville</span>
                <span class="city">{{ place.city }}</span>
              </div>
            </div>
          </div>

          <div class="detail-section">
            <h2>Galerie</h2>
            <div class="gallery">
              <img [src]="place.image" [alt]="place.name" class="gallery-image">
              <div class="gallery-placeholder">+ Plus de photos</div>
            </div>
          </div>

          <!-- Section Localisation avec Leaflet -->
          <div class="detail-section">
            <h2>Localisation</h2>
            <div class="map-container">
              <div #leafletMap class="leaflet-map"></div>
              <div class="map-info">
                <h3>{{ place.name }}</h3>
                <p class="address">{{ place.address }}</p>
                <div class="coordinates">
                  <span class="coord-item">📍 {{ place.city }}</span>
                  <span class="coord-item">🌍 Lat: {{ place.coordinates.lat.toFixed(4) }}</span>
                  <span class="coord-item">🌍 Lng: {{ place.coordinates.lng.toFixed(4) }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="action-buttons">
            <button class="book-btn">Réserver une visite</button>
            <button class="share-btn">Partager</button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div class="loading" *ngIf="!place">
        <p>Chargement des détails...</p>
      </div>
    </div>
  `,
  styles: [`
    .place-detail-container {
      min-height: 100vh;
      background: #f8f9fa;
      font-family: 'Poppins', sans-serif;
    }

    .detail-header {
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
      text-decoration: none;
      display: inline-block;
    }

    .back-button:hover {
      background: rgba(255, 255, 255, 0.3);
      transform: translateY(-2px);
    }

    .detail-header h1 {
      margin: 0;
      font-size: 1.8rem;
    }

    .place-hero {
      position: relative;
      height: 400px;
      overflow: hidden;
    }

    .place-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .place-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(0,0,0,0.8));
      color: white;
      padding: 40px 50px;
    }

    .place-title {
      font-size: 3rem;
      margin: 0 0 10px 0;
      font-weight: 700;
    }

    .place-location {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .city {
      font-size: 1.2rem;
      font-weight: 600;
    }

    .categories {
      background: rgba(255,255,255,0.2);
      padding: 5px 15px;
      border-radius: 15px;
      font-size: 0.9rem;
    }

    .place-details {
      max-width: 1200px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    .detail-section {
      background: white;
      border-radius: 15px;
      padding: 30px;
      margin-bottom: 30px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }

    .detail-section h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      font-size: 1.8rem;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }

    .description {
      line-height: 1.6;
      color: #555;
      font-size: 1.1rem;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .info-label {
      font-weight: 600;
      color: #7f8c8d;
      font-size: 0.9rem;
    }

    .rating-display {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .stars {
      color: #f39c12;
      font-size: 1.2rem;
    }

    .score {
      font-weight: bold;
      color: #2c3e50;
    }

    .reviews, .categories, .city {
      color: #2c3e50;
      font-weight: 500;
    }

    .gallery {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .gallery-image {
      width: 100%;
      height: 150px;
      object-fit: cover;
      border-radius: 10px;
    }

    .gallery-placeholder {
      background: #ecf0f1;
      border: 2px dashed #bdc3c7;
      border-radius: 10px;
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7f8c8d;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .gallery-placeholder:hover {
      background: #d5dbdb;
    }

    /* Styles pour Leaflet Map */
    .map-container {
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .leaflet-map {
      height: 400px;
      width: 100%;
      border-radius: 15px 15px 0 0;
    }

    .map-info {
      background: #f8f9fa;
      padding: 20px;
      border-top: 1px solid #e9ecef;
    }

    .map-info h3 {
      margin: 0 0 10px 0;
      color: #2c3e50;
      font-size: 1.3rem;
    }

    .address {
      margin: 0 0 15px 0;
      color: #7f8c8d;
      font-size: 1rem;
    }

    .coordinates {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
    }

    .coord-item {
      background: white;
      padding: 8px 15px;
      border-radius: 20px;
      font-size: 0.9rem;
      color: #667eea;
      font-weight: 500;
      border: 1px solid #e1e5e9;
    }

    .action-buttons {
      display: flex;
      gap: 20px;
      justify-content: center;
      margin-top: 40px;
    }

    .book-btn, .share-btn {
      padding: 15px 30px;
      border: none;
      border-radius: 25px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .book-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .share-btn {
      background: #ecf0f1;
      color: #2c3e50;
      border: 2px solid #bdc3c7;
    }

    .book-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }

    .share-btn:hover {
      background: #d5dbdb;
      transform: translateY(-2px);
    }

    .loading {
      text-align: center;
      padding: 100px 20px;
      font-size: 1.2rem;
      color: #7f8c8d;
    }

    /* Custom Marker Styles */
    :host ::ng-deep .leaflet-popup-content-wrapper {
      border-radius: 10px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    :host ::ng-deep .leaflet-popup-content {
      margin: 0;
      padding: 0;
    }

    @media (max-width: 768px) {
      .detail-header {
        padding: 20px;
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
      }

      .place-overlay {
        padding: 20px;
      }

      .place-title {
        font-size: 2rem;
      }

      .place-location {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }

      .place-details {
        padding: 20px 15px;
      }

      .detail-section {
        padding: 20px;
      }

      .action-buttons {
        flex-direction: column;
      }

      .info-grid {
        grid-template-columns: 1fr;
      }

      .leaflet-map {
        height: 300px;
      }

      .coordinates {
        flex-direction: column;
        gap: 10px;
      }

      .coord-item {
        text-align: center;
      }
    }
  `]
})
export class PlaceDetailComponent implements OnInit, AfterViewInit {
  @ViewChild('leafletMap') leafletMapRef!: ElementRef;
  
  placeId!: number;
  place: any;
  private map: any;

  places = [
    {
      id: 1,
      city: 'Édimbourg',
      name: 'Château d\'Édimbourg',
      rating: '4.7/5',
      reviews: '2 453',
      categories: 'Bâtiments historiques - Vue nocturne',
      image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/61/0a/20/caption.jpg?w=1200&h=-1&s=1',
      description: 'Le château d\'Édimbourg est une forteresse historique qui domine la skyline de la capitale écossaise. Perché sur un rocher volcanique, il offre une vue panoramique imprenable sur la ville. Ce château emblématique abrite les joyaux de la couronne écossaise, la pierre du destin et le mémorial de la guerre nationale d\'Écosse.',
      address: 'Castlehill, Edinburgh EH1 2NG, Royaume-Uni',
      coordinates: { lat: 55.9486, lng: -3.1999 }
    },
    {
      id: 2,
      city: 'Xian',
      name: 'Armée de terre cuite',
      rating: '4.7/5',
      reviews: '128 791',
      categories: 'Bâtiments historiques - Musées',
      image: 'https://media.istockphoto.com/id/858119290/photo/xian-city-wall.webp?b=1&s=170667a&w=0&k=20&c=jCwf5jzWjuuX2YwSlLlnjpk44IHY_tZLFVI3aj5j8gA=',
      description: 'L\'armée de terre cuite est une collection de sculptures en terre cuite représentant les armées de Qin Shi Huang, le premier empereur de Chine. Découverte en 1974 par des agriculteurs locaux, cette découverte archéologique majeure comprend plus de 8 000 soldats, 130 chars avec 520 chevaux et 150 chevaux de cavalerie.',
      address: 'Lintong District, Xi\'an, Shaanxi, Chine',
      coordinates: { lat: 34.3846, lng: 109.2784 }
    },
    {
      id: 3,
      city: 'Paris',
      name: 'Musée d\'Orsay',
      rating: '4.8/5',
      reviews: '3 551',
      categories: 'Musées',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      description: 'Installé dans l\'ancienne gare d\'Orsay, le musée d\'Orsay abrite la plus grande collection d\'œuvres impressionnistes et post-impressionnistes au monde. Vous y découvrirez des chefs-d\'œuvre de Monet, Manet, Degas, Renoir, Cézanne, Seurat, Sisley, Gauguin et Van Gogh.',
      address: '1 Rue de la Légion d\'Honneur, 75007 Paris, France',
      coordinates: { lat: 48.8600, lng: 2.3266 }
    },
    {
      id: 4,
      city: 'Paris',
      name: 'Tour Eiffel',
      rating: '4.6/5',
      reviews: '156 789',
      categories: 'Monument - Vue panoramique',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
      description: 'Symbole de Paris et de la France, la Tour Eiffel est l\'un des monuments les plus visités au monde. Construite par Gustave Eiffel pour l\'Exposition universelle de 1889, elle s\'élève à 324 mètres de hauteur. Du sommet, vous profiterez d\'une vue spectaculaire sur Paris.',
      address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France',
      coordinates: { lat: 48.8584, lng: 2.2945 }
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.placeId = +params['id'];
      this.place = this.places.find(p => p.id === this.placeId);
    });
  }

  ngAfterViewInit() {
    // Attendre que la vue soit complètement rendue
    setTimeout(() => {
      this.initMap();
    }, 100);
  }

  private initMap() {
    if (!this.place || !this.leafletMapRef) return;

    try {
      // Initialiser la carte Leaflet
      this.map = L.map(this.leafletMapRef.nativeElement).setView(
        [this.place.coordinates.lat, this.place.coordinates.lng], 
        15
      );

      // Ajouter la couche OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(this.map);

      // Créer une icône personnalisée
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 18px;
            font-weight: bold;
          ">📍</div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40]
      });

      // Ajouter le marqueur avec popup
      const marker = L.marker([this.place.coordinates.lat, this.place.coordinates.lng], {
        icon: customIcon
      }).addTo(this.map);

      // Configurer le popup
      marker.bindPopup(`
        <div style="padding: 15px; min-width: 250px; font-family: 'Poppins', sans-serif;">
          <h3 style="margin: 0 0 8px 0; color: #667eea; font-size: 16px; font-weight: 600;">
            ${this.place.name}
          </h3>
          <p style="margin: 0 0 8px 0; color: #666; font-size: 14px; line-height: 1.4;">
            ${this.place.address}
          </p>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: #7f8c8d;">
            <span style="display: flex; align-items: center; gap: 4px;">
              ⭐ ${this.place.rating}
            </span>
            <span>•</span>
            <span>${this.place.reviews} avis</span>
          </div>
        </div>
      `).openPopup();

      // Ajuster la vue de la carte pour inclure le marqueur
      this.map.fitBounds([
        [this.place.coordinates.lat - 0.005, this.place.coordinates.lng - 0.005],
        [this.place.coordinates.lat + 0.005, this.place.coordinates.lng + 0.005]
      ]);

    } catch (error) {
      console.error('Erreur lors de l\'initialisation de la carte:', error);
    }
  }

  ngOnDestroy() {
    // Nettoyer la carte lors de la destruction du composant
    if (this.map) {
      this.map.remove();
    }
  }
}
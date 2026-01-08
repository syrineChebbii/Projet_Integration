// circuit-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { latLng, tileLayer, marker, Marker, icon, Map, control, polyline } from 'leaflet';
import * as L from 'leaflet';

// Mettre à jour les imports
import { CircuitReservationService, Circuit } from '../../services/circuit-reservation.service';
import { ReservationService } from '../../services/reservation.service';

// Supprimer l'ancien import
// import { Circuit, CircuitService, Itineraire } from '../../services/circuit.service';

// Interface Itineraire (si elle n'existe pas dans circuit-reservation.service)
export interface Itineraire {
  id?: number;
  jour: number;
  ordre: number;
  lieu: string;
  description?: string;
  ville?: string;
  heureDebut?: string;
  heureFin?: string;
  circuit?: Circuit;
}

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'assets/marker-icon-2x.png',
  iconUrl: 'assets/marker-icon.png',
  shadowUrl: 'assets/marker-shadow.png',
});

@Component({
  selector: 'app-circuit-detail',
  standalone: true,
  templateUrl: './circuit-detail.component.html',
  styleUrls: ['./circuit-detail.component.css'],
  imports: [CommonModule, FormsModule, LeafletModule]
})
export class CircuitDetailComponent implements OnInit {
  circuit!: Circuit;
  isLoading = true;
  error = '';
  activeDay = 1;
  isFavorite = false;
  isBookingModalOpen = false;
  bookingData = {
    startDate: '',
    travelers: 1,
    notes: ''
  };

  // Images par défaut
  circuitImages = {
    'Aventure': [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w-800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop'
    ],
    'Détente': [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop'
    ],
    'Culture': [
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&auto=format&fit=crop'
    ],
    'Gastronomie': [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&auto=format&fit=crop'
    ],
    'Nature': [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop'
    ],
    'default': [
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop'
    ]
  };
  selectedImageIndex = 0;
  galleryImages: string[] = [];
  isGalleryFullscreen = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private circuitReservationService: CircuitReservationService, // Changé ici
    private reservationService: ReservationService
  ) { }

  layers: any[] = [];
  private routeLayer: any;

  loadCircuit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Circuit non trouvé';
      this.isLoading = false;
      return;
    }

    // Utiliser le nouveau service
    this.circuitReservationService.getCircuitById(+id).subscribe({
      next: (data) => {
        this.circuit = data;
        this.isLoading = false;

        // Initialiser avec le premier jour qui a des itinéraires
        if (this.circuit.itineraires && this.circuit.itineraires.length > 0) {
          const days = this.getUniqueDays();
          if (days.length > 0) {
            this.activeDay = days[0];
          }
        }

        // Mettre à jour la carte après chargement
        setTimeout(() => {
          this.updateMapMarkers();
        }, 100);
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.error = 'Impossible de charger les détails du circuit';
        this.isLoading = false;
      }
    });
  }

  getCircuitType(): string {
    if (!this.circuit) return 'nature';

    // Utiliser typeCircuit si disponible
    if (this.circuit.typeCircuit) {
      const type = this.circuit.typeCircuit.toLowerCase();
      if (type.includes('aventure')) return 'aventure';
      if (type.includes('détente') || type.includes('detente')) return 'détente';
      if (type.includes('culture')) return 'culture';
      if (type.includes('gastronomie')) return 'gastronomie';
      if (type.includes('nature')) return 'nature';
    }

    // Fallback basé sur d'autres critères
    if (this.circuit.duree > 7) return 'aventure';
    if (this.circuit.prix < 300) return 'nature';
    if (this.circuit.description.toLowerCase().includes('gastronom') ||
      this.circuit.description.toLowerCase().includes('vin')) return 'gastronomie';
    if (this.circuit.description.toLowerCase().includes('plage') ||
      this.circuit.description.toLowerCase().includes('mer')) return 'détente';
    if (this.circuit.description.toLowerCase().includes('château') ||
      this.circuit.description.toLowerCase().includes('musée')) return 'culture';
    return 'nature';
  }

  getCircuitTypeText(): string {
    const type = this.getCircuitType();
    return type.charAt(0).toUpperCase() + type.slice(1);
  }

  getCircuitImage(): string {
    const type = this.getCircuitTypeText();
    const images = this.circuitImages[type as keyof typeof this.circuitImages] || this.circuitImages.default;
    return images[0]; // Retourne la première image par défaut
  }

  getItinerariesForDay(day: number): Itineraire[] {
    if (!this.circuit.itineraires) return [];
    return this.circuit.itineraires
      .filter(itin => itin.jour === day)
      .sort((a, b) => a.ordre - b.ordre);
  }

  getUniqueDays(): number[] {
    if (!this.circuit.itineraires) return [];
    const days = this.circuit.itineraires
      .map(itin => itin.jour)
      .filter((day, index, self) => self.indexOf(day) === index && day > 0)
      .sort((a, b) => a - b);
    return days;
  }

  getTotalDistance(): number {
    if (!this.circuit.itineraires || this.circuit.itineraires.length === 0) return 0;
    const baseDistance = this.circuit.itineraires.length * 50;
    const adjustedDistance = baseDistance * (this.circuit.duree / 5);
    return Math.round(adjustedDistance);
  }

  getIncludedServices(): string[] {
    const services = [
      'Hébergement en hôtel 3*',
      'Petits déjeuners',
      'Transport entre les sites',
      'Guide francophone'
    ];

    if (this.circuit.prix > 800) {
      services.push('Certains repas inclus', 'Visites guidées');
    }

    if (this.circuit.duree > 7) {
      services.push('Assistance 24/7', 'Transferts aéroport');
    }

    return services;
  }

  getExcludedServices(): string[] {
    return [
      'Vols internationaux',
      'Assurance voyage',
      'Dépenses personnelles',
      'Pourboires'
    ];
  }

  checkFavorite() {
    const saved = localStorage.getItem('favoriteCircuits');
    if (saved) {
      const favorites: number[] = JSON.parse(saved);
      this.isFavorite = this.circuit?.id ? favorites.includes(this.circuit.id) : false;
    }
  }

  toggleFavorite() {
    if (!this.circuit?.id) return;

    const saved = localStorage.getItem('favoriteCircuits');
    let favorites: number[] = saved ? JSON.parse(saved) : [];

    if (this.isFavorite) {
      favorites = favorites.filter(id => id !== this.circuit.id);
    } else {
      favorites.push(this.circuit.id);
    }

    localStorage.setItem('favoriteCircuits', JSON.stringify(favorites));
    this.isFavorite = !this.isFavorite;
  }

  openBookingModal() {
    this.isBookingModalOpen = true;
    // Définir une date par défaut (demain)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.bookingData.startDate = tomorrow.toISOString().split('T')[0];
  }

  closeBookingModal() {
    this.isBookingModalOpen = false;
    this.bookingData = {
      startDate: '',
      travelers: 1,
      notes: ''
    };
  }

  submitBooking() {
    // Rediriger vers le formulaire de réservation au lieu de créer directement
    if (this.circuit?.id) {
      this.router.navigate(['/circuit-reservation/form', this.circuit.id]);
    } else {
      alert('Circuit non disponible pour réservation');
    }
  }

  getTagIcon(tag: string): string {
    const icons: {[key: string]: string} = {
      'Culture': '🏛️',
      'Nature': '🌳',
      'Détente': '😌',
      'Gastronomie': '🍴',
      'Aventure': '🧗'
    };
    return icons[tag] || '📍';
  }

  goBack() {
    this.router.navigate(['/circuits']);
  }

  getItineraryTags(itineraire: Itineraire): string[] {
    const tags: string[] = [];
    if (!itineraire) return tags;

    const lieu = (itineraire.lieu || '').toLowerCase();

    if (lieu.includes('musée') || lieu.includes('château') || lieu.includes('monument')) {
      tags.push('Culture');
    }
    if (lieu.includes('montagne') || lieu.includes('parc') || lieu.includes('nature')) {
      tags.push('Nature');
    }
    if (lieu.includes('plage') || lieu.includes('mer') || lieu.includes('lac')) {
      tags.push('Détente');
    }
    if (lieu.includes('restaurant') || lieu.includes('marché') || lieu.includes('dégustation')) {
      tags.push('Gastronomie');
    }

    return tags.slice(0, 2);
  }

  getDayLabel(day: number): string {
    const labels = ['Départ', 'Exploration', 'Découverte', 'Aventure', 'Détente', 'Culture', 'Gastronomie', 'Nature', 'Rencontres', 'Retour'];
    return labels[day - 1] || 'Journée spéciale';
  }

  getDayTitle(day: number): string {
    const firstItin = this.getItinerariesForDay(day)[0];
    if (firstItin) {
      return `Découverte de ${firstItin.ville}`;
    }
    return 'Journée libre';
  }

  getUniqueCitiesForDay(day: number): number {
    const itineraries = this.getItinerariesForDay(day);
    if (!itineraries || itineraries.length === 0) return 0;

    const cities = new Set<string>();
    itineraries.forEach(itin => {
      if (itin.ville) {
        cities.add(itin.ville.trim().toLowerCase());
      }
    });

    return cities.size;
  }

  getTimeForIndex(index: number): string {
    const times = [
      '09:00', '11:30', '14:00',
      '16:30', '19:00', '21:00'
    ];
    return times[index] || `${8 + index * 2}:00`;
  }

  isSatelliteView = false;

  getMapPoints() {
    const days = this.getUniqueDays();
    // Positions prédéfinies pour l'exemple
    const positions = [
      { x: 20, y: 30 },
      { x: 40, y: 50 },
      { x: 60, y: 35 },
      { x: 80, y: 60 },
      { x: 50, y: 75 }
    ];

    return days.map((day, index) => {
      const itineraries = this.getItinerariesForDay(day);
      const cities = [...new Set(itineraries.map(i => i.ville))];

      return {
        day,
        position: positions[index] || { x: 50, y: 50 },
        location: cities[0] || 'Destination',
        activities: itineraries.length,
        highlights: itineraries.slice(0, 2).map(i => i.lieu)
      };
    });
  }

  getRoutePath() {
    // Génère un chemin SVG basé sur les points
    const points = this.getMapPoints();
    if (points.length < 2) return '';

    let path = `M ${points[0].position.x}% ${points[0].position.y}% `;

    for (let i = 1; i < points.length; i++) {
      const prev = points[i-1];
      const curr = points[i];

      // Courbe de Bézier pour une route fluide
      const controlX = (prev.position.x + curr.position.x) / 2;
      path += `C ${controlX}% ${prev.position.y}%, ${controlX}% ${curr.position.y}%, ${curr.position.x}% ${curr.position.y}% `;
    }

    return path;
  }

  getTimelineProgress() {
    return ((this.activeDay - 1) / (this.circuit.duree - 1)) * 100;
  }

  getDistanceForDay(day: number): number {
    const itineraries = this.getItinerariesForDay(day);
    return itineraries.length * 15;
  }

  getDurationForDay(day: number): string {
    const itineraries = this.getItinerariesForDay(day);
    const hours = itineraries.length * 2;
    return `${hours}h`;
  }

  getHighlightsForDay(day: number) {
    const itineraries = this.getItinerariesForDay(day);
    return itineraries.slice(0, 3).map((itin, index) => ({
      icon: ['🏛️', '🎨', '🌳', '🍝', '🏰'][index] || '📍',
      text: itin.lieu.substring(0, 20) + (itin.lieu.length > 20 ? '...' : '')
    }));
  }

  getTotalCities(): number {
    if (!this.circuit.itineraires) return 0;
    const cities = new Set(this.circuit.itineraires.map(i => i.ville));
    return cities.size;
  }

  toggleMapView() {
    this.isSatelliteView = !this.isSatelliteView;
  }

  focusOnDay(day: number) {
    this.activeDay = day;
  }

  scrollToDayInTimeline(day: number) {
    // Logique pour faire défiler jusqu'au jour
  }

  getCitiesForDay(day: number): string[] {
    if (!this.circuit.itineraires) return [];

    const itineraries = this.getItinerariesForDay(day);
    if (!itineraries || itineraries.length === 0) return [];

    const cities = new Set<string>();
    itineraries.forEach(itin => {
      if (itin.ville && itin.ville.trim()) {
        cities.add(itin.ville.trim());
      }
    });

    return Array.from(cities);
  }

  getDayTags(day: number): string[] {
    const itineraries = this.getItinerariesForDay(day);
    if (!itineraries || itineraries.length === 0) return ['Détente'];

    const allTags = new Set<string>();
    itineraries.forEach(itin => {
      const tags = this.getItineraryTags(itin);
      tags.forEach(tag => allTags.add(tag));
    });

    return Array.from(allTags).slice(0, 3);
  }

  scrollToDay(day: number) {
    this.activeDay = day;
    const element = document.querySelector(`.timeline-stop[data-day="${day}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  map!: Map;
  mapMarkers: Marker[] = [];
  mapOptions: any;

  ngOnInit(): void {
    this.mapOptions = {
      layers: [
        tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        })
      ],
      zoom: 6,
      center: latLng(36.8065, 10.1815) // Tunis par défaut
    };
    this.loadCircuit();
    this.checkFavorite();

    // Options de la carte

  }

  onMapReady(map: Map) {
    this.map = map;
    this.updateMapMarkers();
  }

  updateMapMarkers() {
    if (!this.circuit || !this.circuit.itineraires) return;

    // Supprimer anciens marqueurs et couches
    this.layers = [];

    // Coordonnées des villes visitées
    const uniqueCities = this.getUniqueCitiesWithCoordinates();
    const routePoints: [number, number][] = [];

    // Ajouter un marqueur pour chaque ville unique
    uniqueCities.forEach((city: any) => {
      const isActiveDay = this.isCityInDay(city.name, this.activeDay);

      const m = marker([city.lat, city.lng], {
        icon: icon({
          iconUrl: 'assets/marker-icon.png',
          shadowUrl: 'assets/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41]
        })
      }).bindPopup(`
      <div class="leaflet-popup-content">
        <b>${city.name}</b><br>
        <small>Visite(s) : ${city.visitCount}</small>
      </div>
    `);

      this.layers.push(m);
      routePoints.push([city.lat, city.lng]);
    });

    // Ajouter la ligne de trajet
    if (routePoints.length > 1) {
      this.routeLayer = polyline(routePoints, {
        color: '#2563eb',
        weight: 4,
        opacity: 0.7,
        dashArray: '10, 10'
      });
      this.layers.push(this.routeLayer);
    }

    // Ajuster la vue pour voir tous les marqueurs
    if (uniqueCities.length > 0) {
      setTimeout(() => {
        if (this.map) {
          const bounds = (window as any).L.latLngBounds(routePoints);
          this.map.fitBounds(bounds.pad(0.1));
        }
      }, 500);
    }
  }

  getFakeCoordinates(city: string) {
    const cityLower = city?.toLowerCase() || '';
    if (cityLower.includes('tunis')) return { lat: 36.8065, lng: 10.1815 };
    if (cityLower.includes('sousse')) return { lat: 35.8256, lng: 10.6084 };
    if (cityLower.includes('sfax')) return { lat: 34.7406, lng: 10.7603 };
    return { lat: 36.8 + Math.random(), lng: 10.1 + Math.random() };
  }

  getUniqueCitiesWithCoordinates() {
    if (!this.circuit.itineraires) return [];

    const citiesMap: { [key: string]: {
        name: string;
        lat: number;
        lng: number;
        visitCount: number;
        days: number[];
      }} = {};

    this.circuit.itineraires.forEach(itin => {
      if (!itin.ville) return;

      const cityName = itin.ville.trim();
      const coords = this.getFakeCoordinates(cityName);

      if (citiesMap[cityName]) {
        citiesMap[cityName].visitCount += 1;
      } else {
        citiesMap[cityName] = {
          name: cityName,
          lat: coords.lat,
          lng: coords.lng,
          visitCount: 1,
          days: this.getDaysForCity(cityName)
        };
      }
    });

    return Object.values(citiesMap);
  }

  getDaysForCity(cityName: string): number[] {
    if (!this.circuit.itineraires) return [];

    const days = new Set<number>();
    this.circuit.itineraires.forEach(itin => {
      if (itin.ville?.trim() === cityName.trim() && itin.jour) {
        days.add(itin.jour);
      }
    });

    return Array.from(days);
  }

  isCityInDay(cityName: string, day: number): boolean {
    const days = this.getDaysForCity(cityName);
    return days.includes(day);
  }

  zoomIn() {
    if (this.map) {
      this.map.zoomIn();
    }
  }

  zoomOut() {
    if (this.map) {
      this.map.zoomOut();
    }
  }

  resetMapView() {
    if (this.map) {
      this.map.setView([36.8065, 10.1815], 6);
    }
  }

  getDayDistance(day: number): string {
    const itineraries = this.getItinerariesForDay(day);
    return (itineraries.length * 20).toString();
  }

  protected readonly control = control;

  // Nouvelle méthode pour rediriger vers le formulaire de réservation
  goToReservationPage() {
    if (this.circuit?.id) {
      this.router.navigate(['/circuit-reservation/form', this.circuit.id]);
    } else {
      alert('Circuit non disponible pour réservation');
    }
  }

  faqOpenStates: boolean[] = [false, false, false, false, false];

  toggleFaq(index: number): void {
    this.faqOpenStates[index] = !this.faqOpenStates[index];
  }

  getFaqClass(index: number): string {
    return this.faqOpenStates[index] ? 'open' : 'closed';
  }

  getCircuitTypeClass(): string {
    const type = this.circuit?.typeCircuit?.toLowerCase();
    return type || 'culturel';
  }

  shareCircuit() {
    const url = window.location.href;
    const text = `Découvrez le circuit ${this.circuit.nom} sur TravelX !`;

    if (navigator.share) {
      navigator.share({
        title: this.circuit.nom,
        text: text,
        url: url
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Lien copié dans le presse-papier !');
    }
  }

  updateTravelers(change: number) {
    const newCount = this.bookingData.travelers + change;
    if (newCount >= 1 && newCount <= 10) {
      this.bookingData.travelers = newCount;
    }
  }
}

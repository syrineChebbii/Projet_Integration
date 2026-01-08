// circuit-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Circuit, CircuitService, Itineraire } from '../../services/circuit.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-circuit-detail',
  templateUrl: './circuit-detail.component.html',
  styleUrls: ['./circuit-detail.component.css'],
  imports: [CommonModule, FormsModule]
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
    'Aventure': 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop',
    'Détente': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
    'Culture': 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop',
    'Gastronomie': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop',
    'Nature': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
    'default': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private circuitService: CircuitService
  ) { }

  ngOnInit(): void {
    this.loadCircuit();
    this.checkFavorite();
  }

  loadCircuit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Circuit non trouvé';
      this.isLoading = false;
      return;
    }

    this.circuitService.getCircuitById(+id).subscribe({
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
    return this.circuitImages[this.getCircuitTypeText() as keyof typeof this.circuitImages] || this.circuitImages.default;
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
    console.log('Réservation soumise:', {
      circuitId: this.circuit.id,
      circuitName: this.circuit.nom,
      ...this.bookingData
    });

    // Simulation d'envoi
    alert(`Réservation enregistrée pour "${this.circuit.nom}"!\n\n${this.bookingData.travelers} voyageur(s)\nDate: ${this.bookingData.startDate}`);

    this.closeBookingModal();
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
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; // Ajoutez ActivatedRoute
import { HotelDTO, HotelService } from '../../services/hotel.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hotel-form',
  templateUrl: './hotel-form.component.html',
  styleUrls: ['./hotel-form.component.css'],
  imports: [CommonModule, FormsModule]
})
export class HotelFormComponent implements OnInit {
  hotel: HotelDTO = {
    name: '',
    address: '',
    city: '',
    country: '',
    pricePerNight: 0,
    description: ''
  };

  hotelId: number | null = null; // Pour stocker l'ID en mode édition
  isEditMode = false;
  showPreview = false;
  isSaving = false;
  hotelsCount = 0;
  averagePrice = 0;
  countriesCount = 0;
  hotels: HotelDTO[] = [];

  constructor(
    private hotelService: HotelService,
    private router: Router,
    private route: ActivatedRoute // Injectez ActivatedRoute
  ) {}

  ngOnInit() {
    // Vérifiez si nous sommes en mode édition
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.hotelId = +id;
        this.loadHotel(this.hotelId);
      }
    });

    this.loadHotelStats();
  }

  // Méthode pour charger un hôtel spécifique
  loadHotel(id: number) {
    this.hotelService.getHotelById(id).subscribe(
      data => {
        this.hotel = data;
      },
      err => {
        console.error('Erreur de chargement de l\'hôtel:', err);
        alert('Impossible de charger l\'hôtel. Retour à la liste.');
        this.router.navigate(['/admin/hotels']);
      }
    );
  }

  loadHotelStats() {
    this.hotelService.getAllHotels().subscribe(
      data => {
        this.hotels = data;
        this.hotelsCount = data.length;
        this.averagePrice = this.calculateAveragePrice(data);
        this.countriesCount = this.countUniqueCountries(data);
      },
      err => console.error(err)
    );
  }

  calculateAveragePrice(hotels: HotelDTO[]): number {
    if (hotels.length === 0) return 0;
    const total = hotels.reduce((sum, h) => sum + h.pricePerNight, 0);
    return Math.round(total / hotels.length);
  }

  countUniqueCountries(hotels: HotelDTO[]): number {
    const countries = new Set(hotels.map(h => h.country));
    return countries.size;
  }

  saveHotel() {
    if (!this.isFormValid()) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    this.isSaving = true;

    if (this.isEditMode && this.hotelId) {
      // MODE ÉDITION : mettre à jour l'hôtel existant
      this.hotelService.updateHotel(this.hotelId, this.hotel).subscribe(
        () => {
          this.isSaving = false;
          alert('Hôtel mis à jour avec succès !');
          this.router.navigate(['/admin/hotels']);
        },
        err => {
          console.error(err);
          this.isSaving = false;
          alert('Erreur lors de la mise à jour de l\'hôtel');
        }
      );
    } else {
      // MODE AJOUT : créer un nouvel hôtel
      this.hotelService.createHotel(this.hotel).subscribe(
        () => {
          this.isSaving = false;
          alert('Hôtel créé avec succès !');
          this.router.navigate(['/admin/hotels']);
        },
        err => {
          console.error(err);
          this.isSaving = false;
          alert('Erreur lors de l\'enregistrement de l\'hôtel');
        }
      );
    }
  }

  isFormValid(): boolean {
    return !!this.hotel.name && !!this.hotel.address &&
      !!this.hotel.city && !!this.hotel.country &&
      this.hotel.pricePerNight > 0;
  }

  getPriceCategory(): string {
    const price = this.hotel.pricePerNight || 0;
    if (price < 100) return 'Économique';
    if (price < 200) return 'Confort';
    if (price < 300) return 'Premium';
    return 'Luxe';
  }

  getPriceCategoryClass(): string {
    const price = this.hotel.pricePerNight || 0;
    if (price < 100) return 'economic';
    if (price < 200) return 'comfort';
    if (price < 300) return 'premium';
    return 'luxury';
  }

  updatePriceCategory() {
    // Cette méthode est appelée lorsque le prix change
  }

  previewHotel() {
    if (this.isFormValid()) {
      this.showPreview = true;
    }
  }

  getCityImage(city: string): string {
    const cityImages: { [key: string]: string } = {
      'paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop',
      'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=400&fit=crop',
      'londres': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop',
      'tokyo': 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop',
      'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop'
    };

    const normalizedCity = city?.toLowerCase() || '';
    for (const key in cityImages) {
      if (normalizedCity.includes(key)) {
        return cityImages[key];
      }
    }

    return 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop';
  }
}

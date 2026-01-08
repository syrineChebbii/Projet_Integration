import { Component, OnInit } from '@angular/core';
import { HotelDTO, HotelService } from '../../services/hotel.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotel-list',
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.css'],
  imports: [CommonModule, FormsModule]
})
export class HotelAdminComponent implements OnInit {
  hotels: HotelDTO[] = [];
  filteredHotels: HotelDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;

  constructor(private hotelService: HotelService, private router: Router) {}

  ngOnInit(): void {
    this.loadHotels();
  }

  loadHotels() {
    this.hotelService.getAllHotels().subscribe(
      data => {
        this.hotels = data;
        this.filteredHotels = [...this.hotels];
        this.updatePagination();
      },
      err => console.error(err)
    );
  }

  filterHotels(event: any) {
    this.searchTerm = event.target.value.toLowerCase();
    this.filteredHotels = this.hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(this.searchTerm) ||
      hotel.city.toLowerCase().includes(this.searchTerm) ||
      hotel.country.toLowerCase().includes(this.searchTerm)
    );
    this.currentPage = 1;
    this.updatePagination();
  }

  sortHotels(event: any) {
    const sortBy = event.target.value;
    this.filteredHotels.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'price') return a.pricePerNight - b.pricePerNight;
      if (sortBy === 'city') return a.city.localeCompare(b.city);
      return 0;
    });
  }

  deleteHotel(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet hôtel ? Cette action est irréversible.')) {
      this.hotelService.deleteHotel(id).subscribe(() => {
        this.loadHotels();
      });
    }
  }

  // Méthodes utilitaires
  getUniqueCountries(): number {
    const countries = new Set(this.hotels.map(hotel => hotel.country));
    return countries.size;
  }

  getUniqueCities(): number {
    const cities = new Set(this.hotels.map(hotel => hotel.city));
    return cities.size;
  }

  getAveragePrice(): number {
    if (this.hotels.length === 0) return 0;
    const total = this.hotels.reduce((sum, hotel) => sum + hotel.pricePerNight, 0);
    return total / this.hotels.length;
  }

  // Fonction améliorée pour obtenir les images d'hôtel
  getHotelImage(city: string, country?: string): string {
    // Ajouter la Tunisie à la liste des pays
    const countryImages: { [key: string]: string[] } = {
      'France': [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80'
      ],
      'Tunisie': [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80'
      ],
      'Espagne': [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80'
      ],
      'Italie': [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80'
      ],
      'Portugal': [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80'
      ],
      'Allemagne': [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80'
      ],
      'Royaume-Uni': [
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80'
      ],
      'États-Unis': [
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80'
      ],
      'Canada': [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80'
      ],
      'Japon': [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80'
      ],
      'Australie': [
        'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80'
      ]
    };

    // Si le pays est spécifié et existe dans notre liste
    if (country && countryImages[country]) {
      const images = countryImages[country];
      // Générer un index basé sur la ville
      const index = Math.abs(this.hashString(city + country)) % images.length;
      return images[index];
    }

    // Fallback pour tous les pays (y compris ceux non listés)
    const allHotelImages = [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&q=80'
    ];

    const seed = country ? city + country : city;
    const index = Math.abs(this.hashString(seed)) % allHotelImages.length;
    return allHotelImages[index];
  }

  // Fonction utilitaire pour convertir une chaîne en hash
  hashString(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return hash;
  }

  // Gestionnaire d'erreur pour les images
  handleImageError(event: any) {
    console.log('Erreur de chargement d\'image, utilisation d\'une image par défaut');
    // Images par défaut garanties
    const fallbackImages = [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=500&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=500&fit=crop&q=80'
    ];
    const randomIndex = Math.floor(Math.random() * fallbackImages.length);
    event.target.src = fallbackImages[randomIndex];
    event.target.onerror = null; // Éviter les boucles infinies
  }

  // Version alternative utilisant Picsum.photos (plus fiable)
  getHotelImagePicsum(city: string, country?: string): string {
    // Liste d'IDs d'images fiables de Picsum
    const imageIds = [1011, 1015, 1018, 1019, 1020, 1021, 1022, 1023, 1024, 1025, 1026, 1027, 1028, 1029, 1030];
    const seed = country ? city + country : city;
    const hash = Math.abs(this.hashString(seed));
    const imageId = imageIds[hash % imageIds.length];
    return `https://picsum.photos/id/${imageId}/800/500`;
  }

  getPriceCategory(price: number): string {
    if (price < 100) return 'Économique';
    if (price < 200) return 'Confort';
    if (price < 300) return 'Premium';
    return 'Luxe';
  }

  // Méthodes pour les actions
  addHotel() {
    this.router.navigate(['/admin/hotels/add']);
  }

  editHotel(id: number) {
    this.router.navigate(['/admin/hotels/edit', id]);
  }

  viewHotel(id: number) {
    this.router.navigate(['/admin/hotels', id]);
  }

  // Pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.filteredHotels.length / this.itemsPerPage);
  }

  get paginatedHotels(): HotelDTO[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredHotels.slice(startIndex, endIndex);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
}

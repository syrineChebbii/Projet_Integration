import { Component, OnInit } from '@angular/core';
import { ItineraryService } from '../../services/itinerary.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-itinerary',
  templateUrl: './itinerary.component.html',
  styleUrls: ['./itinerary.component.css']
})
export class ItineraryComponent implements OnInit {
  startDate: string = '';
  endDate: string = '';
  typeCircuit: string = 'CULTUREL';
  itinerary: any = null;
  minDate: string;

  // Pour gérer le last dans le template
  isLastItem: boolean = false;

  constructor(private itineraryService: ItineraryService) {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    this.startDate = this.formatDate(new Date());
    this.endDate = this.formatDate(nextWeek);
  }

  searchItinerary() {
    if (!this.startDate || !this.endDate) {
      console.error('Les dates sont requises');
      return;
    }

    const requestData = {
      startDate: this.startDate,
      endDate: this.endDate,
      typeCircuit: this.typeCircuit
    };

    console.log('Recherche avec:', requestData);

    this.itineraryService.getOptimizedItinerary(requestData).subscribe({
      next: (res) => {
        this.itinerary = res;
        console.log('Itinéraire trouvé:', res);
      },
      error: (err) => {
        console.error('Erreur lors de la recherche:', err);
        // Gérer l'erreur (afficher un message, etc.)
      }
    });
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Méthodes améliorées
  getDayForLieu(lieu: any, index: number): number {
    // Si l'itinerary a des journées organisées
    if (this.itinerary?.journees) {
      for (const journee of this.itinerary.journees) {
        if (journee.lieux?.includes(lieu)) {
          return journee.numeroJour;
        }
      }
    }
    // Sinon, retourne l'index + 1 comme jour par défaut
    return index + 1;
  }

  getDescriptionForLieu(lieu: string): string {
    // Vous pouvez avoir un mapping de descriptions
    const descriptions: { [key: string]: string } = {
      'Paris': 'Découvrez la ville lumière et ses monuments emblématiques',
      'Lyon': 'Explorez la capitale gastronomique de la France',
      'Marseille': 'Profitez du soleil méditerranéen et du Vieux-Port',
      // Ajoutez d'autres lieux...
    };

    return descriptions[lieu] || `Visite de ${lieu} - Une expérience unique vous attend`;
  }

  // Pour vérifier si c'est le dernier élément dans *ngFor
  checkIsLast(index: number, array: any[]): boolean {
    return index === array.length - 1;
  }

  // Dans votre composant TypeScript, ajoutez ces propriétés :
  passengers = '2';
  budget = 'moyen';

// Méthode pour naviguer vers la page d'accueil
  goHome() {
    // Implémentez la navigation vers la page d'accueil si nécessaire
  }
  // Ajoutez ces méthodes à votre classe ItineraryComponent

  calculateDuration(): number {
    if (!this.startDate || !this.endDate) return 0;

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays + 1; // Inclure le jour de départ
  }

  formatDisplayDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  getActivityIcon(index: number): string {
    const icons = [
      'fa-landmark',
      'fa-utensils',
      'fa-hiking',
      'fa-camera',
      'fa-shopping-bag',
      'fa-theater-masks',
      'fa-swimming-pool'
    ];
    return icons[index % icons.length];
  }

  getSuggestedTime(index: number): string {
    const times = ['09:00', '11:00', '14:00', '16:00', '19:00'];
    return times[index % times.length] + ' - ' + times[(index + 1) % times.length];
  }

  getTagsForLieu(lieu: string): string[] {
    const tagsMap: { [key: string]: string[] } = {
      'Paris': ['Culture', 'Histoire', 'Gastronomie'],
      'Lyon': ['Gastronomie', 'Histoire', 'Patrimoine'],
      'Marseille': ['Mer', 'Culture', 'Détente'],
      'Nice': ['Plage', 'Soleil', 'Art'],
      'Bordeaux': ['Vin', 'Architecture', 'Gastronomie']
    };

    return tagsMap[lieu] || ['Découverte', 'Aventure'];
  }

  calculateNights(): number {
    return this.calculateDuration() - 1;
  }

  calculateMeals(): number {
    return this.calculateDuration() * 3; // 3 repas par jour
  }

  getTransportType(): string {
    switch (this.typeCircuit) {
      case 'AVENTURE': return '4x4';
      case 'DETENTE': return 'Voiture privée';
      case 'GASTRONOMIQUE': return 'Minibus';
      default: return 'Train/Taxi';
    }
  }

  selectSuggestion(type: string): void {
    this.typeCircuit = type;

    // Définir des dates par défaut selon le type
    const today = new Date();
    const endDate = new Date(today);

    switch (type) {
      case 'CULTUREL':
        endDate.setDate(today.getDate() + 7);
        break;
      case 'AVENTURE':
        endDate.setDate(today.getDate() + 3);
        break;
      case 'DETENTE':
        endDate.setDate(today.getDate() + 5);
        break;
      default:
        endDate.setDate(today.getDate() + 4);
    }

    this.startDate = this.formatDate(today);
    this.endDate = this.formatDate(endDate);

    // Lancer la recherche automatiquement
    setTimeout(() => this.searchItinerary(), 500);
  }

  getActivityType(index: number): string {
    const types = ['Visite guidée', 'Repas', 'Randonnée', 'Photo', 'Shopping', 'Spectacle'];
    return types[index % types.length];
  }

  getEstimatedCost(index: number): string {
    const costs = ['Gratuit', '15-30€', '30-50€', '50-100€', '100€+'];
    return costs[index % costs.length];
  }
}

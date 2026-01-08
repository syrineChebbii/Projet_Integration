// circuit-list-user.component.ts
import { Component, OnInit } from '@angular/core';
import {Circuit, CircuitService, Itineraire} from '../../services/circuit.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Router, RouterModule} from '@angular/router';
import {AiService} from '../../services/ai.service';
import {FavoriService} from '../../services/favoris.service';
import {AuthService} from '../../services/auth.service';

@Component({
  selector: 'app-circuit-list-user',
  templateUrl: './circuit-list-user.component.html',
  styleUrls: ['./circuit-list-user.component.css'],
  imports: [CommonModule, FormsModule,RouterModule]
})
export class CircuitListUserComponent implements OnInit {
  circuits: Circuit[] = [];
  filteredCircuits: Circuit[] = [];
  loadingAI: boolean = false;
  // Filtres
  searchTerm: string = '';
  activeTag: string = '';
  sortBy: string = 'popular';
  suggestions: any[] = [];
  // Tags de filtrage
  filterTags = ['Tous', 'Aventure', 'Détente', 'Culture', 'Gastronomie', 'Nature', 'Romantique', 'Famille'];

  // Favoris (simulés)
  favoriteCircuitIds: number[] = [];
  userId!: number;

  favoris: number[] = [];
  // Images par défaut selon le type de circuit
  circuitImages = {
    'Aventure': 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&auto=format&fit=crop',
    'Détente': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
    'Culture': 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop',
    'Gastronomie': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop',
    'Nature': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop',
    'default': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&auto=format&fit=crop'
  };

  constructor(private circuitService: CircuitService, private router: Router,private aiService: AiService,  private favoriService: FavoriService,private authService: AuthService

  ) { }

  ngOnInit(): void {
    this.loadCircuits();

    const user = localStorage.getItem('user');
    if (user) {
      this.userId = JSON.parse(user).id;
    } else {
      this.userId = 0;
    }

    this.favoriteCircuitIds = [];
  }
  loadUserFavoris() {
    const userId = this.authService.getUserId(); // méthode pour récupérer l'ID connecté
    // si tu as un endpoint pour récupérer les favoris :
    // this.favoriService.getFavoris(userId).subscribe(ids => this.favoris = ids);
    // sinon on commence vide et on remplit au toggle
  }
  isFavorite(circuit: Circuit): boolean {
    return this.favoris.includes(circuit.id!);
  }

  loadCircuits() {
    this.circuitService.getAllCircuits().subscribe({
      next: (data) => {
        const transformed = data.map(circuit => ({
          ...circuit,
          rating: this.generateStableRating(circuit.id), // Ajoutez un rating stable
          itineraires: circuit.itineraires.map(itin => ({
            ville: itin.ville,
            lieu: itin.lieu,
            ordre: itin.ordre,
            jour: itin.jour ?? 1,
            description: itin.description ?? ''
          }))
        }));

        this.circuits = transformed;
        this.filteredCircuits = [...transformed];
        this.applyFilters();
      },
      error: (err) => console.error('Erreur:', err)
    });
  }

  generateStableRating(id?: number): string {
    if (!id) return '4.5';
    const seed = id % 10;
    return (4.0 + (seed / 10)).toFixed(1);
  }




  // === FILTRES ET TRI ===
  applyFilters() {
    let filtered = [...this.circuits];
// Trier les favoris en haut
    filtered.sort((a, b) => {
      const aFav = this.isFavorite(a) ? 1 : 0;
      const bFav = this.isFavorite(b) ? 1 : 0;

      // Si les deux sont favoris ou non, on ne change rien ici
      if (aFav === bFav) return 0;

      // Sinon, celui qui est favori passe en premier
      return bFav - aFav;
    });

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(circuit =>
        circuit.nom.toLowerCase().includes(term) ||
        circuit.description.toLowerCase().includes(term) ||
        circuit.itineraires?.some(itin =>
          itin.ville.toLowerCase().includes(term) ||
          itin.lieu.toLowerCase().includes(term)
        )
      );
    }

    // Filtre par tag
    if (this.activeTag && this.activeTag !== 'Tous') {
      filtered = filtered.filter(circuit =>
        this.getCircuitTypeText(circuit) === this.activeTag
      );
    }

    // Tri avec favoris en haut
    filtered.sort((a, b) => {
      const aFav = this.isFavorite(a) ? 1 : 0;
      const bFav = this.isFavorite(b) ? 1 : 0;

      // Met les favoris en haut
      if (bFav - aFav !== 0) return bFav - aFav;

      // Sinon tri secondaire selon sortBy
      switch (this.sortBy) {
        case 'duration': return a.duree - b.duree;
        case 'duration-desc': return b.duree - a.duree;
        case 'price': return a.prix - b.prix;
        case 'price-desc': return b.prix - a.prix;
        case 'name': return a.nom.localeCompare(b.nom);
        case 'popular':
        default:
          // Popularité simulée
          const scoreA = (a.duree * 10) + (a.itineraires?.length || 0);
          const scoreB = (b.duree * 10) + (b.itineraires?.length || 0);
          return scoreB - scoreA;
      }
    });

    this.filteredCircuits = filtered;
  }


  filterByTag(tag: string) {
    this.activeTag = this.activeTag === tag ? '' : tag;
    this.applyFilters();
  }

  resetFilters() {
    this.searchTerm = '';
    this.activeTag = '';
    this.sortBy = 'popular';
    this.filteredCircuits = [...this.circuits];
  }

  // === UTILITAIRES ===
  getCircuitType(circuit: Circuit): string {
    // Détermine le type de circuit basé sur sa durée, prix et description
    if (circuit.duree > 7) return 'aventure';
    if (circuit.prix < 300) return 'nature';
    if (circuit.description.toLowerCase().includes('gastronom') ||
      circuit.description.toLowerCase().includes('vin')) return 'gastronomie';
    if (circuit.description.toLowerCase().includes('plage') ||
      circuit.description.toLowerCase().includes('mer')) return 'détente';
    if (circuit.description.toLowerCase().includes('château') ||
      circuit.description.toLowerCase().includes('musée')) return 'culture';
    return 'nature';
  }

  getCircuitTypeText(circuit: Circuit): string {
    const type = this.getCircuitType(circuit);
    return type.charAt(0).toUpperCase() + type.slice(1);
  }

  getCircuitImage(circuit: Circuit): string {
    const type = this.getCircuitType(circuit);
    return (this.circuitImages as any)[this.getCircuitTypeText(circuit)] || this.circuitImages.default;
  }

  getRandomRating(): string {
    return (Math.random() * 0.5 + 4.5).toFixed(1);
  }

  getGroupSize(circuit: Circuit): string {
    if (circuit.duree > 10) return 'Petit (8-12)';
    if (circuit.prix > 1000) return 'Privé';
    return 'Moyen (15-20)';
  }

  getDifficulty(circuit: Circuit): string {
    if (circuit.duree > 7) return 'Intermédiaire';
    if (circuit.duree > 3) return 'Facile';
    return 'Très facile';
  }

  truncateText(text: string, limit: number): string {
    if (!text) return '';
    if (text.length <= limit) return text;
    return text.substring(0, limit) + '...';
  }

  getTotalDuration(): number {
    return this.circuits.reduce((sum, circuit) => sum + circuit.duree, 0);
  }

  getDestinationsCount(): number {
    const destinations = new Set<string>();
    this.circuits.forEach(circuit => {
      circuit.itineraires?.forEach(itin => destinations.add(itin.ville));
    });
    return destinations.size;
  }

  // === NOUVELLES FONCTIONS POUR L'ITINÉRAIRE AMÉLIORÉ ===

  calculateTotalDistance(circuit: Circuit): number {
    // Simulation de calcul de distance basée sur le nombre d'étapes
    if (!circuit.itineraires || circuit.itineraires.length === 0) return 0;

    // Distance approximative : environ 50km par étape
    const baseDistance = circuit.itineraires.length * 50;

    // Ajustement selon la durée
    const adjustedDistance = baseDistance * (circuit.duree / 5);

    return Math.round(adjustedDistance);
  }

  getItineraryTags(itineraire: Itineraire): string[] {
    // Retourne des tags basés sur le lieu et la ville
    const tags: string[] = [];

    if (itineraire.lieu) {
      const lieu = itineraire.lieu.toLowerCase();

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
    }

    // Limite à 3 tags maximum
    return tags.slice(0, 3);
  }

  getHighlights(circuit: Circuit): string[] {
    // Retourne les points forts du circuit
    const highlights: string[] = [];

    // Points forts basés sur les caractéristiques du circuit
    if (circuit.duree >= 7) {
      highlights.push('Voyage immersif');
    }

    if (circuit.prix > 800) {
      highlights.push('Expérience premium');
    }

    if (circuit.itineraires && circuit.itineraires.length > 5) {
      highlights.push('Multi-destinations');
    }

    // Points forts basés sur le type de circuit
    const type = this.getCircuitType(circuit);
    switch(type) {
      case 'aventure':
        highlights.push('Activités outdoor', 'Défis sportifs');
        break;
      case 'détente':
        highlights.push('Détente garantie', 'Cadre paradisiaque');
        break;
      case 'culture':
        highlights.push('Patrimoine riche', 'Visites guidées');
        break;
      case 'gastronomie':
        highlights.push('Saveurs locales', 'Dégustations exclusives');
        break;
      case 'nature':
        highlights.push('Faune et flore', 'Écotourisme');
        break;
    }

    // Points forts basés sur les itinéraires
    if (circuit.itineraires) {
      const hasMajorCity = circuit.itineraires.some(itin =>
        ['Paris', 'Rome', 'Londres', 'Barcelone', 'New York', 'Tokyo'].includes(itin.ville)
      );
      if (hasMajorCity) {
        highlights.push('Capitale incontournable');
      }

      const hasUnescoSite = circuit.itineraires.some(itin =>
          itin.lieu && (
            itin.lieu.includes('UNESCO') ||
            itin.lieu.includes('Patrimoine mondial')
          )
      );
      if (hasUnescoSite) {
        highlights.push('Site UNESCO');
      }
    }

    // Limite à 4 points forts maximum
    return highlights.slice(0, 4);
  }

  viewItineraryDetails(circuit: Circuit) {
    console.log('Voir itinéraire complet:', circuit);
    alert(`Affichage de l'itinéraire complet de "${circuit.nom}"\n\nNombre total d'étapes: ${circuit.itineraires?.length || 0}\nDistance estimée: ${this.calculateTotalDistance(circuit)} km`);

    // Optionnel: navigation vers une page dédiée à l'itinéraire
    // this.router.navigate(['/circuits', circuit.id, 'itinerary']);
  }

  // === ACTIONS UTILISATEUR ===






  bookCircuit(circuit: Circuit) {
    console.log('Réserver:', circuit);
    alert(`Réservation de "${circuit.nom}" - Redirection vers le formulaire de réservation`);
  }
  getJourForItinerary(itineraire: Itineraire): number | null {
    return itineraire?.jour || null;
  }

// === NOUVELLES FONCTIONS POUR LE DESIGN ENRICHIE ===

  getCircuitTags(circuit: Circuit): string[] {
    const tags = [this.getCircuitTypeText(circuit)];

    if (circuit.duree > 10) tags.push('Long séjour');
    if (circuit.prix < 300) tags.push('Bon marché');
    if (circuit.prix > 1000) tags.push('Luxe');
    if (circuit.itineraires && circuit.itineraires.length > 8) tags.push('Multi-destinations');

    return tags.slice(0, 3);
  }

  getGroupSizeNumber(circuit: Circuit): string {
    if (circuit.duree > 10) return '12';
    if (circuit.prix > 1000) return '4';
    return '20';
  }

  getDifficultyLevel(circuit: Circuit): string {
    if (circuit.duree > 7) return '3/5';
    if (circuit.duree > 3) return '2/5';
    return '1/5';
  }

  getAccommodationCount(circuit: Circuit): number {
    // Retourne le nombre de nuits (durée - 1)
    return Math.max(0, circuit.duree - 1);
  }

  getTagIcon(tag: string): string {
    const icons: {[key: string]: string} = {
      'Culture': '🏛️',
      'Nature': '🌳',
      'Détente': '😌',
      'Gastronomie': '🍴',
      'Aventure': '🧗',
      'Histoire': '📜',
      'Art': '🎨',
      'Sports': '⚽'
    };
    return icons[tag] || '📍';
  }

  getHighlightIcon(highlight: string): string {
    const icons: {[key: string]: string} = {
      'Voyage immersif': '🌍',
      'Expérience premium': '⭐',
      'Multi-destinations': '🗺️',
      'Activités outdoor': '🚵',
      'Défis sportifs': '🏆',
      'Détente garantie': '😌',
      'Cadre paradisiaque': '🏝️',
      'Patrimoine riche': '🏰',
      'Visites guidées': '👨‍🏫',
      'Saveurs locales': '🍷',
      'Dégustations exclusives': '🥂',
      'Faune et flore': '🐾',
      'Écotourisme': '🌱',
      'Capitale incontournable': '🏙️',
      'Site UNESCO': '🏛️'
    };
    return icons[highlight] || '✨';
  }

  getHighlightDescription(highlight: string): string {
    const descriptions: {[key: string]: string} = {
      'Voyage immersif': 'Plongez au cœur de la culture locale',
      'Expérience premium': 'Services et hébergements de qualité supérieure',
      'Multi-destinations': 'Explorez plusieurs villes et régions',
      'Activités outdoor': 'Activités en plein air incluses',
      'Défis sportifs': 'Pour les amateurs de sensations fortes',
      'Détente garantie': 'Moments de repos et de bien-être',
      'Cadre paradisiaque': 'Dans les plus beaux paysages',
      'Patrimoine riche': 'Découverte du patrimoine historique',
      'Visites guidées': 'Avec guides experts locaux',
      'Saveurs locales': 'Découverte culinaire authentique',
      'Dégustations exclusives': 'Accès à des expériences uniques',
      'Faune et flore': 'Observation de la biodiversité locale',
      'Écotourisme': 'Voyage respectueux de l\'environnement',
      'Capitale incontournable': 'Visite des principales capitales',
      'Site UNESCO': 'Patrimoine mondial de l\'UNESCO'
    };
    return descriptions[highlight] || 'Avantage exclusif de ce circuit';
  }

  getCountByTag(tag: string): number {
    if (tag === 'Tous') return this.circuits.length;

    return this.circuits.filter(circuit =>
      this.getCircuitTypeText(circuit) === tag
    ).length;
  }

  viewDetails(circuit: Circuit) {
    // Naviguer vers la page de détails avec l'ID du circuit
    if (circuit.id) {
      this.router.navigate(['/circuits', circuit.id]);
    } else {
      console.error('Circuit ID manquant:', circuit);
      alert('Impossible d\'afficher les détails: ID du circuit manquant');
    }
  }

  getOptimizedItineraries() {
    this.loadingAI = true;

    // Préparer des préférences par défaut ou selon filtres
    const prefs: {
      maxBudget: number;
      startDate: string;
      endDate: string;
      circuitType: "CULTUREL" | "AVENTURE" | "DETENTE";
    } = {
      maxBudget: 2000,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
      circuitType: "CULTUREL" // respecter la casse exacte
    };


    this.aiService.getTopItineraries(prefs).subscribe({
      next: (data) => {
        this.suggestions = data;
        this.loadingAI = false;

        // Optionnel: afficher un modal ou rediriger vers une page dédiée
        console.log('Itinéraires optimisés:', data);
        alert(`Trouvé ${data.length} itinéraires optimisés !`);
      },
      error: (err: any) => {
        console.error(err);
        this.loadingAI = false;
        alert('Erreur lors de la récupération des itinéraires optimisés');
      }

    });
  }

  goHome() {
    this.router.navigate(['/']);
  }
  toggleFavorite(circuit: Circuit) {
    if (!circuit.id) {
      console.error('Circuit ID manquant');
      return;
    }

    // Récupérer l'ID utilisateur
    let userId = this.authService.getUserId();

    // Si userId est null, essayez une autre méthode
    if (!userId) {
      const user = this.authService.getCurrentUserFromStorage();
      userId = user?.id || null;
    }

    const circuitId = Number(circuit.id);
    console.log('userId:', userId, 'circuitId:', circuitId);

    // Vérifier si l'utilisateur est connecté
    if (!userId) {
      console.warn('Utilisateur non connecté');
      alert('Veuillez vous connecter pour ajouter aux favoris');
      this.router.navigate(['/login']);
      return;
    }

    // Vérifier si userId est valide
    const numericUserId = Number(userId);
    if (isNaN(numericUserId) || numericUserId <= 0) {
      console.error('User ID invalide:', userId);
      return;
    }

    this.favoriService.toggleFavori(numericUserId, circuitId).subscribe({
      next: () => {
        // Mise à jour locale du tableau favoris
        if (this.isFavorite(circuit)) {
          // Retirer des favoris
          this.favoris = this.favoris.filter(id => id !== circuitId);
          console.log('Circuit retiré des favoris');
        } else {
          // Ajouter aux favoris
          this.favoris.push(circuitId);
          console.log('Circuit ajouté aux favoris');
        }
      },
      error: (err) => console.error("Impossible de mettre à jour les favoris", err)
    });
  }


}

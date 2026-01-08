import { Component, OnInit } from '@angular/core';
import { Circuit, CircuitService } from '../../services/circuit.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TruncatePipe } from '../../services/truncate.pipe';

@Component({
  selector: 'app-circuit-list',
  templateUrl: './circuit-list.component.html',
  styleUrls: ['./circuit-list.component.css'],
  imports: [CommonModule, FormsModule, RouterLink, TruncatePipe]
})
export class CircuitListComponent implements OnInit {
  circuits: Circuit[] = [];
  filteredCircuits: Circuit[] = [];

  // Filtres
  searchTerm: string = '';
  durationFilter: string = '';
  priceFilter: string = '';
  sortBy: string = 'name';
  showFilters: boolean = false;

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 9;
  totalPages: number = 1;

  constructor(
    private circuitService: CircuitService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCircuits();
  }

  loadCircuits() {
    this.circuitService.getAllCircuits().subscribe({
      next: (data) => {
        this.circuits = data;
        this.filteredCircuits = [...data];
        this.applyFilters();
        this.calculateTotalPages();
      },
      error: (err) => console.error('Erreur:', err)
    });
  }

  // CORRECTION ICI : id peut être undefined
  deleteCircuit(id: number | undefined) {
    if (!id) {
      console.error('ID du circuit non défini');
      return;
    }

    if (confirm('Voulez-vous vraiment supprimer ce circuit ?')) {
      this.circuitService.deleteCircuit(id).subscribe({
        next: () => {
          this.loadCircuits();
          console.log('Circuit supprimé avec succès');
        },
        error: (err) => console.error('Erreur:', err)
      });
    }
  }

  // CORRECTION ICI : Vérifier que circuit.id existe
  editCircuit(circuit: Circuit) {
    if (circuit.id) {
      this.router.navigate(['/admin/circuits/edit', circuit.id]);
    } else {
      console.error('ID du circuit non défini');
    }
  }

  // CORRECTION ICI : Supprimer l'id complètement
  duplicateCircuit(circuit: Circuit) {
    if (confirm('Voulez-vous dupliquer ce circuit ?')) {
      // Crée une copie sans l'id
      const circuitCopy: Omit<Circuit, 'id'> & { id?: number } = {
        nom: `${circuit.nom} (Copie)`,
        description: circuit.description,
        duree: circuit.duree,
        prix: circuit.prix,
        typeCircuit: circuit.typeCircuit,
        itineraires: circuit.itineraires.map(itin => ({
          ville: itin.ville,
          lieu: itin.lieu,
          ordre: itin.ordre,
          jour: itin.jour ?? 1,
          description: itin.description ?? ''
          // On ne met pas l'id des itinéraires non plus
        }))
      };

      this.circuitService.createCircuit(circuitCopy as Circuit).subscribe({
        next: () => {
          this.loadCircuits();
          alert('Circuit dupliqué avec succès !');
        },
        error: (err) => {
          console.error('Erreur:', err);
          alert('Erreur lors de la duplication du circuit');
        }
      });
    }
  }

  // Méthodes de calcul pour les statistiques
  getTotalDuration(): number {
    return this.circuits.reduce((sum, circuit) => sum + circuit.duree, 0);
  }

  getAveragePrice(): number {
    if (this.circuits.length === 0) return 0;
    const total = this.circuits.reduce((sum, circuit) => sum + circuit.prix, 0);
    return total / this.circuits.length;
  }

  getPopularCount(): number {
    return this.circuits.filter(c => (c.itineraires?.length || 0) > 3).length;
  }

  // Filtres
  onSearch(event: any) {
    this.searchTerm = event.target.value.toLowerCase();
    this.applyFilters();
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  applyFilters() {
    let filtered = [...this.circuits];

    if (this.searchTerm) {
      filtered = filtered.filter(circuit =>
        circuit.nom.toLowerCase().includes(this.searchTerm) ||
        circuit.description.toLowerCase().includes(this.searchTerm)
      );
    }

    if (this.durationFilter === 'short') {
      filtered = filtered.filter(c => c.duree <= 3);
    } else if (this.durationFilter === 'medium') {
      filtered = filtered.filter(c => c.duree >= 4 && c.duree <= 7);
    } else if (this.durationFilter === 'long') {
      filtered = filtered.filter(c => c.duree > 7);
    }

    if (this.priceFilter === 'low') {
      filtered = filtered.filter(c => c.prix <= 500);
    } else if (this.priceFilter === 'medium') {
      filtered = filtered.filter(c => c.prix > 500 && c.prix <= 1000);
    } else if (this.priceFilter === 'high') {
      filtered = filtered.filter(c => c.prix > 1000);
    }

    filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'duration':
          return a.duree - b.duree;
        case 'price':
          return a.prix - b.prix;
        case 'popular':
          return (b.itineraires?.length || 0) - (a.itineraires?.length || 0);
        default:
          return a.nom.localeCompare(b.nom);
      }
    });

    this.filteredCircuits = filtered;
    this.currentPage = 1;
    this.calculateTotalPages();
  }

  // Méthodes pour les badges
  getCircuitBadgeClass(circuit: Circuit): string {
    if (circuit.duree > 7) return 'popular';
    if (circuit.prix < 300) return 'economic';
    return 'new';
  }

  getCircuitBadgeText(circuit: Circuit): string {
    if (circuit.duree > 7) return 'Populaire';
    if (circuit.prix < 300) return 'Économique';
    return 'Nouveau';
  }

  // Pagination
  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredCircuits.length / this.itemsPerPage);
  }

  getPageNumbers(): number[] {
    const pages = [];
    const maxPages = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxPages / 2));
    let end = Math.min(this.totalPages, start + maxPages - 1);

    if (end - start + 1 < maxPages) {
      start = Math.max(1, end - maxPages + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  get paginatedCircuits(): Circuit[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredCircuits.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
}

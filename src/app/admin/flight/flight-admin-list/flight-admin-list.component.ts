import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminFlight } from '../flight.model';
import { FlightAdminService } from '../../../services/flight-admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-flight-admin-list',
  standalone: true,
  imports: [CommonModule, FormsModule], // AJOUTEZ FormsModule ICI
  templateUrl: './flight-admin-list.component.html',
  styleUrls: ['./flight-admin-list.component.css']
})
export class FlightAdminListComponent implements OnInit {
  flights: AdminFlight[] = [];
  filteredFlights: AdminFlight[] = []; // AJOUTEZ CETTE PROPRIÉTÉ

  // États pour l'export
  showExportMenu = false;
  showExportFilters = false;
  isExporting = false;

  // Options d'export
  exportOptions = {
    includeAll: true,
    columns: {
      flightNumber: true,
      airline: true,
      departure: true,
      arrival: true,
      duration: true,
      price: true,
      seats: true,
      aircraft: true
    },
    dateRange: {
      start: '',
      end: ''
    },
    sortBy: 'departureTime',
    sortOrder: 'asc'
  };

  constructor(
    private flightService: FlightAdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFlights();
    this.initExportOptions();
  }

  loadFlights(): void {
    this.flightService.getAllFlights().subscribe(data => {
      this.flights = data;
      this.filteredFlights = [...data];
      console.log('Vols chargés:', this.flights);
    });
  }

  deleteFlight(id?: number): void {
    if (!id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer ce vol ? Cette action est irréversible.')) {
      this.flightService.deleteFlight(id).subscribe(() => {
        this.loadFlights();
      });
    }
  }

  editFlight(id?: number): void {
    if (!id) return;
    this.router.navigate(['/admin/flights/edit', id]);
  }

  addFlight(): void {
    this.router.navigate(['/admin/flights/new']);
  }

  // Méthodes utilitaires pour le formatage
  formatTime(dateTime?: string): string {
    if (!dateTime) return '--:--';
    try {
      const date = new Date(dateTime);
      return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '--:--';
    }
  }

  formatDate(dateTime?: string): string {
    if (!dateTime) return '--/--/----';
    try {
      const date = new Date(dateTime);
      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (e) {
      return '--/--/----';
    }
  }

  calculateDuration(departure?: string, arrival?: string): string {
    if (!departure || !arrival) return '--h --m';

    try {
      const dep = new Date(departure);
      const arr = new Date(arrival);
      const durationMs = arr.getTime() - dep.getTime();

      const hours = Math.floor(durationMs / (1000 * 60 * 60));
      const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));

      return `${hours}h ${minutes}m`;
    } catch (e) {
      return '--h --m';
    }
  }

  // CORRECTION: Accepte number | undefined
  getSeatsColor(seats: number | undefined): string {
    if (seats === undefined || seats === null) return '#95a5a6';
    if (seats > 50) return '#27ae60';
    if (seats > 10) return '#e67e22';
    return '#e74c3c';
  }

  // CORRECTION: Accepte number | undefined
  getSeatsClass(seats: number | undefined): string {
    if (seats === undefined || seats === null) return 'seats-full';
    if (seats > 50) return 'seats-available';
    if (seats > 10) return 'seats-low';
    return 'seats-full';
  }

  getAverageSeats(): number {
    if (this.flights.length === 0) return 0;
    const totalSeats = this.flights.reduce((sum, flight) => sum + (flight.availableSeats || 0), 0);
    return Math.round(totalSeats / this.flights.length);
  }

  getAveragePrice(): number {
    if (this.flights.length === 0) return 0;
    const totalPrice = this.flights.reduce((sum, flight) => sum + (flight.price || 0), 0);
    return totalPrice / this.flights.length;
  }

  getCurrentTime(): string {
    return new Date().toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // === FONCTIONS D'EXPORT ===

  toggleExportMenu(): void {
    this.showExportMenu = !this.showExportMenu;
    if (this.showExportMenu) {
      this.showExportFilters = true;
    }
  }

  toggleAllColumns(event: any): void {
    const isChecked = event.target.checked;
    Object.keys(this.exportOptions.columns).forEach(key => {
      (this.exportOptions.columns as any)[key] = isChecked;
    });
  }

  initExportOptions(): void {
    // Définir la date de début à aujourd'hui - 30 jours
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);
    this.exportOptions.dateRange.start = startDate.toISOString().split('T')[0];

    // Définir la date de fin à aujourd'hui + 30 jours
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);
    this.exportOptions.dateRange.end = endDate.toISOString().split('T')[0];
  }

  applyExportFilters(): void {
    this.filteredFlights = [...this.flights];

    // Filtrer par date
    if (this.exportOptions.dateRange.start) {
      const startDate = new Date(this.exportOptions.dateRange.start);
      this.filteredFlights = this.filteredFlights.filter(flight =>
        new Date(flight.departureTime || '') >= startDate
      );
    }

    if (this.exportOptions.dateRange.end) {
      const endDate = new Date(this.exportOptions.dateRange.end);
      endDate.setHours(23, 59, 59);
      this.filteredFlights = this.filteredFlights.filter(flight =>
        new Date(flight.departureTime || '') <= endDate
      );
    }

    // Trier les vols
    this.sortFlightsForExport();

    this.showExportMenu = false;
    alert(`Filtres appliqués : ${this.filteredFlights.length} vols correspondants`);
  }

  resetExportFilters(): void {
    this.exportOptions.includeAll = true;
    this.initExportOptions();
    this.filteredFlights = [...this.flights];
  }

  sortFlightsForExport(): void {
    this.filteredFlights.sort((a, b) => {
      let valueA: any, valueB: any;

      switch (this.exportOptions.sortBy) {
        case 'departureTime':
          valueA = new Date(a.departureTime || '').getTime();
          valueB = new Date(b.departureTime || '').getTime();
          break;
        case 'price':
          valueA = a.price || 0;
          valueB = b.price || 0;
          break;
        case 'airlineName':
          valueA = a.airlineName || '';
          valueB = b.airlineName || '';
          break;
        case 'availableSeats':
          valueA = a.availableSeats || 0;
          valueB = b.availableSeats || 0;
          break;
        default:
          return 0;
      }

      if (this.exportOptions.sortOrder === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
  }

  // === EXPORT CSV ===
  exportToCSV(): void {
    this.isExporting = true;
    const flightsToExport = this.prepareDataForExport();

    const csvContent = this.convertToCSV(flightsToExport);
    this.downloadFile(csvContent, 'vols.csv', 'text/csv');

    this.isExporting = false;
    this.showExportMenu = false;
  }

  // === EXPORT EXCEL ===
  exportToExcel(): void {
    this.isExporting = true;
    const flightsToExport = this.prepareDataForExport();

    // Créer un fichier Excel simple (CSV avec extension .xls)
    const excelContent = this.convertToExcel(flightsToExport);
    this.downloadFile(excelContent, 'vols.xls', 'application/vnd.ms-excel');

    this.isExporting = false;
    this.showExportMenu = false;
  }

  // === EXPORT PDF ===
  exportToPDF(): void {
    this.isExporting = true;

    // Utiliser window.print() pour une impression PDF simple
    const printContent = this.generatePrintableContent();
    const printWindow = window.open('', '_blank');

    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Export Vols - ${new Date().toLocaleDateString()}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 10px; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th { background-color: #3498db; color: white; padding: 10px; text-align: left; }
              td { padding: 8px; border-bottom: 1px solid #ddd; }
              tr:nth-child(even) { background-color: #f2f2f2; }
              .footer { margin-top: 30px; color: #7f8c8d; font-size: 12px; }
            </style>
          </head>
          <body>
            <h1>Liste des Vols - ${new Date().toLocaleDateString()}</h1>
            ${printContent}
            <div class="footer">
              Exporté le ${new Date().toLocaleString()} | Total: ${this.filteredFlights.length} vols
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }

    this.isExporting = false;
    this.showExportMenu = false;
  }

  // === EXPORT JSON ===
  exportToJSON(): void {
    this.isExporting = true;
    const flightsToExport = this.prepareDataForExport();

    const jsonContent = JSON.stringify(flightsToExport, null, 2);
    this.downloadFile(jsonContent, 'vols.json', 'application/json');

    this.isExporting = false;
    this.showExportMenu = false;
  }

  // === EXPORT RAPIDE ===
  quickExport(format: string): void {
    switch (format) {
      case 'csv':
        this.exportToCSV();
        break;
      case 'excel':
        this.exportToExcel();
        break;
      case 'pdf':
        this.exportToPDF();
        break;
    }
  }

  // === FONCTIONS UTILITAIRES ===

  prepareDataForExport(): any[] {
    return this.filteredFlights.map(flight => {
      const exportData: any = {};

      if (this.exportOptions.includeAll || this.exportOptions.columns.flightNumber) {
        exportData['Numéro de vol'] = flight.flightNumber || '';
        exportData['Code compagnie'] = flight.airlineCode || '';
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.airline) {
        exportData['Compagnie'] = flight.airlineName || '';
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.departure) {
        exportData['Départ'] = this.formatDateForExport(flight.departureTime);
        exportData['Aéroport départ'] = `${flight.departureAirportCode || ''} - ${flight.departureCity || ''}`;
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.arrival) {
        exportData['Arrivée'] = this.formatDateForExport(flight.arrivalTime);
        exportData['Aéroport arrivée'] = `${flight.arrivalAirportCode || ''} - ${flight.arrivalCity || ''}`;
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.duration) {
        exportData['Durée'] = this.calculateDuration(flight.departureTime, flight.arrivalTime);
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.price) {
        exportData['Prix (€)'] = flight.price ? flight.price.toFixed(2) : '0.00';
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.seats) {
        exportData['Sièges disponibles'] = flight.availableSeats || 0;
      }

      if (this.exportOptions.includeAll || this.exportOptions.columns.aircraft) {
        exportData['Type avion'] = flight.aircraftType || '';
      }

      return exportData;
    });
  }

  convertToCSV(data: any[]): string {
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const csvRows = [];

    // En-têtes
    csvRows.push(headers.join(';'));

    // Données
    data.forEach(row => {
      const values = headers.map(header => {
        const value = row[header];
        // Échapper les guillemets et les points-virgules
        const escaped = ('' + value).replace(/"/g, '""');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(';'));
    });

    return csvRows.join('\n');
  }

  convertToExcel(data: any[]): string {
    // Pour un export Excel simple, on utilise le format CSV avec séparateur tabulation
    if (data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const excelRows = [];

    // En-têtes
    excelRows.push(headers.join('\t'));

    // Données
    data.forEach(row => {
      const values = headers.map(header => row[header]);
      excelRows.push(values.join('\t'));
    });

    return excelRows.join('\n');
  }

  generatePrintableContent(): string {
    const flightsToExport = this.prepareDataForExport();

    if (flightsToExport.length === 0) {
      return '<p>Aucun vol à exporter</p>';
    }

    const headers = Object.keys(flightsToExport[0]);

    let tableHTML = '<table>';

    // En-têtes
    tableHTML += '<tr>';
    headers.forEach(header => {
      tableHTML += `<th>${header}</th>`;
    });
    tableHTML += '</tr>';

    // Données
    flightsToExport.forEach(row => {
      tableHTML += '<tr>';
      headers.forEach(header => {
        tableHTML += `<td>${row[header]}</td>`;
      });
      tableHTML += '</tr>';
    });

    tableHTML += '</table>';

    return tableHTML;
  }

  downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  formatDateForExport(dateTime?: string): string {
    if (!dateTime) return '';
    try {
      const date = new Date(dateTime);
      return date.toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '';
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminFlight } from '../flight.model';
import { FlightAdminService } from '../../../services/flight-admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-flight-admin-form',
  templateUrl: './flight-admin-form.component.html',
  styleUrls: ['./flight-admin-form.component.css'],
  imports: [CommonModule, FormsModule]
})
export class FlightAdminFormComponent implements OnInit {

  flight: AdminFlight = {
    flightNumber: '',
    departureTime: this.getDefaultDateTime(),
    arrivalTime: this.getDefaultDateTime(2), // 2 heures après
    availableSeats: 150,
    aircraftType: 'A320',
    price: 299.99,
    airlineId: 0,
    departureAirportId: 0,
    arrivalAirportId: 0
  };

  isEdit = false;

  constructor(
    private service: FlightAdminService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.service.getFlightById(+id).subscribe({
        next: (data: any) => {
          // Mapping manuel du DTO reçu vers le modèle attendu par le formulaire
          this.flight = {
            id: data.id,
            flightNumber: data.flightNumber,
            departureTime: this.formatDateForInput(data.departureTime),
            arrivalTime: this.formatDateForInput(data.arrivalTime),
            price: data.price,
            availableSeats: data.availableSeats,
            aircraftType: data.aircraftType,
            airlineId: data.airline?.id ?? 0,
            departureAirportId: data.departureAirport?.id ?? 0,
            arrivalAirportId: data.arrivalAirport?.id ?? 0
          };
        },
        error: (error) => {
          console.error('Erreur lors du chargement du vol:', error);
          alert('Erreur lors du chargement du vol');
        }
      });
    }
  }


  // Méthode pour retourner en arrière
  goBack(): void {
    this.router.navigate(['/admin/flights']);
  }

  save(): void {
    console.log('SAVE CLICKED');
    console.log('FORM VALID:', this.flight);
    // Valider les dates
    if (!this.validateDates()) {
      alert("La date d'arrivée doit être après la date de départ");
      return;
    }

    // Formater les dates pour l'API
    const flightToSend = {
      ...this.flight,
      departureTime: this.formatDateForApi(this.flight.departureTime),
      arrivalTime: this.formatDateForApi(this.flight.arrivalTime)
    };
    console.log('Données envoyées:', flightToSend);
    console.log('ID du vol:', this.flight.id);
    console.log('Mode édition:', this.isEdit);
    console.log('Données envoyées:', flightToSend);

    if (this.isEdit && this.flight.id) {
      this.service.updateFlight(this.flight.id, flightToSend).subscribe({
        next: (response) => {
          console.log('Réponse du serveur:', response);

          alert('Vol mis à jour avec succès!');
          this.router.navigate(['/admin/flights']);
        },
        error: (error) => {
          console.error('Erreur détaillée:', error);
          console.error('Erreur lors de la mise à jour:', error);
          alert('Erreur lors de la mise à jour du vol: ' + error.message);
        }
      });
    } else {
      this.service.createFlight(flightToSend).subscribe({
        next: () => {
          alert('Vol créé avec succès!');
          this.router.navigate(['/admin/flights']);
        },
        error: (error) => {
          console.error('Erreur lors de la création:', error);
          alert('Erreur lors de la création du vol: ' + error.message);
        }
      });
    }
  }

  // Méthodes utilitaires
  private getDefaultDateTime(hoursToAdd: number = 0): string {
    const now = new Date();
    now.setHours(now.getHours() + hoursToAdd);

    // Formater pour datetime-local (YYYY-MM-DDTHH:mm)
    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  private formatDateForInput(dateString: string): string {
    if (!dateString) return this.getDefaultDateTime();

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return this.getDefaultDateTime();

    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  private formatDateForApi(dateTime: string): string {
    // Convertir de "YYYY-MM-DDTHH:mm" à ISO string
    if (!dateTime) return new Date().toISOString();
    return new Date(dateTime).toISOString();
  }

  private validateDates(): boolean {
    if (!this.flight.departureTime || !this.flight.arrivalTime) return true;

    const departure = new Date(this.flight.departureTime);
    const arrival = new Date(this.flight.arrivalTime);

    return arrival > departure;
  }
}

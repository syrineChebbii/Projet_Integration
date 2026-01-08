// reservation.component.ts
import { Component, OnInit } from '@angular/core';
import { Reservation, ReservationResponse } from './reservation.model';
import {ReservationService} from '../../services/reservation.service';


@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.css']
})
export class ReservationComponent implements OnInit {

  reservation: Reservation = {
    circuitId: 1,
    startDate: '',
    travelers: 1,
    notes: '',
    pricePerPerson: 450
  };

  minDate: string = '';
  maxDate: string = '';
  isSubmitting = false;
  isSuccess = false;
  errorMessage = '';

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    const today = new Date();
    const nextYear = new Date();
    nextYear.setFullYear(today.getFullYear() + 1);

    this.minDate = today.toISOString().split('T')[0];
    this.maxDate = nextYear.toISOString().split('T')[0];

    const defaultDate = new Date();
    defaultDate.setDate(today.getDate() + 30);
    this.reservation.startDate = defaultDate.toISOString().split('T')[0];
  }

  submitReservation(): void {
    if (!this.validateReservation()) return;

    this.isSubmitting = true;
    this.errorMessage = '';
    this.isSuccess = false;

    const payload: Reservation = {
      circuitId: this.reservation.circuitId,
      startDate: this.reservation.startDate,
      travelers: this.reservation.travelers,
      notes: this.reservation.notes,
      pricePerPerson: this.reservation.pricePerPerson
    };

    this.reservationService.createReservation(payload).subscribe({
      next: (res: ReservationResponse) => {
        this.isSubmitting = false;
        this.isSuccess = true;
        console.log('Réservation créée:', res);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = 'Erreur lors de la réservation. Veuillez réessayer.';
        console.error(err);
      }
    });
  }

  validateReservation(): boolean {
    if (!this.reservation.startDate) {
      this.errorMessage = 'Veuillez sélectionner une date de départ.';
      return false;
    }
    if (this.reservation.travelers < 1 || this.reservation.travelers > 20) {
      this.errorMessage = 'Le nombre de voyageurs doit être entre 1 et 20.';
      return false;
    }
    if (!this.reservation.pricePerPerson || this.reservation.pricePerPerson <= 0) {
      this.errorMessage = 'Le prix par personne est invalide.';
      return false;
    }
    return true;
  }
}

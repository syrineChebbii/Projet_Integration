// src/app/components/circuit-reservation/circuit-payment.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CircuitReservationService } from '../../services/circuit-reservation.service';

@Component({
  selector: 'app-circuit-payment',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './circuit-payment.component.html',
  styleUrls: ['./circuit-payment.component.css']
})
export class CircuitPaymentComponent implements OnInit {
  reservationId: number | null = null;
  amount: number | null = null;
  email: string | null = null;
  loading = false;
  error: string | null = null;
  reservation: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private circuitReservationService: CircuitReservationService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.reservationId = params['reservationId'] ? +params['reservationId'] : null;
      this.amount = params['amount'] ? +params['amount'] : null;
      this.email = params['email'] || null;

      if (this.reservationId) {
        this.loadReservationDetails();
      }
    });
  }

  loadReservationDetails() {
    if (!this.reservationId) return;

    this.loading = true;
    this.circuitReservationService.getReservation(this.reservationId).subscribe({
      next: (reservation) => {
        this.reservation = reservation;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur chargement réservation:', error);
        this.error = 'Impossible de charger les détails de la réservation';
        this.loading = false;
      }
    });
  }

  processPayment() {
    if (!this.reservationId || !this.amount || !this.email) {
      this.error = 'Informations de paiement manquantes';
      return;
    }

    this.loading = true;
    this.error = null;

    const checkoutRequest = {
      amount: this.amount,
      currency: 'eur',
      customerEmail: this.email,
      reservationId: this.reservationId,
      successUrl: `http://localhost:4200/circuit-reservation/confirmation?success=true&reservationId=${this.reservationId}`,
      cancelUrl: `http://localhost:4200/circuit-reservation/payment?reservationId=${this.reservationId}`
    };

    this.circuitReservationService.createStripeSession(checkoutRequest).subscribe({
      next: (response) => {
        if (response.success && response.checkoutUrl) {
          // Redirection vers Stripe
          window.location.href = response.checkoutUrl;
        } else {
          this.error = 'Erreur lors de la création de la session de paiement';
          this.loading = false;
        }
      },
      error: (error) => {
        console.error('Erreur paiement:', error);
        this.error = error.error?.message || 'Erreur lors du traitement du paiement';
        this.loading = false;
      }
    });
  }

  cancelPayment() {
    if (this.reservation?.circuit?.id) {
      this.router.navigate(['/circuit-reservation/form', this.reservation.circuit.id]);
    } else {
      this.router.navigate(['/circuits']);
    }
  }
}

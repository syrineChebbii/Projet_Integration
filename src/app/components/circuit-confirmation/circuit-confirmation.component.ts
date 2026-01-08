// src/app/components/circuit-reservation/circuit-confirmation.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CircuitReservationService } from '../../services/circuit-reservation.service';

@Component({
  selector: 'app-circuit-confirmation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './circuit-confirmation.component.html',
  styleUrls: ['./circuit-confirmation.component.css'],
  providers: [DatePipe]
})
export class CircuitConfirmationComponent implements OnInit {
  success = false;
  reservationId: number | null = null;
  reservation: any = null;
  loading = true;
  error: string | null = null;
  sessionId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private circuitReservationService: CircuitReservationService,
    private datePipe: DatePipe
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.success = params['success'] === 'true';
      this.reservationId = params['reservationId'] ? +params['reservationId'] : null;
      this.sessionId = params['session_id'] || null;

      if (this.reservationId) {
        this.loadReservation();
      } else {
        this.loading = false;
      }
    });
  }

  loadReservation() {
    if (!this.reservationId) return;

    this.circuitReservationService.getReservation(this.reservationId).subscribe({
      next: (reservation) => {
        this.reservation = reservation;

        // Vérifier le statut du paiement si sessionId présent
        if (this.sessionId && this.success) {
          this.verifyPayment();
        } else {
          this.loading = false;
        }
      },
      error: (error) => {
        console.error('Erreur chargement réservation:', error);
        this.error = 'Impossible de charger les détails de la réservation';
        this.loading = false;
      }
    });
  }

  verifyPayment() {
    if (!this.sessionId) {
      this.loading = false;
      return;
    }

    this.circuitReservationService.checkPaymentStatus(this.sessionId).subscribe({
      next: (response) => {
        if (response.paid) {
          // Confirmer le paiement et envoyer l'email
          this.circuitReservationService.verifyAndSendEmail(this.sessionId!).subscribe({
            next: (emailResponse) => {
              if (emailResponse.success) {
                this.success = true;
              }
              this.loading = false;
            },
            error: (error) => {
              console.error('Erreur envoi email:', error);
              this.loading = false;
            }
          });
        } else {
          this.success = false;
          this.loading = false;
        }
      },
      error: (error) => {
        console.error('Erreur vérification paiement:', error);
        this.loading = false;
      }
    });
  }

  downloadInvoice() {
    // TODO: Implémenter le téléchargement de la facture
    alert('Fonction de téléchargement de facture à implémenter');
  }

  printConfirmation() {
    window.print();
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  // Helper pour formater les dates
  formatDate(date: string): string {
    return this.datePipe.transform(date, 'dd/MM/yyyy') || date;
  }

  formatDateTime(dateTime: string): string {
    return this.datePipe.transform(dateTime, 'dd/MM/yyyy à HH:mm') || dateTime;
  }
}

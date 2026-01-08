// reservation.component.ts - VERSION COMPLÈTE
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule} from '@angular/forms';
import {Router, ActivatedRoute, RouterModule} from '@angular/router';
import { Reservation, ReservationResponse } from './reservation.model';
import { ReservationService } from '../../services/reservation.service';
import {CircuitService} from '../../services/circuit.service';
// Vérifiez que le chemin d'importation est correct
@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterModule,FormsModule]
})
export class ReservationComponent implements OnInit {

  reservationForm: FormGroup;
  isSubmitting = false;
  isSuccess = false;
  errorMessage = '';
  isLoading = false;
  minDate = '';
  maxDate = '';
  circuitId: number = 0;

  public circuitDetails: any = null;

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService,
    private circuitService: CircuitService,
    private route: ActivatedRoute,
    public router: Router
  ) {
    this.reservationForm = this.fb.group({
      circuitId: [0, Validators.required],
      startDate: ['', Validators.required],
      travelers: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
      pricePerPerson: [0, [Validators.required, Validators.min(1)]],
      notes: ['']
    });
  }

  ngOnInit(): void {
    // Récupérer le circuitId depuis les paramètres de route
    this.route.params.subscribe(params => {
      if (params['circuitId']) {
        this.circuitId = +params['circuitId'];
        this.loadCircuitDetails(this.circuitId);
      } else {
        this.errorMessage = 'Aucun circuit sélectionné';
      }
    });

    this.initializeDates();
  }

  private loadCircuitDetails(circuitId: number): void {
    // Charger les détails du circuit
    this.circuitService.getCircuitById(circuitId).subscribe({
      next: (circuit) => {
        this.circuitDetails = circuit;
        // Mettre à jour le formulaire avec les données du circuit
        this.reservationForm.patchValue({
          circuitId: circuit.id,
          pricePerPerson: circuit.prix
        });
      },
      error: (err) => {
        console.error('Erreur chargement circuit:', err);
        this.errorMessage = 'Impossible de charger les détails du circuit';
      }
    });
  }

  private initializeDates(): void {
    const today = new Date();
    const nextYear = new Date();
    nextYear.setFullYear(today.getFullYear() + 1);

    this.minDate = today.toISOString().split('T')[0];
    this.maxDate = nextYear.toISOString().split('T')[0];

    // Date par défaut : 30 jours à partir d'aujourd'hui
    const defaultDate = new Date();
    defaultDate.setDate(today.getDate() + 30);
    this.reservationForm.patchValue({
      startDate: defaultDate.toISOString().split('T')[0]
    });
  }

  // Calcul du total
  calculateTotal(): number {
    const travelers = this.reservationForm.get('travelers')?.value || 1;
    const price = this.reservationForm.get('pricePerPerson')?.value || 0;
    return travelers * price;
  }

  submitReservation(): void {
    if (this.reservationForm.invalid) {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.reservationForm.controls).forEach(key => {
        const control = this.reservationForm.get(key);
        control?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.isSuccess = false;

    // Récupérer les valeurs du formulaire
    const formValues = this.reservationForm.value;

    // Créer l'objet de réservation
    const reservationData: Reservation = {
      circuitId: formValues.circuitId,
      startDate: formValues.startDate,
      travelers: formValues.travelers,
      notes: formValues.notes || '',
      pricePerPerson: formValues.pricePerPerson
    };

    this.reservationService.createReservation(reservationData).subscribe({
      next: (res: ReservationResponse) => {
        this.isSubmitting = false;
        this.isSuccess = true;
        console.log('Réservation réussie:', res);

        // Réinitialiser après 5 secondes
        setTimeout(() => {
          this.isSuccess = false;
          this.resetForm();
          // Rediriger vers une page de confirmation ou les réservations
          this.router.navigate(['/circuits']);
        }, 5000);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.handleError(err);
      }
    });
  }

  private handleError(err: any): void {
    console.error('Erreur de réservation:', err);

    if (err.status === 401 || err.status === 403) {
      this.errorMessage = 'Veuillez vous connecter pour effectuer une réservation.';
    } else if (err.status === 400) {
      this.errorMessage = 'Données invalides. Veuillez vérifier les informations saisies.';
    } else if (err.status === 409) {
      this.errorMessage = 'Une réservation existe déjà pour ces dates.';
    } else if (err.status === 500) {
      this.errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
    } else {
      this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
    }
  }

  private resetForm(): void {
    this.reservationForm.reset({
      circuitId: this.circuitId,
      startDate: '',
      travelers: 1,
      notes: '',
      pricePerPerson: this.circuitDetails?.prix || 0
    });

    // Réinitialiser la date par défaut
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 30);
    this.reservationForm.patchValue({
      startDate: defaultDate.toISOString().split('T')[0]
    });
  }
  // Pour mettre à jour le nombre de voyageurs
  updateTravelers(change: number) {
    const currentValue = this.reservationForm.get('travelers')?.value || 1;
    const newValue = currentValue + change;

    if (newValue >= 1 && newValue <= 20) {
      this.reservationForm.patchValue({ travelers: newValue });
    }
  }

// Pour retourner en arrière
  goBack() {
    if (this.circuitId) {
      this.router.navigate(['/circuits', this.circuitId]);
    } else {
      this.router.navigate(['/circuits']);
    }
  }

// Pour sauvegarder comme brouillon
  saveDraft() {
    const draft = {
      circuitId: this.circuitId,
      formData: this.reservationForm.value,
      timestamp: new Date().toISOString()
    };

    localStorage.setItem('reservation_draft', JSON.stringify(draft));

    // Notification
    alert('Réservation enregistrée comme brouillon !');
  }

// Pour imprimer le devis
  printReservation() {
    window.print();
  }

// Pour retourner à l'accueil
  goHome() {
    this.router.navigate(['/']);
  }

}

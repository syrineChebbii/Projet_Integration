// src/app/components/circuit-reservation/circuit-reservation-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormArray, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CircuitReservationService, Circuit, ParticipantInfo } from '../../services/circuit-reservation.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-circuit-reservation-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './circuit-reservation-form.component.html',
  styleUrls: ['./circuit-reservation-form.component.css']
})
export class CircuitReservationFormComponent implements OnInit {
  reservationForm: FormGroup;
  circuit: Circuit | null = null;
  circuitId: number = 0;
  loading = false;
  error: string | null = null;
  today = new Date().toISOString().split('T')[0];
  totalPrice = 0;
  discountAmount = 0;
  finalPrice = 0;
  promoCodeApplied = false;
  userId: number | null = null;
  currentUser: User | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private circuitReservationService: CircuitReservationService,
    private authService: AuthService
  ) {
    this.reservationForm = this.createForm();
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.circuitId = +id;
        this.loadCircuit();
      }
    });

    // Récupérer l'utilisateur connecté
    this.loadCurrentUser();
  }

  loadCurrentUser() {
    // Méthode 1: Récupérer depuis le localStorage
    this.currentUser = this.authService.getCurrentUserFromStorage();

    if (this.currentUser && this.currentUser.id) {
      this.userId = this.currentUser.id;

      // Utiliser nom et prenom (comme dans votre interface User)
      const firstName = this.currentUser.prenom || '';
      const lastName = this.currentUser.nom || '';

      // Pré-remplir les informations de contact
      this.reservationForm.patchValue({
        contactName: `${firstName} ${lastName}`.trim() || 'Utilisateur',
        contactEmail: this.currentUser.email || '',
        contactPhone: '' // Ajoutez un champ phone dans User si nécessaire
      });
    } else {
      // Méthode 2: Appeler l'API si pas dans localStorage
      this.authService.getCurrentUser().subscribe({
        next: (user) => {
          this.currentUser = user;
          if (user && user.id) {
            this.userId = user.id;

            const firstName = user.prenom || '';
            const lastName = user.nom || '';

            this.reservationForm.patchValue({
              contactName: `${firstName} ${lastName}`.trim() || 'Utilisateur',
              contactEmail: user.email || '',
              contactPhone: ''
            });

            // Sauvegarder dans localStorage
            localStorage.setItem('currentUser', JSON.stringify(user));
          }
        },
        error: (error) => {
          console.warn('Impossible de charger les informations utilisateur:', error);
          // L'utilisateur n'est peut-être pas connecté
        }
      });
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      departureDate: ['', [Validators.required]],
      participants: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
      contactName: ['', [Validators.required, Validators.minLength(2)]],
      contactEmail: ['', [Validators.required, Validators.email]],
      contactPhone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{8,20}$/)]],
      pickupPoint: [''],
      pickupZone: [''],
      promoCode: [''],
      participantsList: this.fb.array([this.createParticipant()], Validators.required)
    });
  }

  createParticipant(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      idType: ['PASSPORT'],
      idNumber: ['']
    });
  }

  get participantsList(): FormArray {
    return this.reservationForm.get('participantsList') as FormArray;
  }

  addParticipant() {
    const participantsCount = this.reservationForm.get('participants')?.value || 0;
    if (this.participantsList.length < participantsCount) {
      this.participantsList.push(this.createParticipant());
    }
  }

  removeParticipant(index: number) {
    if (this.participantsList.length > 1) {
      this.participantsList.removeAt(index);
      this.updateParticipantsCount();
    }
  }

  updateParticipantsCount() {
    const count = this.participantsList.length;
    this.reservationForm.patchValue({ participants: count });
    this.calculatePrice();
  }

  onParticipantsChange() {
    const desiredCount = this.reservationForm.get('participants')?.value || 0;
    const currentCount = this.participantsList.length;

    if (desiredCount > currentCount) {
      for (let i = currentCount; i < desiredCount; i++) {
        this.participantsList.push(this.createParticipant());
      }
    } else if (desiredCount < currentCount) {
      for (let i = currentCount - 1; i >= desiredCount; i--) {
        this.participantsList.removeAt(i);
      }
    }

    this.calculatePrice();
  }

  loadCircuit() {
    this.loading = true;
    this.circuitReservationService.getCircuitById(this.circuitId).subscribe({
      next: (circuit) => {
        this.circuit = circuit;
        this.calculatePrice();
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du circuit:', error);
        this.error = 'Impossible de charger les détails du circuit';
        this.loading = false;
      }
    });
  }

  calculatePrice() {
    if (!this.circuit) return;

    const participants = this.reservationForm.get('participants')?.value || 1;
    this.totalPrice = this.circuit.prix * participants;
    this.finalPrice = this.totalPrice - this.discountAmount;
  }

  applyPromoCode() {
    const promoCode = this.reservationForm.get('promoCode')?.value;
    if (!promoCode) return;

    const participants = this.reservationForm.get('participants')?.value || 1;

    // Vérification explicite que this.circuit existe
    if (!this.circuit) {
      alert('Circuit non chargé. Veuillez réessayer.');
      return;
    }

    // Maintenant TypeScript sait que this.circuit n'est pas null/undefined
    this.totalPrice = this.circuit.prix * participants;

    switch (promoCode.toUpperCase()) {
      case 'CIRCUIT20':
        this.discountAmount = this.totalPrice * 0.20;
        this.promoCodeApplied = true;
        break;
      case 'CIRCUIT10':
        this.discountAmount = this.totalPrice * 0.10;
        this.promoCodeApplied = true;
        break;
      case 'TRAVEL15':
        this.discountAmount = this.totalPrice * 0.15;
        this.promoCodeApplied = true;
        break;
      default:
        this.discountAmount = 0;
        this.promoCodeApplied = false;
        alert('Code promo invalide');
        return;
    }

    this.finalPrice = this.totalPrice - this.discountAmount;
  }
  checkAvailability() {
    if (!this.circuit) return;

    const departureDate = this.reservationForm.get('departureDate')?.value;
    const participants = this.reservationForm.get('participants')?.value;

    if (!departureDate || !participants) {
      alert('Veuillez remplir la date de départ et le nombre de participants');
      return;
    }

    this.loading = true;
    this.circuitReservationService.checkAvailability(
      this.circuit.id,
      departureDate,
      participants
    ).subscribe({
      next: (available) => {
        this.loading = false;
        if (available) {
          alert('✅ Places disponibles pour cette date !');
        } else {
          alert('❌ Désolé, plus de places disponibles pour cette date');
        }
      },
      error: (error) => {
        console.error('Erreur vérification disponibilité:', error);
        this.loading = false;
        alert('Erreur lors de la vérification de disponibilité');
      }
    });
  }

  onSubmit() {
    if (this.reservationForm.invalid || !this.circuit) {
      this.markFormGroupTouched(this.reservationForm);
      return;
    }

    this.loading = true;
    this.error = null;

    const formValue = this.reservationForm.value;
    const reservationRequest = {
      circuitId: this.circuit.id,
      departureDate: formValue.departureDate,
      participants: formValue.participants,
      contactName: formValue.contactName,
      contactEmail: formValue.contactEmail,
      contactPhone: formValue.contactPhone,
      pickupPoint: formValue.pickupPoint,
      pickupZone: formValue.pickupZone,
      promoCode: formValue.promoCode,
      participantsList: formValue.participantsList.map((p: any) => ({
        firstName: p.firstName,
        lastName: p.lastName,
        idType: p.idType || 'PASSPORT',
        idNumber: p.idNumber || '',
        userId: this.userId || undefined // Inclure l'ID utilisateur si connecté
      }))
    };

    this.circuitReservationService.createReservation(reservationRequest, this.userId || undefined).subscribe({
      next: (reservation) => {
        this.loading = false;

        // Rediriger vers la page de paiement
        this.router.navigate(['/circuit-reservation/payment'], {
          queryParams: {
            reservationId: reservation.id,
            amount: Math.round(reservation.finalPrice * 100), // Convertir en centimes
            email: reservation.contactEmail
          }
        });
      },
      error: (error) => {
        console.error('Erreur création réservation:', error);
        this.error = error.error?.message || 'Erreur lors de la création de la réservation';
        this.loading = false;
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(c => {
          if (c instanceof FormGroup) {
            this.markFormGroupTouched(c);
          }
        });
      }
    });
  }

  // Méthode pour vérifier si l'utilisateur est connecté
  isUserLoggedIn(): boolean {
    return this.authService.isLoggedIn() && this.currentUser !== null;
  }
}

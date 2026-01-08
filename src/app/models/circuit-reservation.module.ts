// src/app/circuit-reservation/circuit-reservation.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CircuitPaymentComponent } from '../components/circuit-payment/circuit-payment.component';
import { CircuitConfirmationComponent } from '../components/circuit-confirmation/circuit-confirmation.component';
import {CircuitReservationFormComponent} from '../components/circuit-reservation/circuit-reservation-form.component';

@NgModule({
  declarations: [
    CircuitReservationFormComponent,
    CircuitPaymentComponent,
    CircuitConfirmationComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      { path: 'form/:id', component: CircuitReservationFormComponent },
      { path: 'payment', component: CircuitPaymentComponent },
      { path: 'confirmation', component: CircuitConfirmationComponent }
    ])
  ]
})
export class CircuitReservationModule { }

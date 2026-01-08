import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { ProfilComponent } from './components/profil/profil.component';
import { LoginComponent } from './components/login/login.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password/reset-password.component';
import { HeroSearchComponent } from './components/hero-search/hero-search.component';
import { PlaceDetailComponent } from './components/place-detail/place-detail.component';
import { FlightResultsComponent } from './components/flight-results/flight-results.component';
import { HotelSearchComponent } from './components/hotel-search/hotel-search.component';
import { HotelListComponent } from './components/hotel-list/hotel-list.component';
import { TrainSearchComponent } from './components/train-search/train-search.component';
import { TrainResultsComponent } from './components/train-results/train-results.component';
import { CarSearchComponent } from './components/car-search/car-search.component';
import { CarResultsComponent } from './components/car-results/car-results.component';
import { UserListComponent } from './admin/user-list/user-list.component';
import { UserEditComponent } from './admin/user-edit/user-edit.component';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { UserDetailComponent } from './admin/user-detail/user-detail.component';
import { FlightAdminListComponent } from './admin/flight/flight-admin-list/flight-admin-list.component';
import { FlightAdminFormComponent } from './admin/flight/flight-admin-form/flight-admin-form.component';
import { AdminButtonComponent } from './admin/CRUD-Button/admin-button/admin-button.component';
import { UserCreateComponent } from './admin/user-create/user-create.component';
import { HotelFormComponent } from './admin/hotel-form/hotel-form.component';
import { HotelAdminComponent } from './admin/hotel-list/hotel-list.component';
import { CircuitListComponent } from './admin/circuit-list/circuit-list.component';
import { CircuitFormComponent } from './admin/circuit-form/circuit-form.component';
import { CircuitListUserComponent } from './user/circuit-list-user/circuit-list-user.component';
/*import { CircuitDetailComponent } from './user/circuit-detail/circuit-detail.component';
import { ReservationComponent } from './user/reservation-circuit/reservation';*/
import { AiSuggestionsComponent } from './IA/ai-suggestions/ai-suggestions.component';
import { ItineraryComponent } from './user/itinerary/itinerary.component';
import {DashboardComponent} from './dashboard/dashboard.component';
import {ReclamationFormComponent} from './components/reclamation-form/reclamation-form.component';
import {ReservationHotelComponent} from './components/reservation-hotel/reservation-hotel.component';
import {PaymentConfirmationComponent} from './components/payment-confirmation/payment-confirmation.component';
import {CircuitConfirmationComponent} from './components/circuit-confirmation/circuit-confirmation.component';
import {CircuitPaymentComponent} from './components/circuit-payment/circuit-payment.component';
import {CircuitReservationFormComponent} from './components/circuit-reservation/circuit-reservation-form.component';
import {CircuitDetailComponent} from './user/circuit-detail/circuit-detail.component';

// Nouvelles importations

export const routes: Routes = [
  { path: '', component: HeroSearchComponent },
  { path: 'reservation', component: ReservationHotelComponent }, // Ajoutez cette ligne

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profil', component: ProfilComponent, canActivate: [AuthGuard] },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'place/:id', component: PlaceDetailComponent },
  { path: 'flights', component: FlightResultsComponent },
  { path: 'hotel-search', component: HotelSearchComponent },
  { path: 'hotels', component: HotelListComponent },
  { path: 'train-search', component: TrainSearchComponent },
  { path: 'train-results', component: TrainResultsComponent },
  { path: 'cars', component: CarSearchComponent },
  { path: 'car-results', component: CarResultsComponent },
// =====================================================================
  // NOUVELLES ROUTES POUR LA RÉSERVATION DE CIRCUIT
  // =====================================================================

  // Formulaire de réservation de circuit (nécessite l'ID du circuit)
  {
    path: 'circuit-reservation/form/:id',
    component: CircuitReservationFormComponent,
    // canActivate: [AuthGuard] // Décommentez si vous voulez forcer l'authentification
  },

  // Route alternative pour le formulaire (sans ID dans l'URL)
  {
    path: 'circuit-reservation',
    component: CircuitReservationFormComponent,
    // canActivate: [AuthGuard]
  },

  // Page de paiement pour circuit
  {
    path: 'circuit-reservation/payment',
    component: CircuitPaymentComponent,
    // canActivate: [AuthGuard]
  },

  // Page de confirmation après paiement circuit
  {
    path: 'circuit-reservation/confirmation',
    component: CircuitConfirmationComponent,
    // canActivate: [AuthGuard]
  },

  // Routes d'alias pour une meilleure UX
  {
    path: 'circuit/:id/book',
    redirectTo: 'circuit-reservation/form/:id'
  },

  {
    path: 'circuit/:id/reserve',
    redirectTo: 'circuit-reservation/form/:id'
  },

  // Route pour la liste des circuits utilisateur


  // Nouvelles routes
  { path: 'dashboard', component: DashboardComponent,canActivate: [AdminGuard]},
 { path: 'reclamation', component: ReclamationFormComponent },
  {
    path: 'reservation-hotel',
    component: ReservationHotelComponent,
  },
  {
    path: 'reservation/confirmation',
    component: PaymentConfirmationComponent,
  },

  // Routes pour les circuits
  { path: 'circuits', component: CircuitListUserComponent },
  { path: 'circuits/:id', component: CircuitDetailComponent },
  { path: 'ai-suggestions', component: AiSuggestionsComponent },
  { path: 'itinerary', component: ItineraryComponent },

  // Route pour la réservation de circuit
 /* {
    path: 'reservation/:circuitId',
    component: ReservationComponent,
    canActivate: [AuthGuard]
  },

  // Route alternative sans circuitId
  {
    path: 'reservation',
    component: ReservationComponent,
    canActivate: [AuthGuard]
  },
*/
  // Route admin
  {
    path: 'admin',
    component: AdminButtonComponent,
    canActivate: [AdminGuard, AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      //{ path: 'dashboard', component: AdminButtonComponent },
      { path: 'users', component: UserListComponent },
      { path: 'users/create', component: UserCreateComponent },
      { path: 'users/edit/:id', component: UserEditComponent },
      { path: 'users/:id', component: UserDetailComponent },
      { path: 'flights', component: FlightAdminListComponent },
      { path: 'flights/new', component: FlightAdminFormComponent },
      { path: 'flights/edit/:id', component: FlightAdminFormComponent },
      { path: 'hotels', component: HotelAdminComponent },
      { path: 'hotels/add', component: HotelFormComponent },
      { path: 'hotels/edit/:id', component: HotelFormComponent },
      { path: 'hotels/:id', component: HotelFormComponent },
      { path: 'circuits', component: CircuitListComponent },
      { path: 'circuits/new', component: CircuitFormComponent },
      { path: 'circuits/edit/:id', component: CircuitFormComponent },
      { path: 'circuits/:id', component: CircuitFormComponent },
    ]
  },

  { path: '**', redirectTo: '' }
];

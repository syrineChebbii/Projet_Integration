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
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ReclamationFormComponent } from './components/reclamation-form/reclamation-form.component';

// Admin imports
import { UserListComponent } from './admin/user-list/user-list.component';
import { UserEditComponent } from './admin/user-edit/user-edit.component';
import { UserDetailComponent } from './admin/user-detail/user-detail.component';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HeroSearchComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profil', component: ProfilComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'place/:id', component: PlaceDetailComponent },
  { path: 'flights', component: FlightResultsComponent },
  { path: 'hotel-search', component: HotelSearchComponent },
  { path: 'hotels', component: HotelListComponent },
  { path: 'reclamation', component: ReclamationFormComponent },
  { path: 'train-search', component: TrainSearchComponent },
  { path: 'train-results', component: TrainResultsComponent },
  { path: 'cars', component: CarSearchComponent },
  { path: 'car-results', component: CarResultsComponent },
  
  // Dashboard
  { path: 'dashboard', component: DashboardComponent },

  // Admin routes
  { path: 'admin/users', component: UserListComponent, canActivate: [AdminGuard] },
  { path: 'admin/users/edit/:id', component: UserEditComponent, canActivate: [AdminGuard] },
  { path: 'admin/users/:id', component: UserDetailComponent },
  {
    path: 'admin/users/create',
    loadComponent: () =>
      import('./admin/user-create/user-create.component')
        .then(m => m.UserCreateComponent)
  },

  // Wildcard route
  { path: '**', redirectTo: '' }
];

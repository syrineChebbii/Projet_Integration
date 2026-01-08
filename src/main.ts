// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS, HttpClientModule
} from '@angular/common/http';
import {AuthInterceptor} from './app/services/AuthInterceptor';

;

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    importProvidersFrom(HttpClientModule, FormsModule),

    provideHttpClient(withInterceptorsFromDi()),

    importProvidersFrom(ReactiveFormsModule),

    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
}).catch(err => console.error(err));

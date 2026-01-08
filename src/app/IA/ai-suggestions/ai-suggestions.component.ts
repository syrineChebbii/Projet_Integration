import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AiService } from '../../services/ai.service';
import { UserPreferences } from '../../models/user-preferences.model';
import { ItineraryOption } from '../../models/itinerary-option.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-ai-suggestions',
  templateUrl: './ai-suggestions.component.html',
  styleUrls: ['./ai-suggestions.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AiSuggestionsComponent implements OnInit {

  preferencesForm!: FormGroup;
  suggestions: ItineraryOption[] = [];
  loading = false;
  submitted = false;
  circuitTypes = [
    { value: 'CULTUREL', label: 'Culturel' },
    { value: 'AVENTURE', label: 'Aventure' },
    { value: 'DETENTE', label: 'Détente' }
  ];

  constructor(private fb: FormBuilder, private aiService: AiService) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const inOneWeek = new Date();
    inOneWeek.setDate(inOneWeek.getDate() + 7);

    this.preferencesForm = this.fb.group({
      maxBudget: [1500, [Validators.required, Validators.min(100), Validators.max(5000)]],
      startDate: [this.formatDate(tomorrow), Validators.required],
      endDate: [this.formatDate(inOneWeek), Validators.required],
      circuitType: ['CULTUREL', Validators.required]
    });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  onSubmit() {
    if (this.preferencesForm.invalid) return;

    this.loading = true;
    this.submitted = true;
    const prefs: UserPreferences = this.preferencesForm.value;

    this.aiService.getTopItineraries(prefs).subscribe({
      next: (data) => {
        console.log('Données reçues du service :', data);
        this.suggestions = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        alert('Erreur lors de la récupération des suggestions');
      }
    });
  }
  get formPristine(): boolean {
    return this.preferencesForm.pristine;
  }
  calculateTotal(suggestion: ItineraryOption): number {
    const flightPrice = suggestion.flight?.price || 0;
    const hotelPrice = suggestion.hotel?.pricePerNight || 0;
    const circuitDuration = suggestion.circuit?.duree || 0;
    const circuitPrice = suggestion.circuit?.prix || 0;

    return flightPrice + (hotelPrice * circuitDuration) + circuitPrice;
  }

}

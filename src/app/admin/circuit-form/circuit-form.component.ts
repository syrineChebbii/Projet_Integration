import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Circuit, CircuitService, Itineraire ,TypeCircuit} from '../../services/circuit.service';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-circuit-form',
  templateUrl: './circuit-form.component.html',
  styleUrls: ['./circuit-form.component.css'],
  imports: [CommonModule, ReactiveFormsModule]
})
export class CircuitFormComponent implements OnInit {
  circuitForm!: FormGroup;
  circuitId?: number;
  isEditMode = false;
  isSubmitting = false;

  typeCircuitOptions = Object.values(TypeCircuit);
  constructor(
    private fb: FormBuilder,
    private circuitService: CircuitService,
    public router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.circuitId = +this.route.snapshot.paramMap.get('id')!;
    this.isEditMode = !!this.circuitId;
    this.initForm();

    if (this.isEditMode && this.circuitId) {
      this.loadCircuitData();
    } else {
      // AJOUTEZ CE CODE : Ajoute un itinéraire vide par défaut pour la création
      this.addItineraire();
    }
  }

  initForm() {
    this.circuitForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      duree: [1, [Validators.required, Validators.min(1), Validators.max(365)]],
      prix: [0, [Validators.required, Validators.min(0)]],
      typeCircuit: ['CULTUREL', [Validators.required]],  // ← par défaut
      itineraires: this.fb.array([], [Validators.required, Validators.minLength(1)])
    });
  }

  get itineraires(): FormArray {
    return this.circuitForm.get('itineraires') as FormArray;
  }
  getUniqueCities(): number {
    if (!this.itineraires || this.itineraires.length === 0) return 0;

    const cities = this.itineraires.controls
      .map(control => control.get('ville')?.value)
      .filter(city => city && city.trim().length > 0);

    const uniqueCities = new Set(cities.map(city => city.toLowerCase().trim()));
    return uniqueCities.size;
  }
  getUniqueDays(): number {
    if (!this.itineraires || this.itineraires.length === 0) return 0;

    const days = this.itineraires.controls
      .map(control => control.get('jour')?.value)
      .filter(day => day !== null && day !== undefined && day > 0);

    const uniqueDays = new Set(days);
    return uniqueDays.size;
  }
  previewData() {
    console.log('Données du formulaire:', this.circuitForm.value);
    console.log('Statistiques:', {
      joursCouverts: this.getUniqueDays(),
      villes: this.getUniqueCities()
    });
    // Vous pouvez aussi afficher une modale ou un message
    alert(`Prévisualisation:\nJours couverts: ${this.getUniqueDays()}/${this.circuitForm.get('duree')?.value || 0}\nVilles: ${this.getUniqueCities()}`);
  }
  resetForm() {
    if (confirm('Voulez-vous vraiment réinitialiser le formulaire ?')) {
      this.circuitForm.reset({
        duree: 1,
        prix: 0
      });

      // Réinitialiser les itinéraires
      while (this.itineraires.length > 1) {
        this.itineraires.removeAt(0);
      }

      if (this.itineraires.length > 0) {
        this.itineraires.at(0).reset({
          ordre: 1,
          jour: 1
        });
      }
    }
  }
  addItineraire(itin?: Itineraire) {
    this.itineraires.push(this.fb.group({
      id: [itin?.id || null],
      ville: [itin?.ville || '', [Validators.required, Validators.minLength(2)]],
      lieu: [itin?.lieu || '', [Validators.required, Validators.minLength(3)]],
      ordre: [itin?.ordre || this.itineraires.length + 1,
        [Validators.required, Validators.min(1)]],
      jour: [itin?.jour || 1],
      description: [itin?.description || '']
    }));
  }

  removeItineraire(index: number) {
    if (this.itineraires.length > 1) {
      this.itineraires.removeAt(index);
      this.updateOrdreValues();
    }
  }

  updateOrdreValues() {
    this.itineraires.controls.forEach((control, index) => {
      control.get('ordre')?.setValue(index + 1, { emitEvent: false });
    });
  }

  loadCircuitData() {
    this.circuitService.getCircuitById(this.circuitId!).subscribe({
      next: (circuit) => this.populateForm(circuit),
      error: (err) => console.error('Erreur lors du chargement:', err)
    });
  }

  populateForm(circuit: Circuit) {
    this.circuitForm.patchValue({
      nom: circuit.nom,
      description: circuit.description,
      duree: circuit.duree,
      prix: circuit.prix,
      typeCircuit: circuit.typeCircuit || 'CULTUREL'
    });

    const sortedItineraires = [...(circuit.itineraires || [])]
      .sort((a, b) => a.ordre - b.ordre);

    sortedItineraires.forEach(itin => this.addItineraire(itin));
  }

  onSubmit() {
    if (this.circuitForm.invalid) {
      this.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const formValue = this.circuitForm.value;

    if (this.isEditMode && this.circuitId) {
      // MODE ÉDITION
      const circuitData: Circuit = {
        id: this.circuitId,
        typeCircuit: formValue.typeCircuit,
        ...formValue
      };

      this.circuitService.updateCircuit(this.circuitId, circuitData).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err)
      });
    } else {
      // MODE CRÉATION - ENLÈVE LES IDs
      const circuitData = {
        nom: formValue.nom,
        description: formValue.description,
        duree: formValue.duree,
        prix: formValue.prix,
        typeCircuit: formValue.typeCircuit,
        itineraires: formValue.itineraires.map((itin: any, index: number) => ({
          ville: itin.ville,
          lieu: itin.lieu,
          ordre: itin.ordre,
          jour: itin.jour ?? index + 1,   // valeur par défaut sûre
          description: itin.description ?? ''
        }))

      };

      // 'as any' pour contourner l'erreur TypeScript
      this.circuitService.createCircuit(circuitData as any).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err)
      });
    }
  }

  private handleSuccess() {
    this.isSubmitting = false;
    this.showSuccessMessage();
    setTimeout(() => {
      this.router.navigate(['/admin/circuits']);
    }, 1500);
  }

  private handleError(err: any) {
    console.error('Erreur:', err);
    this.isSubmitting = false;
    alert('Une erreur est survenue. Veuillez réessayer.');
  }

  markAllAsTouched() {
    Object.values(this.circuitForm.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormArray) {
        control.controls.forEach(group => {
          Object.values((group as FormGroup).controls).forEach(c => c.markAsTouched());
        });
      }
    });
  }

  showSuccessMessage() {
    const message = this.isEditMode
      ? '✅ Circuit mis à jour avec succès!'
      : '🎉 Circuit créé avec succès!';
    alert(message);
  }

  get isFormPristine(): boolean {
    return this.circuitForm?.pristine ?? true;
  }
}

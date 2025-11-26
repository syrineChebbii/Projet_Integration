import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interfaces définies directement dans le composant
export interface Vol {
  id: string;
  compagnie: string;
  numeroVol: string;
  depart: {
    aeroport: string;
    terminal: string;
    heure: string;
    date: string;
    ville: string;
  };
  arrivee: {
    aeroport: string;
    terminal: string;
    heure: string;
    date: string;
    ville: string;
  };
  duree: string;
  escales: number;
  direct: boolean;
  prix: number;
  prixOriginal?: number;
  bagage: {
    main: boolean;
    soute: boolean;
  };
  emissionCO2: number;
  alliance?: 'SkyTeam' | 'Star Alliance' | 'Oneworld';
  partageCode: boolean;
  avion?: string;
  recommande?: boolean;
  moinsCher?: boolean;
}

export interface PeriodeVol {
  dateAller: string;
  dateRetour: string;
  prix: number;
  moinsCher?: boolean;
  recommande?: boolean;
}

@Component({
  selector: 'app-vols',
  templateUrl: './vols.component.html',
  styleUrls: ['./vols.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class VolsComponent implements OnChanges {
  @Input() vols: Vol[] = [];
  @Input() periodes: PeriodeVol[] = [];
  @Input() criteres: any;
  @Input() chargement = false;

  volsFiltres: Vol[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['vols']) {
      this.volsFiltres = [...this.vols];
    }
  }

  obtenirDureeFormatee(duree: string): string {
    const [heures, minutes] = duree.split('h');
    return `${heures}h${minutes}`;
  }

  obtenirPourcentageCO2(vol: Vol): number {
    const emissionMax = 500;
    return Math.round((vol.emissionCO2 / emissionMax) * 100);
  }

  formaterPrix(prix: number): string {
    return prix.toFixed(0);
  }

  selectionnerVol(vol: Vol) {
    console.log('Vol sélectionné:', vol);
    // Émettre un événement ou naviguer vers la réservation
  }

  obtenirLabelBagage(vol: Vol): string {
    if (vol.bagage.main && vol.bagage.soute) {
      return 'Bagage main + soute inclus';
    } else if (vol.bagage.main) {
      return 'Bagage à main inclus';
    } else if (vol.bagage.soute) {
      return 'Bagage en soute inclus';
    }
    return 'Bagage non inclus';
  }

  formaterDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short'
    });
  }
}
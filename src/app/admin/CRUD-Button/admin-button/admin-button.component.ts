// admin/CRUD-Button/admin-button/admin-button.component.ts
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-button',
  standalone: true,
  imports: [CommonModule, RouterModule], // Important: importer RouterModule
  templateUrl: './admin-button.component.html',
  styleUrls: ['./admin-button.component.css']
})
export class AdminButtonComponent {
  constructor(public router: Router) {} // Rendre router public pour le template

  navigateTo(path: string) {
    this.router.navigate([`/admin/${path}`]);
  }
}

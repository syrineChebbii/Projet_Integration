import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css']
})
export class UserCreateComponent {

  user = {
    nom: '',
    prenom: '',
    email: '',
    motDePasse: '',
    sexe: '',
    role: 'ROLE_USER'
  };

  showPassword = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  createUser() {
    if (!this.user.nom || !this.user.prenom || !this.user.email || !this.user.motDePasse) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (this.user.motDePasse.length < 8) {
      alert('❌ Le mot de passe doit contenir au minimum 8 caractères');
      return;
    }

    const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    if (!strongPasswordRegex.test(this.user.motDePasse)) {
      alert('❌ Le mot de passe doit contenir au moins une lettre et un chiffre');
      return;
    }

    this.userService.createUser(this.user).subscribe({
      next: () => {
        alert('Utilisateur créé avec succès');
        this.router.navigate(['/admin/users']);
      },
      error: err => {
        const errorMessage = err.error?.error || 'Erreur lors de la création';
        alert(errorMessage);
      }
    });
  }

}

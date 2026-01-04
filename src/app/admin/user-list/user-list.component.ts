import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import {CommonModule} from '@angular/common';
import {Router, RouterModule} from '@angular/router';
@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  standalone: true,
  imports: [CommonModule,RouterModule]
})
export class UserListComponent implements OnInit {

  users: any[] = [];

  constructor(private userService: UserService ,private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe(data => {
      this.users = data;
    });
  }

  deleteUser(id: number) {
    if (confirm('Voulez-vous supprimer cet utilisateur ?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          alert('Utilisateur supprimé avec succès');
          this.loadUsers();
        },
        error: (err) => {
          if (err.status === 403) {
            alert('Impossible de supprimer un utilisateur avec le rôle ADMIN');
          } else {
            alert('Une erreur est survenue lors de la suppression');
          }
        }
      });
    }
  }
  editUser(id: number) {
    this.router.navigate(['/admin/users/edit', id]);
  }
  viewUser(id: number) {
    this.router.navigate(['/admin/users', id]); // chemin vers UserDetailComponent
  }
// ... après les autres méthodes de la classe

  getAdminUsersCount(): number {
    return this.users.filter(user => user.role === 'ROLE_ADMIN').length;
  }

  getRegularUsersCount(): number {
    return this.users.filter(user => user.role === 'ROLE_USER').length;
  }
}

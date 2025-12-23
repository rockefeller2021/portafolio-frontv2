import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { UserData } from '../../../../core/models/api.models';
import { SweetAlertService } from '../../../../core/services/sweetalert.service';

/**
 * Componente UserList
 * 
 * Lista todos los usuarios del sistema con opciones de editar y eliminar.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-user-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export default class UserList implements OnInit {
  /**
   * Lista de usuarios
   */
  protected users = signal<UserData[]>([]);

  /**
   * Indica si los datos están cargando
   */
  protected loading = signal<boolean>(true);

  constructor(
    private userService: UserService,
    private sweetAlert: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Carga todos los usuarios
   */
  private loadUsers(): void {
    this.loading.set(true);
    
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar usuarios:', err);
        this.loading.set(false);
        this.sweetAlert.error(
          'Error',
          'No se pudieron cargar los usuarios'
        );
      }
    });
  }

  /**
   * Elimina un usuario con confirmación
   */
  protected deleteUser(user: UserData): void {
    this.sweetAlert.confirm(
      '¿Estás seguro?',
      `Se eliminará el usuario "${user.username}"`
    ).then((result) => {
      if (result.isConfirmed) {
        this.userService.deleteUser(user.id).subscribe({
          next: () => {
            this.sweetAlert.successWithTimer(
              '¡Eliminado!',
              'El usuario ha sido eliminado'
            );
            this.loadUsers();
          },
          error: (err) => {
            console.error('Error al eliminar usuario:', err);
            this.sweetAlert.error(
              'Error',
              'No se pudo eliminar el usuario'
            );
          }
        });
      }
    });
  }

  /**
   * Formatea una fecha
   */
  protected formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}

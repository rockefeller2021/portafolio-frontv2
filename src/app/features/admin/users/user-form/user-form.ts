import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { CreateUserRequest, UpdateUserRequest } from '../../../../core/models/api.models';
import { SweetAlertService } from '../../../../core/services/sweetalert.service';

/**
 * Componente UserForm
 * 
 * Formulario para crear y editar usuarios.
 * Detecta automáticamente el modo (crear/editar) según la ruta.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-user-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export default class UserForm implements OnInit {
  /**
   * Formulario de usuario
   */
  protected userForm: FormGroup;

  /**
   * Indica si está en modo edición
   */
  protected isEditMode = signal<boolean>(false);

  /**
   * ID del usuario en modo edición
   */
  protected userId: number | null = null;

  /**
   * Indica si se está guardando
   */
  protected saving = signal<boolean>(false);

  /**
   * Indica si está cargando datos
   */
  protected loading = signal<boolean>(false);

  /**
   * Roles disponibles
   */
  protected roles = ['ADMIN', 'USER'];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private sweetAlert: SweetAlertService
  ) {
    // Crear formulario con validaciones
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      role: ['USER', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Detectar si es modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.userId = parseInt(id, 10);
      this.loadUser(this.userId);
      
      // En modo edición, password es opcional
      this.userForm.get('password')?.clearValidators();
      this.userForm.get('password')?.setValidators([Validators.minLength(6)]);
      this.userForm.get('confirmPassword')?.clearValidators();
      this.userForm.get('username')?.disable();
    }
  }

  /**
   * Carga un usuario para editar
   */
  private loadUser(id: number): void {
    this.loading.set(true);

    this.userService.getUserById(id).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          username: user.username,
          email: user.email,
          role: user.role
        });
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar usuario:', err);
        this.loading.set(false);
        this.sweetAlert.error(
          'Error',
          'No se pudo cargar el usuario'
        ).then(() => {
          this.router.navigate(['/admin/users']);
        });
      }
    });
  }

  /**
   * Maneja el submit del formulario
   */
  protected onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    // Validar que las contraseñas coincidan (solo si se proporcionó contraseña)
    const password = this.userForm.get('password')?.value;
    const confirmPassword = this.userForm.get('confirmPassword')?.value;
    
    if (password && password !== confirmPassword) {
      this.sweetAlert.error(
        'Error',
        'Las contraseñas no coinciden'
      );
      return;
    }

    this.saving.set(true);

    if (this.isEditMode() && this.userId) {
      // Modo edición
      const updateData: UpdateUserRequest = {
        email: this.userForm.get('email')?.value,
        role: this.userForm.get('role')?.value
      };

      // Solo incluir password si se proporcionó
      if (password) {
        updateData.password = password;
      }

      this.userService.updateUser(this.userId, updateData).subscribe({
        next: () => {
          this.saving.set(false);
          this.sweetAlert.successWithTimer(
            '¡Actualizado!',
            'El usuario ha sido actualizado correctamente'
          ).then(() => {
            this.router.navigate(['/admin/users']);
          });
        },
        error: (err) => {
          console.error('Error al actualizar usuario:', err);
          this.saving.set(false);
          this.sweetAlert.error(
            'Error',
            err.error?.message || 'No se pudo actualizar el usuario'
          );
        }
      });
    } else {
      // Modo crear
      const createData: CreateUserRequest = {
        username: this.userForm.get('username')?.value,
        email: this.userForm.get('email')?.value,
        password: password,
        role: this.userForm.get('role')?.value
      };

      this.userService.createUser(createData).subscribe({
        next: () => {
          this.saving.set(false);
          this.sweetAlert.successWithTimer(
            '¡Creado!',
            'El usuario ha sido creado correctamente'
          ).then(() => {
            this.router.navigate(['/admin/users']);
          });
        },
        error: (err) => {
          console.error('Error al crear usuario:', err);
          this.saving.set(false);
          this.sweetAlert.error(
            'Error',
            err.error?.message || 'No se pudo crear el usuario'
          );
        }
      });
    }
  }

  /**
   * Cancela y vuelve a la lista
   */
  protected cancel(): void {
    this.router.navigate(['/admin/users']);
  }

  /**
   * Verifica si un campo tiene errores
   */
  protected hasError(field: string): boolean {
    const control = this.userForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Obtiene el mensaje de error de un campo
   */
  protected getErrorMessage(field: string): string {
    const control = this.userForm.get(field);
    
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (control?.hasError('email')) {
      return 'Email inválido';
    }
    
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    
    return '';
  }
}

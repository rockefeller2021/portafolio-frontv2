import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { SweetAlertService } from '../../../core/services/sweetalert.service';

/**
 * Componente Login
 * 
 * Página de autenticación para acceder al panel de administración.
 * Incluye formulario reactivo con validaciones y manejo de errores.
 * 
 * Credenciales por defecto:
 * - Usuario: admin
 * - Contraseña: admin123
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export default class Login {
  /**
   * Formulario de login
   */
  protected loginForm: FormGroup;

  /**
   * Indica si se está procesando el login
   */
  protected loading = signal<boolean>(false);

  /**
   * Mensaje de error si falla el login
   */
  protected errorMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private sweetAlert: SweetAlertService
  ) {
    // Crear formulario con validaciones
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Si ya está autenticado, redirigir al dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/admin/dashboard']);
    }
  }

  /**
   * Maneja el submit del formulario de login
   */
  protected onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    const { username, password } = this.loginForm.value;

    this.authService.login({ username, password }).subscribe({
      next: () => {
        // Login exitoso
        this.sweetAlert.successWithTimer(
          '¡Bienvenido!',
          'Has iniciado sesión correctamente'
        );

        // Obtener returnUrl o ir al dashboard
        const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/admin/dashboard';
        this.router.navigate([returnUrl]);
      },
      error: (err) => {
        console.error('Error en login:', err);
        this.loading.set(false);
        
        const errorMsg = err.error?.message || 'Credenciales inválidas';
        this.errorMessage.set(errorMsg);

        this.sweetAlert.error(
          'Error de autenticación',
          errorMsg
        );
      }
    });
  }

  /**
   * Verifica si un campo tiene errores y fue tocado
   */
  protected hasError(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Obtiene el mensaje de error de un campo
   */
  protected getErrorMessage(field: string): string {
    const control = this.loginForm.get(field);
    
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    
    return '';
  }
}

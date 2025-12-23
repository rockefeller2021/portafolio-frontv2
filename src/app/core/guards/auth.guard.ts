import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard de autenticación para rutas protegidas.
 * 
 * Verifica si el usuario está autenticado antes de permitir
 * el acceso a rutas del panel de administración.
 * 
 * Si no está autenticado, redirige a /admin/login con el
 * returnUrl para volver después del login.
 * 
 * @author Rafael Alvarado García
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirigir a login guardando la URL de destino
  router.navigate(['/admin/login'], {
    queryParams: { returnUrl: state.url }
  });
  
  return false;
};

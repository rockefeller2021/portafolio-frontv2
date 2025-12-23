import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * Interceptor de autenticación JWT.
 * 
 * Este interceptor agrega automáticamente el token JWT al header Authorization
 * de todas las peticiones HTTP salientes si el usuario está autenticado.
 * 
 * @author Rafael Alvarado García
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Si hay token, clonar la petición y agregar el header Authorization
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }

  // Si no hay token, continuar con la petición original
  return next(req);
};

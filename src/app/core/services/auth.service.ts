import { Injectable, signal, computed } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, tap, catchError } from 'rxjs';
import { environment } from '../config/environment';
import { LoginRequest, LoginResponse, UserData } from '../models/api.models';

/**
 * Servicio de autenticación.
 * 
 * Maneja el login, logout, almacenamiento del token JWT y estado de autenticación.
 * Utiliza Signals para gestión reactiva del estado.
 * 
 * @author Rafael Alvarado García
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';
  private readonly apiUrl = `${environment.apiUrl}/auth`;

  /**
   * Signal que indica si el usuario está autenticado
   */
  private isAuthenticatedSignal = signal<boolean>(this.hasToken());

  /**
   * Signal con los datos del usuario autenticado
   */
  private currentUserSignal = signal<UserData | null>(this.loadUserFromStorage());

  /**
   * Computed signal de solo lectura para el estado de autenticación
   */
  public readonly isAuthenticated = computed(() => this.isAuthenticatedSignal());

  /**
   * Computed signal de solo lectura para el usuario actual
   */
  public readonly currentUser = computed(() => this.currentUserSignal());

  constructor(private http: HttpClient) {}

  /**
   * Realiza el login del usuario.
   * 
   * @param credentials Credenciales de login
   * @returns Observable con la respuesta del login
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap(response => {
          // Guardar token y usuario en localStorage
          this.saveToken(response.token);
          this.saveUser(response.user);
          
          // Actualizar signals
          this.isAuthenticatedSignal.set(true);
          this.currentUserSignal.set(response.user);
        }),
        catchError(this.handleError)
      );
  }

  /**
   * Cierra la sesión del usuario.
   */
  logout(): void {
    // Limpiar localStorage
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    
    // Actualizar signals
    this.isAuthenticatedSignal.set(false);
    this.currentUserSignal.set(null);
  }

  /**
   * Obtiene el token JWT almacenado.
   * 
   * @returns Token JWT o null si no existe
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Verifica si existe un token almacenado.
   * 
   * @returns true si existe token, false si no
   */
  private hasToken(): boolean {
    return !!this.getToken();
  }

  /**
   * Guarda el token en localStorage.
   * 
   * @param token Token JWT
   */
  private saveToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Guarda los datos del usuario en localStorage.
   * 
   * @param user Datos del usuario
   */
  private saveUser(user: UserData): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  /**
   * Carga los datos del usuario desde localStorage.
   * 
   * @returns Datos del usuario o null si no existen
   */
  private loadUserFromStorage(): UserData | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  /**
   * Maneja errores HTTP.
   * 
   * @param error Error HTTP
   * @returns Observable con el error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ha ocurrido un error';

    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
    }

    console.error('Error en AuthService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

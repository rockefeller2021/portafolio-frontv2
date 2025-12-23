import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../config/environment';
import { UserData, CreateUserRequest, UpdateUserRequest } from '../models/api.models';

/**
 * Servicio de gestión de usuarios.
 * 
 * Proporciona métodos para operaciones CRUD de usuarios.
 * Todos los métodos requieren autenticación.
 * 
 * @author Rafael Alvarado García
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los usuarios
   */
  getAllUsers(): Observable<UserData[]> {
    return this.http.get<UserData[]>(this.apiUrl);
  }

  /**
   * Obtiene un usuario por ID
   */
  getUserById(id: number): Observable<UserData> {
    return this.http.get<UserData>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crea un nuevo usuario
   */
  createUser(user: CreateUserRequest): Observable<UserData> {
    return this.http.post<UserData>(this.apiUrl, user);
  }

  /**
   * Actualiza un usuario existente
   */
  updateUser(id: number, user: UpdateUserRequest): Observable<UserData> {
    return this.http.put<UserData>(`${this.apiUrl}/${id}`, user);
  }

  /**
   * Elimina un usuario
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

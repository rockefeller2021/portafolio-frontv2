import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, catchError } from 'rxjs';
import { environment } from '../config/environment';
import { ContactRequest, ContactResponse, ContactMessage } from '../models/api.models';

/**
 * Servicio de gestión de mensajes de contacto.
 * 
 * Proporciona métodos para enviar mensajes de contacto y gestionarlos
 * (solo para administradores autenticados).
 * 
 * @author Rafael Alvarado García
 */
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly apiUrl = `${environment.apiUrl}/contact`;

  constructor(private http: HttpClient) {}

  /**
   * Envía un mensaje de contacto.
   * 
   * @param message Datos del mensaje
   * @returns Observable con la respuesta
   */
  sendMessage(message: ContactRequest): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(this.apiUrl, message)
      .pipe(catchError(this.handleError));
  }

  /**
   * Obtiene todos los mensajes (requiere autenticación).
   * 
   * @returns Observable con la lista de mensajes
   */
  getAllMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(`${this.apiUrl}/messages`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Obtiene solo los mensajes no leídos (requiere autenticación).
   * 
   * @returns Observable con la lista de mensajes no leídos
   */
  getUnreadMessages(): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>(`${this.apiUrl}/messages/unread`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Marca un mensaje como leído (requiere autenticación).
   * 
   * @param id ID del mensaje
   * @returns Observable con el mensaje actualizado
   */
  markAsRead(id: number): Observable<ContactMessage> {
    return this.http.put<ContactMessage>(`${this.apiUrl}/messages/${id}/read`, {})
      .pipe(catchError(this.handleError));
  }

  /**
   * Obtiene el contador de mensajes no leídos (requiere autenticación).
   * 
   * @returns Observable con el contador
   */
  getUnreadCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.apiUrl}/messages/unread/count`)
      .pipe(catchError(this.handleError));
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

    console.error('Error en ContactService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, catchError } from 'rxjs';
import { environment } from '../config/environment';
import { BlogPost, CreatePostRequest, UpdatePostRequest } from '../models/api.models';

/**
 * Servicio de gestión de posts del blog.
 * 
 * Proporciona métodos para interactuar con la API REST del blog,
 * incluyendo operaciones CRUD y filtrado por categoría.
 * 
 * @author Rafael Alvarado García
 */
@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private readonly apiUrl = `${environment.apiUrl}/blog/posts`;

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los posts publicados.
   * 
   * @returns Observable con la lista de posts
   */
  getAllPublishedPosts(): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  /**
   * Obtiene un post por su ID.
   * 
   * @param id ID del post
   * @returns Observable con el post
   */
  getPostById(id: number): Observable<BlogPost> {
    return this.http.get<BlogPost>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Obtiene posts filtrados por categoría.
   * 
   * @param category Categoría a filtrar
   * @returns Observable con la lista de posts
   */
  getPostsByCategory(category: string): Observable<BlogPost[]> {
    return this.http.get<BlogPost[]>(`${this.apiUrl}/category/${category}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Crea un nuevo post (requiere autenticación).
   * 
   * @param post Datos del post a crear
   * @returns Observable con el post creado
   */
  createPost(post: CreatePostRequest): Observable<BlogPost> {
    return this.http.post<BlogPost>(this.apiUrl, post)
      .pipe(catchError(this.handleError));
  }

  /**
   * Actualiza un post existente (requiere autenticación).
   * 
   * @param id ID del post a actualizar
   * @param post Datos de actualización
   * @returns Observable con el post actualizado
   */
  updatePost(id: number, post: UpdatePostRequest): Observable<BlogPost> {
    return this.http.put<BlogPost>(`${this.apiUrl}/${id}`, post)
      .pipe(catchError(this.handleError));
  }

  /**
   * Elimina un post (requiere autenticación).
   * 
   * @param id ID del post a eliminar
   * @returns Observable vacío
   */
  deletePost(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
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

    console.error('Error en BlogService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

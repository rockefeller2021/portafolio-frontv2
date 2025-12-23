import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogService } from '../../core/services/blog.service';
import { BlogPost } from '../../core/models/api.models';

/**
 * Componente Blog
 * 
 * Sección de blog con vista pública de posts técnicos.
 * Incluye filtros por categoría, tarjetas interactivas,
 * y diseño Cyberpunk.
 * 
 * Ahora conectado con el backend Spring Boot para obtener posts reales.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  /**
   * Categoría seleccionada para filtrar
   */
  protected selectedCategory = signal<string>('all');

  /**
   * Lista de posts del blog obtenidos del backend
   */
  protected posts = signal<BlogPost[]>([]);

  /**
   * Indica si los posts están cargando
   */
  protected loading = signal<boolean>(true);

  /**
   * Mensaje de error si falla la carga
   */
  protected error = signal<string | null>(null);

  /**
   * Categorías disponibles
   */
  protected categories = ['all', 'Testing', 'Frontend', 'Backend', 'IA'];

  /**
   * Posts filtrados según la categoría seleccionada
   */
  protected filteredPosts = computed(() => {
    const category = this.selectedCategory();
    const allPosts = this.posts();
    
    if (category === 'all') {
      return allPosts;
    }
    return allPosts.filter(post => post.category === category);
  });

  constructor(private blogService: BlogService) {}

  /**
   * Inicializa el componente y carga los posts
   */
  ngOnInit(): void {
    this.loadPosts();
  }

  /**
   * Carga los posts desde el backend
   */
  private loadPosts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.blogService.getAllPublishedPosts().subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar posts:', err);
        this.error.set('Error al cargar los posts. Por favor, intenta más tarde.');
        this.loading.set(false);
      }
    });
  }

  /**
   * Seleccionar categoría
   */
  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  /**
   * Formatear fecha
   */
  protected formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }
}

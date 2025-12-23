import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../../../core/services/blog.service';
import { BlogPost } from '../../../../core/models/api.models';
import { SweetAlertService } from '../../../../core/services/sweetalert.service';

/**
 * Componente PostList
 * 
 * Lista todos los posts del blog con opciones de editar y eliminar.
 * Incluye filtros por categoría y estado (publicado/borrador).
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-post-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css'
})
export default class PostList implements OnInit {
  /**
   * Lista de posts
   */
  protected posts = signal<BlogPost[]>([]);

  /**
   * Posts filtrados
   */
  protected filteredPosts = signal<BlogPost[]>([]);

  /**
   * Indica si los datos están cargando
   */
  protected loading = signal<boolean>(true);

  /**
   * Filtro de categoría seleccionado
   */
  protected selectedCategory = signal<string>('all');

  /**
   * Filtro de estado seleccionado
   */
  protected selectedStatus = signal<string>('all');

  /**
   * Categorías disponibles
   */
  protected categories = ['Testing', 'Frontend', 'Backend', 'IA'];

  constructor(
    private blogService: BlogService,
    private sweetAlert: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  /**
   * Carga todos los posts del blog
   */
  private loadPosts(): void {
    this.loading.set(true);
    
    this.blogService.getAllPublishedPosts().subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.filteredPosts.set(posts);
        this.loading.set(false);
        this.applyFilters();
      },
      error: (err) => {
        console.error('Error al cargar posts:', err);
        this.loading.set(false);
        this.sweetAlert.error(
          'Error',
          'No se pudieron cargar los posts'
        );
      }
    });
  }

  /**
   * Aplica los filtros seleccionados
   */
  protected applyFilters(): void {
    let filtered = this.posts();

    // Filtrar por categoría
    if (this.selectedCategory() !== 'all') {
      filtered = filtered.filter(p => p.category === this.selectedCategory());
    }

    // Filtrar por estado
    if (this.selectedStatus() !== 'all') {
      const isPublished = this.selectedStatus() === 'published';
      filtered = filtered.filter(p => p.published === isPublished);
    }

    this.filteredPosts.set(filtered);
  }

  /**
   * Cambia el filtro de categoría
   */
  protected onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.applyFilters();
  }

  /**
   * Cambia el filtro de estado
   */
  protected onStatusChange(status: string): void {
    this.selectedStatus.set(status);
    this.applyFilters();
  }

  /**
   * Elimina un post con confirmación
   */
  protected deletePost(post: BlogPost): void {
    this.sweetAlert.confirm(
      '¿Estás seguro?',
      `Se eliminará el post "${post.title}"`
    ).then((result) => {
      if (result.isConfirmed) {
        this.blogService.deletePost(post.id).subscribe({
          next: () => {
            this.sweetAlert.successWithTimer(
              '¡Eliminado!',
              'El post ha sido eliminado'
            );
            this.loadPosts();
          },
          error: (err) => {
            console.error('Error al eliminar post:', err);
            this.sweetAlert.error(
              'Error',
              'No se pudo eliminar el post'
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

import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { BlogService } from '../../../core/services/blog.service';
import { ContactService } from '../../../core/services/contact.service';
import { BlogPost, ContactMessage } from '../../../core/models/api.models';

/**
 * Componente Dashboard
 * 
 * Panel principal de administración con estadísticas y accesos rápidos.
 * Muestra métricas clave del portafolio y enlaces a las secciones de gestión.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export default class Dashboard implements OnInit {
  /**
   * Estadísticas del dashboard
   */
  protected stats = signal({
    totalPosts: 0,
    totalMessages: 0,
    unreadMessages: 0
  });

  /**
   * Posts recientes (últimos 5)
   */
  protected recentPosts = signal<BlogPost[]>([]);

  /**
   * Mensajes recientes (últimos 5)
   */
  protected recentMessages = signal<ContactMessage[]>([]);

  /**
   * Indica si los datos están cargando
   */
  protected loading = signal<boolean>(true);

  /**
   * Usuario actual
   */
  protected currentUser = computed(() => this.authService.currentUser());

  constructor(
    private authService: AuthService,
    private blogService: BlogService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadRecentPosts();
    this.loadRecentMessages();
  }

  /**
   * Carga las estadísticas
   */
  private loadStats(): void {
    // Cargar total de posts
    this.blogService.getAllPublishedPosts().subscribe({
      next: (posts) => {
        this.stats.update(s => ({ ...s, totalPosts: posts.length }));
      },
      error: (err) => console.error('Error al cargar posts:', err)
    });

    // Cargar total de mensajes
    this.contactService.getAllMessages().subscribe({
      next: (messages) => {
        this.stats.update(s => ({ ...s, totalMessages: messages.length }));
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar mensajes:', err);
        this.loading.set(false);
      }
    });

    // Cargar contador de no leídos
    this.contactService.getUnreadCount().subscribe({
      next: (response) => {
        this.stats.update(s => ({ ...s, unreadMessages: response.count }));
      },
      error: (err) => console.error('Error al cargar contador:', err)
    });
  }

  /**
   * Carga los posts recientes
   */
  private loadRecentPosts(): void {
    this.blogService.getAllPublishedPosts().subscribe({
      next: (posts) => {
        // Ordenar por fecha y tomar los 5 más recientes
        const sorted = posts.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.recentPosts.set(sorted.slice(0, 5));
      },
      error: (err) => console.error('Error al cargar posts recientes:', err)
    });
  }

  /**
   * Carga los mensajes recientes
   */
  private loadRecentMessages(): void {
    this.contactService.getAllMessages().subscribe({
      next: (messages) => {
        // Ordenar por fecha y tomar los 5 más recientes
        const sorted = messages.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        this.recentMessages.set(sorted.slice(0, 5));
      },
      error: (err) => console.error('Error al cargar mensajes recientes:', err)
    });
  }

  /**
   * Formatea una fecha de forma relativa
   */
  protected formatRelativeDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Hace un momento';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;
    
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }
}

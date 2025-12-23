import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ContactService } from '../../../core/services/contact.service';

/**
 * Layout del panel de administración con sidebar
 */
@Component({
  selector: 'app-admin-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export default class AdminLayout implements OnInit {
  /**
   * Indica si el sidebar está abierto (mobile)
   */
  protected sidebarOpen = signal<boolean>(false);

  /**
   * Contador de mensajes no leídos
   */
  protected unreadCount = signal<number>(0);

  /**
   * Items del menú
   */
  protected menuItems = [
    {
      icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
      label: 'Dashboard',
      route: '/admin/dashboard',
      badge: false
    },
    {
      icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
      label: 'Posts',
      route: '/admin/posts',
      badge: false
    },
    {
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      label: 'Mensajes',
      route: '/admin/messages',
      badge: true
    },
    {
      icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
      label: 'Usuarios',
      route: '/admin/users',
      badge: false
    }
  ];

  constructor(
    protected authService: AuthService,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {
    this.loadUnreadCount();
    // Actualizar cada 30 segundos
    setInterval(() => this.loadUnreadCount(), 30000);
  }

  /**
   * Carga el contador de mensajes no leídos
   */
  private loadUnreadCount(): void {
    this.contactService.getUnreadCount().subscribe({
      next: (response) => {
        this.unreadCount.set(response.count);
      },
      error: (err) => console.error('Error al cargar contador:', err)
    });
  }

  /**
   * Toggle sidebar en mobile
   */
  protected toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  /**
   * Cierra el sidebar
   */
  protected closeSidebar(): void {
    this.sidebarOpen.set(false);
  }
}

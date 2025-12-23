import { Component, signal, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

/**
 * Componente Navbar
 * 
 * Barra de navegación responsiva con diseño Cyberpunk.
 * Incluye logo "RA" con efecto neón, menú hamburguesa para móviles,
 * y navegación a las secciones principales del portafolio.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  /**
   * Signal que controla el estado del menú móvil (abierto/cerrado)
   */
  protected isMenuOpen = signal<boolean>(false);

  /**
   * Estado de autenticación
   */
  protected isAuthenticated = computed(() => this.authService.isAuthenticated());

  /**
   * Usuario actual
   */
  protected currentUser = computed(() => this.authService.currentUser());

  /**
   * Lista de enlaces de navegación
   */
  protected navLinks = [
    { label: 'Acerca de mí', route: '/about' },
    { label: 'Portafolio', route: '/portfolio' },
    { label: 'Tecnologías', route: '/technologies' },
    { label: 'Blog', route: '/blog' },
    { label: 'Contacto', route: '/contact' },
    { label: 'Consola', route: '/console' },
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  /**
   * Alterna el estado del menú móvil
   */
  protected toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  /**
   * Cierra el menú móvil
   */
  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  /**
   * Cierra sesión y redirige al home
   */
  protected logout(): void {
    this.authService.logout();
    this.closeMenu();
    this.router.navigate(['/']);
  }
}

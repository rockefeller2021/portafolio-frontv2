import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Componente Footer
 * 
 * Footer con diseño Cyberpunk que incluye enlaces a redes sociales
 * (GitHub, LinkedIn) y copyright dinámico con el año actual.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  /**
   * Año actual para el copyright (calculado dinámicamente)
   */
  protected currentYear = new Date().getFullYear();

  /**
   * Enlaces a redes sociales
   */
  protected socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/rockefeller2021',
      icon: 'github',
      ariaLabel: 'Visitar perfil de GitHub'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rafael-enrique-alvarado-garcia-93a90578/',
      icon: 'linkedin',
      ariaLabel: 'Visitar perfil de LinkedIn'
    }
  ];
}

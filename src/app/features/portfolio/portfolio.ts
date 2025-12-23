import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Interface para un proyecto
 */
interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

/**
 * Componente Portfolio
 * 
 * Sección que muestra los proyectos destacados del portafolio.
 * Incluye tarjetas interactivas con información de cada proyecto,
 * tecnologías utilizadas y enlaces a GitHub.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-portfolio',
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  /**
   * Lista de proyectos destacados
   */
  protected projects: Project[] = [
    {
      title: 'VitaTrack API',
      description: 'API REST para seguimiento de salud y bienestar. Sistema completo con gestión de usuarios, métricas de salud y análisis de datos.',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API', 'JWT'],
      githubUrl: 'https://github.com/rockefeller2021/vitatrack-api',
      featured: true
    },
    {
      title: 'TestQARalv',
      description: 'Framework de automatización de pruebas QA con herramientas modernas. Incluye tests automatizados, reportes detallados y mejores prácticas de testing.',
      technologies: ['Java', 'Selenium', 'TestNG', 'Maven', 'CI/CD'],
      githubUrl: 'https://github.com/rockefeller2021/testQARalv',
      featured: true
    },
    {
      title: 'FluorFlix',
      description: 'Plataforma de streaming de películas desarrollada con Angular. Interfaz moderna y responsive con búsqueda avanzada, gestión de favoritos y reproducción de contenido.',
      technologies: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'API Integration'],
      githubUrl: 'https://github.com/rockefeller2021/fluor-flix',
      featured: true
    }
  ];

  /**
   * Obtener proyectos destacados
   */
  protected get featuredProjects(): Project[] {
    return this.projects.filter(p => p.featured);
  }
}

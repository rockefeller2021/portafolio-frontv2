import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Interface para una tecnología
 */
interface Technology {
  name: string;
  category: string;
  color: string;
  icon: string; // Emoji o símbolo
}

/**
 * Componente Technologies
 * 
 * Sección que muestra las tecnologías dominadas mediante un carrusel infinito.
 * Incluye logos y descripciones de Java, Python, Angular, Spring Boot,
 * Playwright, Selenium y Gemini AI.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-technologies',
  imports: [CommonModule],
  templateUrl: './technologies.html',
  styleUrl: './technologies.css',
})
export class Technologies {
  /**
   * Lista de tecnologías dominadas
   */
  protected technologies: Technology[] = [
    {
      name: 'Java',
      category: 'Backend',
      color: 'text-orange-500',
      icon: '☕'
    },
    {
      name: 'Python',
      category: 'Backend & Automation',
      color: 'text-blue-400',
      icon: '🐍'
    },
    {
      name: 'Angular',
      category: 'Frontend',
      color: 'text-red-500',
      icon: '🅰️'
    },
    {
      name: 'Spring Boot',
      category: 'Backend Framework',
      color: 'text-green-500',
      icon: '🍃'
    },
    {
      name: 'Playwright',
      category: 'Testing',
      color: 'text-green-400',
      icon: '🎭'
    },
    {
      name: 'Selenium',
      category: 'Testing',
      color: 'text-green-600',
      icon: '🧪'
    },
    {
      name: 'Gemini AI',
      category: 'Artificial Intelligence',
      color: 'text-purple-400',
      icon: '🤖'
    }
  ];

  /**
   * Duplicar el array para el efecto de carrusel infinito
   */
  protected get duplicatedTechnologies(): Technology[] {
    return [...this.technologies, ...this.technologies];
  }
}

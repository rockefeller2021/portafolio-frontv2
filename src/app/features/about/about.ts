import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceCounter } from './components/experience-counter/experience-counter';

/**
 * Componente About (Acerca de Mí)
 * 
 * Sección que presenta la información profesional de Rafael Alvarado García,
 * incluyendo descripción, habilidades y un contador de experiencia en tiempo real.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-about',
  imports: [CommonModule, ExperienceCounter],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  /**
   * Información profesional
   */
  protected profile = {
    name: 'Rafael Alvarado García',
    role: 'QA Engineer & Software Developer',
    company: 'NTTDATA',
    description: `Ingeniero de QA y Desarrollador de Software con experiencia en automatización de pruebas, 
    desarrollo full-stack y tecnologías de vanguardia. Especializado en Java, Python, Angular y Spring Boot, 
    con un enfoque en la calidad del software y las mejores prácticas de desarrollo.`,
    skills: [
      'Java & Spring Boot',
      'Python',
      'Angular',
      'Selenium & Playwright',
      'Automatización de Pruebas',
      'Inteligencia Artificial (Gemini)'
    ]
  };
}

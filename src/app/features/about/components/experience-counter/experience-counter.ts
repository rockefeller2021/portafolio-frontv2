import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subscription } from 'rxjs';

/**
 * Interface para el tiempo de experiencia
 */
interface ExperienceTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Componente ExperienceCounter
 * 
 * Contador de experiencia laboral en tiempo real.
 * Calcula y muestra años, meses, días, horas, minutos y segundos
 * desde la fecha de inicio laboral, actualizándose cada segundo.
 * 
 * Utiliza RxJS interval para la actualización y Signals para el estado.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-experience-counter',
  imports: [CommonModule],
  templateUrl: './experience-counter.html',
  styleUrl: './experience-counter.css',
})
export class ExperienceCounter implements OnInit, OnDestroy {
  /**
   * Fecha de inicio de la experiencia laboral
   * TODO: Actualizar con tu fecha real de inicio
   */
  private readonly startDate = new Date('2020-01-01T00:00:00');

  /**
   * Signal que contiene el tiempo de experiencia calculado
   */
  protected experienceTime = signal<ExperienceTime>({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  /**
   * Suscripción al intervalo de actualización
   */
  private intervalSubscription?: Subscription;

  /**
   * Inicializa el componente y comienza el contador
   */
  ngOnInit(): void {
    // Calcular inmediatamente
    this.calculateExperience();

    // Actualizar cada segundo
    this.intervalSubscription = interval(1000).subscribe(() => {
      this.calculateExperience();
    });
  }

  /**
   * Limpia la suscripción al destruir el componente
   */
  ngOnDestroy(): void {
    this.intervalSubscription?.unsubscribe();
  }

  /**
   * Calcula el tiempo de experiencia desde la fecha de inicio
   */
  private calculateExperience(): void {
    const now = new Date();
    const diff = now.getTime() - this.startDate.getTime();

    // Calcular cada unidad de tiempo
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30.44); // Promedio de días por mes
    const years = Math.floor(months / 12);

    // Actualizar el signal
    this.experienceTime.set({
      years: years,
      months: months % 12,
      days: Math.floor((days % 30.44)),
      hours: hours % 24,
      minutes: minutes % 60,
      seconds: seconds % 60
    });
  }
}

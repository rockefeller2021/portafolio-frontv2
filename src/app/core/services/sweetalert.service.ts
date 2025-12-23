import { Injectable } from '@angular/core';
import Swal, { SweetAlertOptions, SweetAlertResult } from 'sweetalert2';

/**
 * SweetAlertService
 * 
 * Servicio centralizado para gestionar todas las alertas de SweetAlert2.
 * Proporciona métodos reutilizables con configuración consistente del tema Cyberpunk/Dark.
 * 
 * @author Rafael Alvarado García
 */
@Injectable({
  providedIn: 'root'
})
export class SweetAlertService {
  /**
   * Configuración base del tema Cyberpunk/Dark
   */
  private readonly baseConfig: SweetAlertOptions = {
    background: '#1a1a1a',
    color: '#ffffff',
    confirmButtonColor: '#00ffff',
    cancelButtonColor: '#d33',
    // Animaciones con Animate.css
    showClass: {
      popup: 'animate__animated animate__fadeInDown animate__faster',
      backdrop: 'animate__animated animate__fadeIn'
    },
    hideClass: {
      popup: 'animate__animated animate__fadeOutUp animate__faster',
      backdrop: 'animate__animated animate__fadeOut'
    },
    // Clases personalizadas para estilos cyberpunk
    customClass: {
      popup: 'swal-cyberpunk-popup',
      confirmButton: 'swal-cyberpunk-button swal-cyberpunk-button-confirm',
      cancelButton: 'swal-cyberpunk-button swal-cyberpunk-button-cancel'
    },
    // Backdrop con blur
    backdrop: true
  };

  /**
   * Muestra una alerta de éxito
   * 
   * @param title Título de la alerta
   * @param text Texto descriptivo
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la alerta
   */
  async success(
    title: string,
    text?: string,
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'success',
      title,
      text,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-success'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra una alerta de éxito con timer automático
   * 
   * @param title Título de la alerta
   * @param text Texto descriptivo
   * @param timer Duración en milisegundos (por defecto 1500ms)
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la alerta
   */
  async successWithTimer(
    title: string,
    text?: string,
    timer: number = 1500,
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'success',
      title,
      text,
      timer,
      showConfirmButton: false,
      timerProgressBar: true,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-success'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra una alerta de error
   * 
   * @param title Título de la alerta
   * @param text Texto descriptivo del error
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la alerta
   */
  async error(
    title: string,
    text?: string,
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'error',
      title,
      text,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-error'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra un diálogo de confirmación
   * 
   * @param title Título del diálogo
   * @param text Texto descriptivo
   * @param confirmButtonText Texto del botón de confirmación (por defecto "Sí, eliminar")
   * @param cancelButtonText Texto del botón de cancelación (por defecto "Cancelar")
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la confirmación
   */
  async confirm(
    title: string,
    text?: string,
    confirmButtonText: string = 'Sí, eliminar',
    cancelButtonText: string = 'Cancelar',
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'warning',
      title,
      text,
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-warning'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra una alerta informativa
   * 
   * @param title Título de la alerta
   * @param text Texto descriptivo
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la alerta
   */
  async info(
    title: string,
    text?: string,
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'info',
      title,
      text,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-info'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra una alerta de advertencia
   * 
   * @param title Título de la alerta
   * @param text Texto descriptivo
   * @param options Opciones adicionales de SweetAlert2
   * @returns Promise con el resultado de la alerta
   */
  async warning(
    title: string,
    text?: string,
    options?: SweetAlertOptions
  ): Promise<SweetAlertResult> {
    return await Swal.fire({
      ...this.baseConfig,
      icon: 'warning',
      title,
      text,
      customClass: {
        ...this.baseConfig.customClass,
        popup: 'swal-cyberpunk-popup swal-warning'
      },
      ...options
    } as SweetAlertOptions);
  }

  /**
   * Muestra un indicador de carga
   * 
   * @param title Título del indicador
   * @param text Texto descriptivo
   */
  loading(title: string = 'Cargando...', text?: string): void {
    Swal.fire({
      ...this.baseConfig,
      title,
      text,
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });
  }

  /**
   * Cierra la alerta actual
   */
  close(): void {
    Swal.close();
  }

  /**
   * Verifica si hay una alerta visible
   * 
   * @returns true si hay una alerta visible
   */
  isVisible(): boolean {
    return Swal.isVisible();
  }
}

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SweetAlertService } from '../../core/services/sweetalert.service';
import { ContactService } from '../../core/services/contact.service';
import { ContactRequest } from '../../core/models/api.models';

/**
 * Componente Contact
 * 
 * Sección de contacto con formulario reactivo tipado.
 * Incluye validaciones, integración con SweetAlert2 para confirmaciones,
 * y diseño Cyberpunk con efectos visuales.
 * 
 * Ahora conectado con el backend Spring Boot para enviar mensajes reales.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  /**
   * Signal que indica si el formulario está siendo enviado
   */
  protected isSubmitting = signal<boolean>(false);

  /**
   * Formulario reactivo de contacto
   */
  protected contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private sweetAlert: SweetAlertService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  /**
   * Obtener control del formulario
   */
  protected getControl(controlName: string) {
    return this.contactForm.get(controlName);
  }

  /**
   * Verificar si un campo tiene error
   */
  protected hasError(controlName: string, errorType: string): boolean {
    const control = this.getControl(controlName);
    return !!(control?.hasError(errorType) && (control?.dirty || control?.touched));
  }

  /**
   * Enviar formulario
   */
  protected async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
      
      await this.sweetAlert.error(
        'Formulario Incompleto',
        'Por favor, completa todos los campos correctamente.'
      );
      return;
    }

    this.isSubmitting.set(true);

    // Preparar datos para enviar al backend
    const formData: ContactRequest = this.contactForm.value;

    // Enviar al backend
    this.contactService.sendMessage(formData).subscribe({
      next: async (response) => {
        await this.sweetAlert.success(
          '¡Mensaje Enviado!',
          'Gracias por contactarme. Te responderé pronto.',
          { timer: 3000, timerProgressBar: true }
        );

        // Resetear formulario
        this.contactForm.reset();
        this.isSubmitting.set(false);
      },
      error: async (error) => {
        console.error('Error al enviar mensaje:', error);
        
        await this.sweetAlert.error(
          'Error al Enviar',
          error.message || 'No se pudo enviar el mensaje. Por favor, intenta más tarde.'
        );

        this.isSubmitting.set(false);
      }
    });
  }
}

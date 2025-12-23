import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../../../core/services/contact.service';
import { ContactMessage } from '../../../../core/models/api.models';
import { SweetAlertService } from '../../../../core/services/sweetalert.service';

/**
 * Componente MessageList
 * 
 * Lista todos los mensajes de contacto con estado leído/no leído.
 * Permite marcar mensajes como leídos y ver detalles completos.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-message-list',
  imports: [CommonModule],
  templateUrl: './message-list.html',
  styleUrl: './message-list.css'
})
export default class MessageList implements OnInit {
  /**
   * Lista de mensajes
   */
  protected messages = signal<ContactMessage[]>([]);

  /**
   * Mensaje seleccionado para ver detalle
   */
  protected selectedMessage = signal<ContactMessage | null>(null);

  /**
   * Indica si los datos están cargando
   */
  protected loading = signal<boolean>(true);

  /**
   * Contador de mensajes no leídos
   */
  protected unreadCount = signal<number>(0);

  /**
   * Filtro de estado
   */
  protected filterStatus = signal<string>('all');

  constructor(
    private contactService: ContactService,
    private sweetAlert: SweetAlertService
  ) {}

  ngOnInit(): void {
    this.loadMessages();
    this.loadUnreadCount();
  }

  /**
   * Carga todos los mensajes
   */
  private loadMessages(): void {
    this.loading.set(true);

    this.contactService.getAllMessages().subscribe({
      next: (messages) => {
        this.messages.set(messages);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar mensajes:', err);
        this.loading.set(false);
        this.sweetAlert.error(
          'Error',
          'No se pudieron cargar los mensajes'
        );
      }
    });
  }

  /**
   * Carga el contador de no leídos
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
   * Obtiene mensajes filtrados
   */
  protected getFilteredMessages(): ContactMessage[] {
    const allMessages = this.messages();
    
    if (this.filterStatus() === 'unread') {
      return allMessages.filter(m => !m.isRead);
    } else if (this.filterStatus() === 'read') {
      return allMessages.filter(m => m.isRead);
    }
    
    return allMessages;
  }

  /**
   * Cambia el filtro de estado
   */
  protected onFilterChange(status: string): void {
    this.filterStatus.set(status);
  }

  /**
   * Abre el detalle de un mensaje
   */
  protected openMessage(message: ContactMessage): void {
    this.selectedMessage.set(message);
    
    // Marcar como leído si no lo está
    if (!message.isRead) {
      this.markAsRead(message.id, false);
    }
  }

  /**
   * Cierra el detalle del mensaje
   */
  protected closeMessage(): void {
    this.selectedMessage.set(null);
  }

  /**
   * Marca un mensaje como leído
   */
  private markAsRead(id: number, showNotification: boolean = true): void {
    this.contactService.markAsRead(id).subscribe({
      next: () => {
        // Actualizar el mensaje en la lista
        this.messages.update(messages => 
          messages.map(m => m.id === id ? { ...m, isRead: true } : m)
        );
        
        // Actualizar contador
        this.loadUnreadCount();
        
        if (showNotification) {
          this.sweetAlert.successWithTimer(
            'Marcado como leído',
            undefined,
            1000
          );
        }
      },
      error: (err) => {
        console.error('Error al marcar como leído:', err);
        if (showNotification) {
          this.sweetAlert.error(
            'Error',
            'No se pudo marcar como leído'
          );
        }
      }
    });
  }

  /**
   * Toggle read/unread status
   */
  protected toggleReadStatus(message: ContactMessage, event: Event): void {
    event.stopPropagation();
    
    if (message.isRead) {
      // Si está leído, no hacemos nada (no hay endpoint para marcar como no leído)
      this.sweetAlert.info(
        'Información',
        'Los mensajes ya leídos no se pueden marcar como no leídos'
      );
    } else {
      this.markAsRead(message.id, true);
    }
  }

  /**
   * Formatea una fecha
   */
  protected formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

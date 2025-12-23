import { Component, signal, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/**
 * Interface para una línea de output del terminal
 */
interface OutputLine {
  type: 'command' | 'output' | 'error';
  content: string;
}

/**
 * Componente Console
 * 
 * Terminal emulator interactivo con parser de comandos.
 * Soporta comandos: help, cd, whoami, clear, ls
 * Incluye historial de comandos navegable con flechas arriba/abajo.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-console',
  imports: [CommonModule, FormsModule],
  templateUrl: './console.html',
  styleUrl: './console.css',
})
export class Console implements AfterViewInit {
  @ViewChild('terminalInput') terminalInput!: ElementRef<HTMLInputElement>;
  @ViewChild('outputContainer') outputContainer!: ElementRef<HTMLDivElement>;

  /**
   * Comando actual en el input
   */
  protected currentCommand = signal<string>('');

  /**
   * Historial de outputs del terminal
   */
  protected output = signal<OutputLine[]>([
    { type: 'output', content: 'Rafael Alvarado García - Portfolio Terminal v1.0' },
    { type: 'output', content: 'Escribe "help" para ver los comandos disponibles.' },
    { type: 'output', content: '' }
  ]);

  /**
   * Historial de comandos ejecutados
   */
  private commandHistory: string[] = [];
  private historyIndex = -1;

  /**
   * Sección actual (para comando cd)
   */
  protected currentSection = signal<string>('~');

  /**
   * Secciones disponibles
   */
  private sections = ['about', 'technologies', 'portfolio', 'contact', 'console'];

  ngAfterViewInit(): void {
    this.focusInput();
  }

  /**
   * Enfocar el input del terminal
   */
  protected focusInput(): void {
    setTimeout(() => {
      this.terminalInput?.nativeElement.focus();
    }, 100);
  }

  /**
   * Manejar teclas especiales (flechas arriba/abajo)
   */
  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.navigateHistory('up');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.navigateHistory('down');
    }
  }

  /**
   * Navegar por el historial de comandos
   */
  private navigateHistory(direction: 'up' | 'down'): void {
    if (this.commandHistory.length === 0) return;

    if (direction === 'up') {
      if (this.historyIndex < this.commandHistory.length - 1) {
        this.historyIndex++;
        this.currentCommand.set(this.commandHistory[this.commandHistory.length - 1 - this.historyIndex]);
      }
    } else {
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.currentCommand.set(this.commandHistory[this.commandHistory.length - 1 - this.historyIndex]);
      } else if (this.historyIndex === 0) {
        this.historyIndex = -1;
        this.currentCommand.set('');
      }
    }
  }

  /**
   * Ejecutar comando
   */
  protected executeCommand(): void {
    const cmd = this.currentCommand().trim();
    
    if (!cmd) return;

    // Agregar comando al output
    this.addOutput('command', `${this.getPrompt()} ${cmd}`);

    // Agregar al historial
    this.commandHistory.push(cmd);
    this.historyIndex = -1;

    // Parsear y ejecutar
    this.parseCommand(cmd);

    // Limpiar input
    this.currentCommand.set('');

    // Scroll al final
    this.scrollToBottom();
  }

  /**
   * Parsear y ejecutar comando
   */
  private parseCommand(cmd: string): void {
    const parts = cmd.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case 'help':
        this.commandHelp();
        break;
      case 'clear':
        this.commandClear();
        break;
      case 'whoami':
        this.commandWhoami();
        break;
      case 'ls':
        this.commandLs();
        break;
      case 'cd':
        this.commandCd(args[0]);
        break;
      default:
        this.addOutput('error', `Comando no reconocido: ${command}. Escribe "help" para ver los comandos disponibles.`);
    }
  }

  /**
   * Comando: help
   */
  private commandHelp(): void {
    this.addOutput('output', '');
    this.addOutput('output', 'Comandos disponibles:');
    this.addOutput('output', '  help      - Muestra esta ayuda');
    this.addOutput('output', '  whoami    - Información sobre mí (JSON)');
    this.addOutput('output', '  ls        - Lista las secciones disponibles');
    this.addOutput('output', '  cd [sec]  - Navega a una sección (about, technologies, portfolio, contact)');
    this.addOutput('output', '  clear     - Limpia la consola');
    this.addOutput('output', '');
  }

  /**
   * Comando: clear
   */
  private commandClear(): void {
    this.output.set([]);
  }

  /**
   * Comando: whoami
   */
  private commandWhoami(): void {
    const info = {
      name: 'Rafael Alvarado García',
      role: 'QA Engineer & Software Developer',
      company: 'NTTDATA',
      skills: ['Java', 'Python', 'Angular', 'Spring Boot', 'Selenium', 'Playwright', 'Gemini AI'],
      experience: '5+ años',
      location: 'Remote',
      github: 'https://github.com/rockefeller2021',
      linkedin: 'https://www.linkedin.com/in/rafael-enrique-alvarado-garcia-93a90578/'
    };

    this.addOutput('output', '');
    this.addOutput('output', JSON.stringify(info, null, 2));
    this.addOutput('output', '');
  }

  /**
   * Comando: ls
   */
  private commandLs(): void {
    this.addOutput('output', '');
    this.addOutput('output', 'Secciones disponibles:');
    this.sections.forEach(section => {
      this.addOutput('output', `  📁 ${section}`);
    });
    this.addOutput('output', '');
  }

  /**
   * Comando: cd
   */
  private commandCd(section?: string): void {
    if (!section) {
      this.currentSection.set('~');
      this.addOutput('output', 'Volviendo al directorio raíz...');
      return;
    }

    if (this.sections.includes(section.toLowerCase())) {
      this.currentSection.set(section.toLowerCase());
      this.addOutput('output', `Navegando a /${section}...`);
      
      // Navegar realmente a la ruta
      setTimeout(() => {
        window.location.href = `/${section.toLowerCase()}`;
      }, 500);
    } else {
      this.addOutput('error', `Sección no encontrada: ${section}. Usa "ls" para ver las secciones disponibles.`);
    }
  }

  /**
   * Agregar línea al output
   */
  private addOutput(type: OutputLine['type'], content: string): void {
    this.output.update(lines => [...lines, { type, content }]);
  }

  /**
   * Obtener el prompt del terminal
   */
  protected getPrompt(): string {
    return `rafael@portfolio:${this.currentSection()}$`;
  }

  /**
   * Scroll al final del output
   */
  private scrollToBottom(): void {
    setTimeout(() => {
      if (this.outputContainer) {
        this.outputContainer.nativeElement.scrollTop = this.outputContainer.nativeElement.scrollHeight;
      }
    }, 50);
  }
}

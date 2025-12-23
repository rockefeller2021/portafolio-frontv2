import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BlogService } from '../../../../core/services/blog.service';
import { CreatePostRequest, UpdatePostRequest } from '../../../../core/models/api.models';
import { SweetAlertService } from '../../../../core/services/sweetalert.service';

/**
 * Componente PostForm
 * 
 * Formulario para crear y editar posts del blog.
 * Detecta automáticamente el modo (crear/editar) según la ruta.
 * 
 * @author Rafael Alvarado García
 */
@Component({
  selector: 'app-post-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.css'
})
export default class PostForm implements OnInit {
  /**
   * Formulario de post
   */
  protected postForm: FormGroup;

  /**
   * Indica si está en modo edición
   */
  protected isEditMode = signal<boolean>(false);

  /**
   * ID del post en modo edición
   */
  protected postId: number | null = null;

  /**
   * Indica si se está guardando
   */
  protected saving = signal<boolean>(false);

  /**
   * Indica si está cargando datos
   */
  protected loading = signal<boolean>(false);

  /**
   * Categorías disponibles
   */
  protected categories = ['Testing', 'Frontend', 'Backend', 'IA'];

  /**
   * Contador de caracteres para título
   */
  protected titleCharCount = signal<number>(0);

  /**
   * Contador de caracteres para extracto
   */
  protected excerptCharCount = signal<number>(0);

  /**
   * Contador de caracteres para tags
   */
  protected tagsCharCount = signal<number>(0);

  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private router: Router,
    private route: ActivatedRoute,
    private sweetAlert: SweetAlertService
  ) {
    // Crear formulario con validaciones
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      excerpt: ['', [Validators.required, Validators.maxLength(500)]],
      content: ['', [Validators.required]],
      category: ['', [Validators.required]],
      tags: ['', [Validators.required]],
      readTime: ['', [Validators.required]],
      published: [false]
    });
  }

  ngOnInit(): void {
    // Detectar si es modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.postId = parseInt(id, 10);
      this.loadPost(this.postId);
    }

    // Suscribirse a cambios en los campos para actualizar contadores
    this.postForm.get('title')?.valueChanges.subscribe(value => {
      this.titleCharCount.set(value?.length || 0);
    });

    this.postForm.get('excerpt')?.valueChanges.subscribe(value => {
      this.excerptCharCount.set(value?.length || 0);
    });

    this.postForm.get('tags')?.valueChanges.subscribe(value => {
      this.tagsCharCount.set(value?.length || 0);
    });
  }

  /**
   * Carga un post para editar
   */
  private loadPost(id: number): void {
    this.loading.set(true);

    this.blogService.getPostById(id).subscribe({
      next: (post) => {
        this.postForm.patchValue({
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category,
          tags: post.tags.join(', '),
          readTime: post.readTime,
          published: post.published
        });
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar post:', err);
        this.loading.set(false);
        this.sweetAlert.error(
          'Error',
          'No se pudo cargar el post'
        ).then(() => {
          this.router.navigate(['/admin/posts']);
        });
      }
    });
  }

  /**
   * Maneja el submit del formulario
   */
  protected onSubmit(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);

    const formValue = this.postForm.value;
    
    // Convertir tags de string a array
    const tags = formValue.tags
      .split(',')
      .map((tag: string) => tag.trim())
      .filter((tag: string) => tag.length > 0);

    if (this.isEditMode() && this.postId) {
      // Modo edición
      const updateData: UpdatePostRequest = {
        title: formValue.title,
        excerpt: formValue.excerpt,
        content: formValue.content,
        category: formValue.category,
        tags: tags,
        readTime: formValue.readTime,
        published: formValue.published
      };

      this.blogService.updatePost(this.postId, updateData).subscribe({
        next: () => {
          this.saving.set(false);
          this.sweetAlert.successWithTimer(
            '¡Actualizado!',
            'El post ha sido actualizado correctamente'
          ).then(() => {
            this.router.navigate(['/admin/posts']);
          });
        },
        error: (err) => {
          console.error('Error al actualizar post:', err);
          this.saving.set(false);
          this.sweetAlert.error(
            'Error',
            'No se pudo actualizar el post'
          );
        }
      });
    } else {
      // Modo crear
      const createData: CreatePostRequest = {
        title: formValue.title,
        excerpt: formValue.excerpt,
        content: formValue.content,
        category: formValue.category,
        tags: tags,
        readTime: formValue.readTime,
        published: formValue.published
      };

      this.blogService.createPost(createData).subscribe({
        next: () => {
          this.saving.set(false);
          this.sweetAlert.successWithTimer(
            '¡Creado!',
            'El post ha sido creado correctamente'
          ).then(() => {
            this.router.navigate(['/admin/posts']);
          });
        },
        error: (err) => {
          console.error('Error al crear post:', err);
          this.saving.set(false);
          this.sweetAlert.error(
            'Error',
            'No se pudo crear el post'
          );
        }
      });
    }
  }

  /**
   * Cancela y vuelve a la lista
   */
  protected cancel(): void {
    this.router.navigate(['/admin/posts']);
  }

  /**
   * Verifica si un campo tiene errores
   */
  protected hasError(field: string): boolean {
    const control = this.postForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  /**
   * Obtiene el mensaje de error de un campo
   */
  protected getErrorMessage(field: string): string {
    const control = this.postForm.get(field);
    
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (control?.hasError('maxlength')) {
      const maxLength = control.errors?.['maxlength'].requiredLength;
      return `Máximo ${maxLength} caracteres`;
    }
    
    return '';
  }
}

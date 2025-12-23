/**
 * Interface para el token JWT y datos de usuario
 */
export interface LoginResponse {
  token: string;
  type: string;
  user: UserData;
}

/**
 * Interface para datos del usuario
 */
export interface UserData {
  id: number;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

/**
 * Interface para credenciales de login
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Interface para crear un nuevo usuario
 */
export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  role: string;
}

/**
 * Interface para actualizar un usuario
 */
export interface UpdateUserRequest {
  email?: string;
  password?: string;
  role?: string;
}

/**
 * Interface para un post del blog
 */
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  readTime: string;
  published: boolean;
  authorName: string;
  authorId: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Interface para crear un post
 */
export interface CreatePostRequest {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  readTime: string;
  published: boolean;
}

/**
 * Interface para actualizar un post
 */
export interface UpdatePostRequest {
  title?: string;
  excerpt?: string;
  content?: string;
  category?: string;
  tags?: string[];
  readTime?: string;
  published?: boolean;
}

/**
 * Interface para mensaje de contacto
 */
export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

/**
 * Interface para enviar mensaje de contacto
 */
export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Interface para respuesta de envío de contacto
 */
export interface ContactResponse {
  message: string;
  status: string;
}

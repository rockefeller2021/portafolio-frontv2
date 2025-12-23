import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/about',
    pathMatch: 'full'
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then(m => m.About)
  },
  {
    path: 'technologies',
    loadComponent: () => import('./features/technologies/technologies').then(m => m.Technologies)
  },
  {
    path: 'portfolio',
    loadComponent: () => import('./features/portfolio/portfolio').then(m => m.Portfolio)
  },
  {
    path: 'blog',
    loadComponent: () => import('./features/blog/blog').then(m => m.Blog)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then(m => m.Contact)
  },
  {
    path: 'console',
    loadComponent: () => import('./features/console/console').then(m => m.Console)
  },
  // Admin login (public)
  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin/login/login').then(m => m.default)
  },
  // Admin routes (protected)
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./features/admin/admin-layout/admin-layout').then(m => m.default),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.default)
      },
      {
        path: 'posts',
        loadComponent: () => import('./features/admin/posts/post-list/post-list').then(m => m.default)
      },
      {
        path: 'posts/new',
        loadComponent: () => import('./features/admin/posts/post-form/post-form').then(m => m.default)
      },
      {
        path: 'posts/edit/:id',
        loadComponent: () => import('./features/admin/posts/post-form/post-form').then(m => m.default)
      },
      {
        path: 'messages',
        loadComponent: () => import('./features/admin/messages/message-list/message-list').then(m => m.default)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/admin/users/user-list/user-list').then(m => m.default)
      },
      {
        path: 'users/new',
        loadComponent: () => import('./features/admin/users/user-form/user-form').then(m => m.default)
      },
      {
        path: 'users/edit/:id',
        loadComponent: () => import('./features/admin/users/user-form/user-form').then(m => m.default)
      }
    ]
  }
];

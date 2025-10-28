import { Routes } from '@angular/router';
import { Login } from './auth/pages/login/login';
import { Register } from './auth/pages/register/register';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AuthGuard } from './auth/services/auth.guard';

export const routes: Routes = [
  // --- Auth routes (login / register) ---
  {
    path: 'auth',
    component: AuthLayout,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
    ],
  },

  // --- Protected routes ---
  {
    path: 'home',
    loadComponent: () =>
      import('./auth/pages/home/home').then((m) => m.Home),
    canActivate: [AuthGuard],
  },
  {
    path: 'new-blog',
    loadComponent: () =>
      import('./pages/new-blog/new-blog').then((m) => m.NewBlog),
    canActivate: [AuthGuard],
  },
  {
    path: 'blog/:id',
    loadComponent: () =>
      import('./pages/blog-view/blog-view').then((m) => m.BlogView),
    canActivate: [AuthGuard],
  },

  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  { path: '**', redirectTo: 'auth/login' },
];

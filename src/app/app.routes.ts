import { Routes } from '@angular/router';
import {Login} from './auth/pages/login/login';
import {AuthLayout} from './layouts/auth-layout/auth-layout';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
    ]
  },
];

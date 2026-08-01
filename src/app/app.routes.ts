import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/landing/landing').then((m) => m.Landing)
  },
  {
    path: 'user',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/user-profile/user-profile').then((m) => m.UserProfile)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

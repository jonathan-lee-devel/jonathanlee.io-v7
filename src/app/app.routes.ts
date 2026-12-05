import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./landing-page/landing-page').then((m) => m.LandingPage),
  },
];

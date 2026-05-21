import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home-1',
    pathMatch: 'full'
  },

  {
    path: 'home-1',
    loadComponent: () =>
      import('./features/home-1/home-1')
        .then(m => m.Home1)
  },

  {
    path: 'home-2',
    loadComponent: () =>
      import('./features/home-2/home-2')
        .then(m => m.Home2)
  },

  {
    path: 'home-3',
    loadComponent: () =>
      import('./features/home-3/home-3')
        .then(m => m.Home3)
  },

  {
    path: '**',
    redirectTo: 'home-1'
  }

];
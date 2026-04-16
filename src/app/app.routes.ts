import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'pets',
  },
  {
    path: 'pets',
    loadComponent: () =>
      import('./features/pets/pages/pets-list-page/pets-list-page').then((m) => m.PetsListPage),
  },
  {
    path: 'pets/:id',
    loadComponent: () =>
      import('./features/pets/pages/pet-detail-page/pet-detail-page').then((m) => m.PetDetailPage),
  },
  {
    path: '**',
    redirectTo: 'pets',
  },
];

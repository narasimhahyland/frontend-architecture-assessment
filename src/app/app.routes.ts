import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'properties',
  },
  {
    path: 'properties',
    loadChildren: () =>
      Promise.resolve([]),
  },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component')
      .then(m => m.DashboardComponent),
    title: 'Dashboard - Business Manager'
  },
  {
    path: 'products',
    loadComponent: () => import('./components/products/product-list.component')
      .then(m => m.ProductListComponent),
    title: 'Produtos - Business Manager'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'nosotros', loadComponent: () => import('./features/nosotros/nosotros.component').then(m => m.NosotrosComponent) },
  { path: 'catalogo', loadComponent: () => import('./features/catalogo/catalogo.component').then(m => m.CatalogoComponent) },
  { path: 'aguacate', loadComponent: () => import('./features/aguacate/aguacate.component').then(m => m.AguacateComponent) },
  { path: 'contacto', loadComponent: () => import('./features/contacto/contacto.component').then(m => m.ContactoComponent) },
  { path: '**', redirectTo: 'home' }
];

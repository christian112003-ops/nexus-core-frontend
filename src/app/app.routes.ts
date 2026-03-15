import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'rules', pathMatch: 'full' },
  { 
    path: 'rules',
    loadComponent: () => import('./features/rules-engine/rules-dashboard.component').then(m => m.RulesDashboardComponent)
  }
];

import { Routes } from '@angular/router';

export const routes: Routes = [         // Default route (Home)
  { path: '**', redirectTo: '', pathMatch: 'full' }  // Wildcard route to redirect to Home
];

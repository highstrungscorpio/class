import { Routes } from '@angular/router';

// One lazy-loaded feature per lab. `title` doubles as the nav label — see app.ts.
// You'll add your first entry here in the first lab.
export const routes: Routes = [
  {
    path: 'the-timer-that-ticks',
    title: 'The timer that ticks',
    loadChildren: () => import('./labs/the-timer-that-ticks/routes'),
  },
];

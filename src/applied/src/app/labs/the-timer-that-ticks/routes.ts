import { Routes } from '@angular/router';
import { Timer } from './timer';
import { SessionSettings } from './session-settings';
import { Prefs } from './prefs';
import { Home } from './home';

const routes: Routes = [
  {
    path: '',
    component: Home,
    // this will provide a new instance that is shared across this area (timers).
    // If there is already a 'global' timers, it will not be used, this will be a new instance.
    // Injectable provided in root doesn't change that at all.
    providers: [SessionSettings],
    children: [
      {
        path: 'timer',
        component: Timer,
      },
      {
        path: 'prefs',
        component: Prefs,
      },
      {
        path: '**',
        redirectTo: 'timer',
      },
    ],
  },
];

export default routes;

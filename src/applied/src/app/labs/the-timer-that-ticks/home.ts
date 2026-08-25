import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-timer-home',
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="flex flex-row gap-4">
      <a class="link" routerLink="prefs">Prefs</a>
      <a class="link" routerLink="timer">Timer</a>
    </div>

    <router-outlet />
  `,
  styles: ``,
})
export class Home {}

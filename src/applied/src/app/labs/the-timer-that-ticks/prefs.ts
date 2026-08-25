import { Component, inject } from '@angular/core';
import { SessionSettings } from './session-settings';

@Component({
  selector: 'app-timer-prefs',
  imports: [],
  template: `
    <p>Prefs Go Here</p>
    <div>
      <button (click)="sessionPrefs.setMinutes(10)" class="btn btn-info">10</button>
      <button (click)="sessionPrefs.setMinutes(15)" class="btn btn-info">15</button>
      <button (click)="sessionPrefs.setMinutes(20)" class="btn btn-info">20</button>
      <button (click)="sessionPrefs.setMinutes(45)" class="btn btn-info">45</button>
    </div>
  `,
  styles: ``,
})
export class Prefs {
  protected readonly sessionPrefs = inject(SessionSettings);
}

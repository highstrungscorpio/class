import { Component, computed, effect, inject, signal } from '@angular/core';
import { SessionSettings } from './session-settings';
import { RouterLink } from '@angular/router';

const SESSION_SECONDS = 25 * 60;

@Component({
  selector: 'app-timer',
  imports: [RouterLink],
  template: `
    <div class="card bg-base-100 w-96 shadow-sm">
      <a class="link" routerLink="prefs">Prefs</a>
      <div class="card-body items-center">
        <h2 class="card-title">Focus session</h2>

        <p class="font-mono text-7xl tabular-nums">{{ display() }}</p>

        <div class="card-actions">
          <button class="btn btn-primary" (click)="toggle()">
            {{ running() ? 'Pause' : 'Start' }}
          </button>
          <button class="btn btn-ghost" (click)="reset()">Reset</button>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class Timer {
  protected readonly prefs = inject(SessionSettings);
  private readonly remaining = this.prefs.minutes;
  protected readonly running = signal(false);

  protected readonly display = computed(() => {
    // really don't ever change signals inside of a computed.
    // some times you really want to - I get it, but don't.
    // that's why they added  another thing we'll learn later - linkedSignals

    const total = this.remaining();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  });

  constructor() {
    // effect is saying "Watch all the signals enclosed in this function."
    // when those signals emit a new value, rerun this code.
    // "side effect" - if this happens, I need to do this other thing.
    // Lab is only a tiny bit about effect. It is more about "venues" - because crossing venues are the
    // dangerous parts of angular. Dangerous things should probably NEVER be in a component.
    // components are hard to test, easy to mess up - create services, etc.
    // effects can only be used in what angular calls an "injection context"
    // in components and classes, that's pretty much the constructor.
    // there is a way to get the injection context "here" and use it elsewhere - we'll talk about that. later.
    effect((stopTheTimerFunction) => {
      if (!this.running()) return;

      // setInterval is NOT an Angular thing - it is a browser API. (MDN setInterval)
      // we want to update something in the venue of angular (signal) when a variable changes (running())
      // but the set interval is not in our "angular" venue - it's in the browser.
      const id = setInterval(() => {
        // anything inside here is in "browser" land - angular will not know about anything that
        // changes in this function unless you update a signal, etc.
        // changing signals in effects was NOT allowed for most of the experimental time
        // for signals. But this is pretty much the use case in a component.
        // this is the browser venue talking to angular again.
        // if(this.remaining() > 0) {}
        // this.remaining.update((s) => s - 1);
      }, 1000);

      // this is us saying to the browser that we are done with this.
      // without this line your angular app would not have errors.
      // your application would "suck"
      stopTheTimerFunction(() => {
        clearInterval(id);
        console.log('cleaning up!');
      });
    });
  }

  protected toggle() {
    this.running.update((r) => !r);
  }

  protected reset() {
    this.running.set(false);
  }
}

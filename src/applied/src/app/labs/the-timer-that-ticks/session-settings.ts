import { signal } from '@angular/core';

// this is old skool angular. Services had to have this "decorator" on the class definition
// so that Angular could provide services into the constructor of this service.
// This will auto create a provider and it will be a global service, available anywhere.
// @Injectable({ providedIn: 'root' })
// @Service makes it a "singleton"
// @Service()
export class SessionSettings {
  // what does "readonly" mean and to what venue does it apply?
  // readonly in typescript says this member of the class has to be either initialzed (like this)
  // or provided a value before the constructor returns.
  // this is a typescript only affordance. Means NOTHING in JavaScript.
  // what is the "Scope" of this variable? Public is the default.
  // Javascript has no scope modifiers* like public, protected, private, etc. Means nothing there.
  // readonly ONLY means nothing can reassign this variable to something else.
  readonly #sessionMinutes = signal(25);

  public get minutes() {
    return this.#sessionMinutes.asReadonly();
  }

  setMinutes(minutes: number) {
    this.#sessionMinutes.set(Math.max(1, Math.min(120, minutes)));
  }
}

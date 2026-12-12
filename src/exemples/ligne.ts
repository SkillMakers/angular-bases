import { Service, computed, effect, signal } from '@angular/core';

@Service()
export class Ligne {
  readonly prix = signal(20);
  readonly quantite = signal(1);
  readonly total = computed(() => this.prix() * this.quantite());

  constructor() {
    effect(() => localStorage.setItem('quantite', `${this.quantite()}`));
  }
}

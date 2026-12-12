import { Component, computed, signal } from '@angular/core';

/**
 * Le piège de l'accroche : push() modifie le tableau en place et update() rend la même référence.
 * Pour le signal, rien n'a changé : le computed garde son ancienne valeur.
 */
@Component({
  selector: 'app-panier-mute',
  template: `
    <ul>@for (prix of articles(); track $index) { <li>{{ prix }} €</li> }</ul>
    <p>Total : {{ total() }} €</p>
    <button class="casse" (click)="ajouterCasse(30)">push</button>
    <button class="juste" (click)="ajouterJuste(30)">nouveau tableau</button>
  `,
})
export class PanierMute {
  readonly articles = signal([20]);
  readonly total = computed(() => this.articles().reduce((a, b) => a + b, 0));

  ajouterCasse(prix: number) {
    this.articles.update(liste => { liste.push(prix); return liste; });
  }
  ajouterJuste(prix: number) {
    this.articles.update(liste => [...liste, prix]);
  }
}

/** Second piège : une propriété ordinaire modifiée après un délai, sans signal. */
@Component({
  selector: 'app-sans-signal',
  template: `<p class="champ">{{ champ }}</p><p class="signal">{{ sig() }}</p>`,
})
export class SansSignal {
  champ = 'chargement';
  readonly sig = signal('chargement');

  charger(mode: 'champ' | 'signal') {
    setTimeout(() => {
      if (mode === 'champ') this.champ = 'prêt';
      else this.sig.set('prêt');
    }, 5);
  }
}

import { Service, computed, signal } from '@angular/core';
import { Produit } from './produit';

@Service()
export class Panier {
  private readonly _articles = signal<Produit[]>([]);

  readonly articles = this._articles.asReadonly();
  readonly total = computed(() =>
    this._articles().reduce((somme, p) => somme + p.prix, 0));

  ajouter(produit: Produit) {
    this._articles.update(liste => [...liste, produit]);
  }
}

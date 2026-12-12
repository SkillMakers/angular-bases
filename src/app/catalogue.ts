import { httpResource } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { CarteProduit } from './carte-produit';
import { Panier } from './panier';
import { Produit } from './produit';

@Component({
  selector: 'app-catalogue',
  imports: [CarteProduit],
  template: `
    @if (produits.isLoading()) {
      <p>Chargement…</p>
    } @else if (produits.error()) {
      <p>Le catalogue est indisponible.</p>
    } @else {
      @for (p of produits.value(); track p.id) {
        <app-carte-produit [produit]="p" (ajout)="panier.ajouter($event)" />
      } @empty {
        <p>Aucun produit.</p>
      }
    }
  `,
})
export class Catalogue {
  protected readonly panier = inject(Panier);
  protected readonly produits =
    httpResource<Produit[]>(() => '/api/produits.json');
}

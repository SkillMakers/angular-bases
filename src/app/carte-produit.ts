import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Produit } from './produit';

@Component({
  selector: 'app-carte-produit',
  imports: [RouterLink],
  template: `
    <h2><a [routerLink]="['/produits', produit().id]">{{ produit().nom }}</a></h2>
    <p>{{ produit().prix }} €</p>
    <button [disabled]="produit().stock === 0"
            (click)="ajout.emit(produit())">
      Ajouter
    </button>
  `,
})
export class CarteProduit {
  readonly produit = input.required<Produit>();
  readonly ajout = output<Produit>();
}

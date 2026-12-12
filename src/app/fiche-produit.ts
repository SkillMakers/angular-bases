import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { Produit } from './produit';

@Component({
  selector: 'app-fiche-produit',
  template: `
    @if (produit.hasValue()) {
      <h1>{{ produit.value().nom }}</h1>
      <p>{{ produit.value().prix }} €</p>
    }
  `,
})
export class FicheProduit {
  // Remplie par le routeur avec le « :id » de l'URL (withComponentInputBinding).
  readonly id = input.required<string>();

  protected readonly produit =
    httpResource<Produit>(() => `/api/produits/${this.id()}.json`);
}

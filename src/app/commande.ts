import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, email, form, required } from '@angular/forms/signals';
import { Panier } from './panier';

@Component({
  selector: 'app-commande',
  imports: [FormField, FormRoot],
  template: `
    <form [formRoot]="commande">
      <input placeholder="Nom" [formField]="commande.nom" />
      <input placeholder="E-mail" [formField]="commande.email" />

      @if (commande.email().touched()) {
        @for (erreur of commande.email().errors(); track erreur.kind) {
          <p class="erreur">{{ erreur.message }}</p>
        }
      }
      <button [disabled]="commande().invalid()">
        Payer {{ panier.total() }} €
      </button>
    </form>
    @if (confirmee()) {
      <p class="ok">Merci {{ client().nom }} !</p>
    }
  `,
})
export class Commande {
  protected readonly panier = inject(Panier);
  protected readonly confirmee = signal(false);
  protected readonly client = signal({ nom: '', email: '' });

  protected readonly commande = form(this.client, champ => {
    required(champ.nom, { message: 'Le nom est obligatoire' });
    required(champ.email, { message: "L'e-mail est obligatoire" });
    email(champ.email, { message: 'E-mail invalide' });
  }, {
    submission: { action: async () => { this.confirmee.set(true); } },
  });
}

import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Panier } from './panier';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav>
      <a routerLink="/">Catalogue</a>
      <a routerLink="/commande">
        Panier : {{ panier.articles().length }} · {{ panier.total() }} €
      </a>
    </nav>
    <router-outlet />
  `,
})
export class App {
  protected readonly panier = inject(Panier);
}

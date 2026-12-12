import { Routes } from '@angular/router';
import { Catalogue } from './catalogue';
import { panierNonVide } from './panier-non-vide';

export const routes: Routes = [
  { path: '', component: Catalogue },
  {
    path: 'produits/:id',
    loadComponent: () => import('./fiche-produit').then(m => m.FicheProduit),
  },
  {
    path: 'commande',
    loadComponent: () => import('./commande').then(m => m.Commande),
    canActivate: [panierNonVide],
  },
  { path: '**', redirectTo: '' },
];

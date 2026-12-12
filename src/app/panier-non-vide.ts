import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Panier } from './panier';

export const panierNonVide: CanActivateFn = () =>
  inject(Panier).articles().length > 0
    || inject(Router).createUrlTree(['/']);

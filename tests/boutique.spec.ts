import { afterEach, describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../src/app/app.routes';
import { Panier } from '../src/app/panier';
import { Produit } from '../src/app/produit';

const CLAVIER: Produit = { id: 1, nom: 'Clavier', prix: 50, stock: 3 };
const SOURIS: Produit = { id: 2, nom: 'Souris', prix: 20, stock: 0 };

function preparer() {
  TestBed.configureTestingModule({
    providers: [provideHttpClientTesting(), provideRouter(routes, withComponentInputBinding())],
  });
}
const texte = (h: RouterTestingHarness) => h.routeNativeElement!.textContent!.replace(/\s+/g, ' ').trim();
const pause = () => new Promise(r => setTimeout(r, 20));

describe('Boutique', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('recalcule le total quand on ajoute un article', () => {
    // GIVEN
    const panier = TestBed.inject(Panier);
    // WHEN
    panier.ajouter(CLAVIER);
    panier.ajouter(SOURIS);
    // THEN
    assert.equal(panier.total(), 70);
  });

  it('affiche le catalogue, désactive un produit épuisé et remplit le panier', async () => {
    // GIVEN
    preparer();
    const h = await RouterTestingHarness.create('/');
    assert.match(texte(h), /Chargement/);
    TestBed.inject(HttpTestingController).expectOne('/api/produits.json').flush([CLAVIER, SOURIS]);
    await pause(); await h.fixture.whenStable();
    const boutons = h.routeNativeElement!.querySelectorAll('button');
    // WHEN
    boutons[0].click();
    // THEN
    assert.match(texte(h), /Clavier ?50 € Ajouter Souris ?20 €/);
    assert.equal(boutons[1].disabled, true);
    assert.equal(TestBed.inject(Panier).total(), 50);
  });

  it('affiche un message quand le catalogue est en erreur', async () => {
    // GIVEN
    preparer();
    const h = await RouterTestingHarness.create('/');
    // WHEN
    TestBed.inject(HttpTestingController).expectOne('/api/produits.json')
      .flush('', { status: 500, statusText: 'Erreur' });
    await pause(); await h.fixture.whenStable();
    // THEN
    assert.match(texte(h), /Le catalogue est indisponible/);
  });

  it("remplit l'input id avec le paramètre de l'URL", async () => {
    // GIVEN
    preparer();
    // WHEN
    const h = await RouterTestingHarness.create('/produits/1');
    TestBed.inject(HttpTestingController).expectOne('/api/produits/1.json').flush(CLAVIER);
    await pause(); await h.fixture.whenStable();
    // THEN
    assert.match(texte(h), /Clavier ?50 €/);
  });

  it('refuse la commande tant que le panier est vide', async () => {
    // GIVEN
    preparer();
    const h = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    // WHEN
    await h.navigateByUrl('/commande');
    const panierVide = router.url;
    TestBed.inject(Panier).ajouter(CLAVIER);
    await h.navigateByUrl('/commande');
    // THEN
    assert.equal(panierVide, '/');
    assert.equal(router.url, '/commande');
  });

  it('valide le formulaire puis confirme la commande', async () => {
    // GIVEN
    preparer();
    TestBed.inject(Panier).ajouter(CLAVIER);
    const h = await RouterTestingHarness.create('/commande');
    const racine = h.routeNativeElement!;
    const [nom, email] = racine.querySelectorAll('input');
    const saisir = async (champ: HTMLInputElement, valeur: string) => {
      champ.value = valeur;
      champ.dispatchEvent(new Event('input', { bubbles: true }));
      champ.dispatchEvent(new Event('blur'));
      await h.fixture.whenStable();
    };
    await saisir(nom, 'Safa');
    await saisir(email, 'safa');
    assert.match(texte(h), /E-mail invalide/);
    assert.equal(racine.querySelector('button')!.disabled, true);
    // WHEN
    await saisir(email, 'safa@exemple.fr');
    racine.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await pause(); await h.fixture.whenStable();
    // THEN
    assert.doesNotMatch(texte(h), /invalide/);
    assert.match(texte(h), /Merci Safa !/);
  });
});

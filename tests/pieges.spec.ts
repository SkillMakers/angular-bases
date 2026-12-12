import { afterEach, describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { TestBed } from '@angular/core/testing';
import { PanierMute, SansSignal } from '../src/pieges/panier-mute';

const pause = () => new Promise(r => setTimeout(r, 30));

describe('Pièges', () => {
  afterEach(() => TestBed.resetTestingModule());

  for (const bouton of ['casse', 'juste']) {
    it(`bouton « ${bouton} »`, async () => {
      // GIVEN
      const f = TestBed.createComponent(PanierMute);
      await f.whenStable();
      const el: HTMLElement = f.nativeElement;
      // WHEN
      el.querySelector<HTMLButtonElement>('.' + bouton)!.click();
      await pause(); await f.whenStable();
      // THEN
      const lignes = [...el.querySelectorAll('li')].map(li => li.textContent);
      const total = el.querySelector('p')!.textContent;
      console.log(`[${bouton}] lignes affichées : ${lignes.join(', ')} | ${total} | tableau réel : ${f.componentInstance.articles()}`);
      assert.equal(total, bouton === 'juste' ? 'Total : 50 €' : 'Total : 20 €');
    });
  }

  it('appelé sans clic, le tableau muté ne change rien à l’écran', async () => {
    // GIVEN
    const f = TestBed.createComponent(PanierMute);
    await f.whenStable();
    // WHEN
    f.componentInstance.ajouterCasse(30);
    await pause(); await f.whenStable();
    // THEN
    console.log(`[sans clic] lignes affichées : ${f.nativeElement.querySelectorAll('li').length}`);
    assert.equal(f.nativeElement.querySelectorAll('li').length, 1);
  });

  it('une propriété modifiée après un délai ne rafraîchit pas l’écran, un signal oui', async () => {
    // GIVEN
    const f = TestBed.createComponent(SansSignal);
    await f.whenStable();
    const lire = (c: string) => f.nativeElement.querySelector('.' + c)!.textContent;
    // WHEN
    f.componentInstance.charger('champ');
    await pause(); await f.whenStable();
    const champ = lire('champ');
    f.componentInstance.charger('signal');
    await pause(); await f.whenStable();
    // THEN
    console.log(`[sans signal] champ : ${champ} | signal : ${lire('signal')}`);
    assert.equal(champ, 'chargement');
    assert.equal(lire('signal'), 'prêt');
  });
});

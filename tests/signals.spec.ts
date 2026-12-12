import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { computed, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Ligne } from '../src/exemples/ligne';

describe('Signals', () => {
  it('recalcule le total et sauvegarde la quantité', () => {
    // GIVEN
    const stock = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage',
      { value: { setItem: (c: string, v: string) => stock.set(c, v) }, configurable: true });
    const ligne = TestBed.inject(Ligne);
    const totaux = [ligne.total()];
    // WHEN
    ligne.quantite.set(3);
    totaux.push(ligne.total());
    ligne.quantite.update(q => q + 1);
    totaux.push(ligne.total());
    TestBed.tick();
    // THEN
    assert.deepEqual(totaux, [20, 60, 80]);
    assert.equal(stock.get('quantite'), '4');
  });

  it('ne recalcule un computed que si une de ses sources a changé', () => {
    // GIVEN
    let calculs = 0;
    const quantite = signal(1);
    const total = computed(() => { calculs++; return quantite() * 20; });
    const avantLecture = calculs;
    // WHEN
    total(); total(); total();
    const troisLectures = calculs;
    quantite.set(2);
    total();
    // THEN
    assert.deepEqual([avantLecture, troisLectures, calculs], [0, 1, 2]);
  });
});

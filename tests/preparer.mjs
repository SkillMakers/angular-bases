// Node exige l'extension « .js » dans les imports, pas le compilateur Angular : on l'ajoute ici.
import { registerHooks } from 'node:module';
registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.includes('/dist/') && !context.parentURL.includes('/node_modules/')
        && specifier.startsWith('.') && !/\.m?js$/.test(specifier)) specifier += '.js';
    return next(specifier, context);
  },
});
const { JSDOM } = await import('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
for (const nom of ['window', 'document', 'Node', 'Element', 'HTMLElement', 'HTMLInputElement', 'HTMLSelectElement',
  'HTMLTextAreaElement', 'HTMLFormElement', 'HTMLAnchorElement', 'Event', 'MouseEvent', 'KeyboardEvent', 'MutationObserver', 'DOMParser',
  'location', 'history']) {
  Object.defineProperty(globalThis, nom, { value: nom === 'window' ? dom.window : dom.window[nom], configurable: true, writable: true });
}
// Les bibliothèques Angular publiées sur npm sont liées à l'exécution par le compilateur.
await import('@angular/compiler');
const { getTestBed } = await import('@angular/core/testing');
const { BrowserTestingModule, platformBrowserTesting } = await import('@angular/platform-browser/testing');
getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());

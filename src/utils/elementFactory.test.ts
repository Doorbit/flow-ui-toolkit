import { createElement } from './elementFactory';

describe('createElement – CustomUIElement-Titel', () => {
  const customTypes = [
    'CustomUIElement',
    'CustomUIElement_SCANNER',
    'CustomUIElement_ADDRESS',
    'CustomUIElement_LOCATION',
    'CustomUIElement_ADMIN_BOUNDARY'
  ];

  it.each(customTypes)(
    'vergibt für %s keinen Platzhalter-title (kein Schema-Drift zu portal)',
    (type) => {
      const el = createElement(type).element as any;
      expect(el.pattern_type).toBe('CustomUIElement');
      expect(el.title).toBeUndefined();
    }
  );

  it('behält das aussagekräftige short_title für ADDRESS/LOCATION/ADMIN_BOUNDARY', () => {
    ['CustomUIElement_ADDRESS', 'CustomUIElement_LOCATION', 'CustomUIElement_ADMIN_BOUNDARY'].forEach((type) => {
      const el = createElement(type).element as any;
      expect(el.short_title).toBeDefined();
    });
  });

  it('setzt bei Nicht-Custom-Elementen weiterhin einen title (Regressionsschutz)', () => {
    const text = createElement('TextUIElement').element as any;
    expect(text.title).toBeDefined();
  });
});

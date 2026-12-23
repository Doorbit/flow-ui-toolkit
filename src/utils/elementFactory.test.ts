import { createElement } from './elementFactory';

describe('createElement – CustomUIElement-Titel', () => {
  // SCANNER und das generische CustomUIElement rendert portal mit eigener
  // Überschrift → kein (Platzhalter-)title.
  const withoutTitle = ['CustomUIElement', 'CustomUIElement_SCANNER'];

  // ADDRESS/LOCATION/ADMIN_BOUNDARY behalten bewusst ihren beschreibenden title
  // (plus short_title für die Navigation).
  const withTitle = ['CustomUIElement_ADDRESS', 'CustomUIElement_LOCATION', 'CustomUIElement_ADMIN_BOUNDARY'];

  it.each(withoutTitle)(
    'vergibt für %s keinen Platzhalter-title (kein Schema-Drift zu portal)',
    (type) => {
      const el = createElement(type).element as any;
      expect(el.pattern_type).toBe('CustomUIElement');
      expect(el.title).toBeUndefined();
    }
  );

  it.each(withTitle)('behält title und short_title für %s', (type) => {
    const el = createElement(type).element as any;
    expect(el.pattern_type).toBe('CustomUIElement');
    expect(el.title?.de).toBeTruthy();
    expect(el.title?.en).toBeTruthy();
    expect(el.short_title).toBeDefined();
  });

  it('setzt bei Nicht-Custom-Elementen weiterhin einen title (Regressionsschutz)', () => {
    const text = createElement('TextUIElement').element as any;
    expect(text.title).toBeDefined();
  });
});

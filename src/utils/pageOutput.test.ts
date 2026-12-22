import { PageOutput } from '../models/listingFlow';
import { updatePageOutput } from './pageOutput';

const toggles = [{ field_id: { field_name: 'ext_m_show_unit_prices' }, title: { de: 'Einzelpreise zeigen' }, default_on: true }];

describe('updatePageOutput', () => {
  it('behält Schalter und englischen PDF-Titel, wenn nur der deutsche geändert wird', () => {
    const current: PageOutput = { kind: 'RESULT', pdf: { title: { de: 'Alt', en: 'Quote' } }, toggles };

    expect(updatePageOutput(current, 'Angebot')).toEqual({ kind: 'RESULT', pdf: { title: { de: 'Angebot', en: 'Quote' } }, toggles });
  });

  it('entfernt nur den PDF-Titel, wenn er leer ist', () => {
    expect(updatePageOutput({ kind: 'RESULT', pdf: { title: { de: 'Alt' } }, toggles }, ' ')).toEqual({ kind: 'RESULT', toggles });
  });

  it('legt die Option für eine neue Ergebnisseite an', () => {
    expect(updatePageOutput(undefined, '')).toEqual({ kind: 'RESULT' });
  });
});

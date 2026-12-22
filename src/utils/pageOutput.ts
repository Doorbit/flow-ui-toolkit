import { PageOutput } from '../models/listingFlow';

/** Die Ausgabe-Option nach dem Seiten-Dialog: Er kennt nur den PDF-Titel, alles andere (z. B. `toggles`) bleibt erhalten. */
export const updatePageOutput = (current: PageOutput | undefined, pdfTitleDe: string): PageOutput => {
  const { pdf, ...rest } = current || {};
  if (!pdfTitleDe.trim()) return { ...rest, kind: 'RESULT' };
  return { ...rest, kind: 'RESULT', pdf: { ...(pdf || {}), title: { ...(pdf?.title || {}), de: pdfTitleDe } } };
};

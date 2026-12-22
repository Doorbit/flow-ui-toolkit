import { TranslatableString, UIElementEdit, FieldId, VisibilityCondition } from './listingFlow';

export type UIElement =
  | BooleanUIElement
  | SingleSelectionUIElement
  | ChipGroupUIElement
  | StringUIElement
  | NumberUIElement
  | DateUIElement
  | CustomUIElement
  | FileUIElement
  | ArrayUIElement
  | GroupUIElement
  | TextUIElement
  | KeyValueListUIElement
  | ImageGalleryUIElement
  | FieldTextUIElement
  | TableUIElement
  | ContactUIElement
  | MetricUIElement;

/**
 * Anzeige-Format eines Werts (portal: `ValueFormat` an `FieldIdWithUnit.format`).
 * Gilt in Kennzahl, Wertezeile, Tabellenspalte und Feldtext.
 */
export interface ValueFormat {
  decimals?: number; // 0–3
  prefix?: string;
  suffix?: string;
}

/** Referenz auf einen Feldwert mit optionaler Einheit und Format (portal: `FieldIdWithUnit`). */
export interface FieldValueReference {
  field_id: FieldId;
  unit?: string;
  format?: ValueFormat;
}

export interface TextUIElement extends UIElementEdit {
  pattern_type: 'TextUIElement';
  type: 'PARAGRAPH' | 'HEADING';
  text: TranslatableString;
  /**
   * Nur beim Ausliefern (portal: `TextUIElement.placeholder_values`, „Only needed for GET not SET"): die Felder,
   * auf die der Text mit `{feldname}`-Platzhaltern verweist — für ein Auswahlfeld samt `possible_enum_values`.
   * portal bestimmt die Liste bei jeder Auslieferung neu. Der Editor pflegt sie nicht; steht sie in einem
   * importierten JSON, bleibt sie beim Round-Trip unverändert erhalten.
   */
  placeholder_values?: FieldValueReference[];
}

export interface SingleSelectionUIElement extends UIElementEdit {
	pattern_type: 'SingleSelectionUIElement';
	type?: 'BUTTON_GROUP' | 'DROPDOWN';
	field_id: FieldId;
	options: SingleSelectionUIElementItem[];
	items?: SingleSelectionUIElementItem[]; // Alias für options für Kompatibilität
	default?: string;
	sorting?: 'ASC';
	other_user_value?: SingleSelectionUIElementItemOther;
}

export interface SingleSelectionUIElementItem {
  key: string;
  label?: TranslatableString;
  short_title?: TranslatableString;
  description?: TranslatableString;
  visibility_condition?: any;
  icon?: string;
  example_image?: string;
  display_position?: 'LEFT' | 'RIGHT';
}

export interface SingleSelectionUIElementItemOther {
  activates_on_value_selection: string;
  text_ui_element: StringUIElement;
}

export interface BooleanUIElement extends UIElementEdit {
  pattern_type: 'BooleanUIElement';
  type?: 'SWITCH' | 'CHECKBOX' | 'DROPDOWN' | 'RADIO' | 'BUTTONGROUP';
  field_id: FieldId;
  default_value?: boolean;
  options?: {
    true_label?: TranslatableString;
    false_label?: TranslatableString;
  };
}

export interface StringUIElement extends UIElementEdit {
  pattern_type: 'StringUIElement';
  type: 'TEXT' | 'TEXT_AREA';
  field_id: FieldId;
  length_minimum?: number;
  length_maximum?: number;
  rows?: number;
  default_value?: string;
  placeholder?: TranslatableString;
  multiline?: boolean;
  pattern?: string;
}

export interface NumberUIElement extends UIElementEdit {
  pattern_type: 'NumberUIElement';
  type?: 'INTEGER' | 'DOUBLE';
  field_id: FieldId;
  unit?: string;
  // Schema-Vertrag (portal): minimum/maximum/default. Früher nutzte der Toolkit
  // min/max/step/default_value — diese sind kein portal-Feld und wurden entfernt;
  // normalizeUtils migriert Alt-Exporte beim Import auf diese Namen.
  minimum?: number;
  maximum?: number;
  default?: number;
}

export interface DateUIElement extends UIElementEdit {
  pattern_type: 'DateUIElement';
  field_id: FieldId;
  type: 'Y' | 'YM' | 'YMD' | 'YMDT';
  minimum?: string;
  maximum?: string;
  default_value?: string;
}

export interface FileUIElement extends UIElementEdit {
  pattern_type: 'FileUIElement';
  field_id?: FieldId; // Eindeutige Identifikation des Elements (erforderlich für Export)
  file_type?: 'IMAGE' | 'FILE';
  allowed_file_types: string[];
  id_field_id: FieldId;
  caption_field_id?: FieldId;
  min_count?: number;
  max_count?: number;
}

export interface GroupUIElement extends UIElementEdit {
  pattern_type: 'GroupUIElement';
  field_id?: FieldId;
  isCollapsible?: boolean;
  elements: any[]; // PatternLibraryElement[]
}

export interface ArrayUIElement extends UIElementEdit {
  pattern_type: 'ArrayUIElement';
  min_count: number;
  max_count: number;
  elements: any[]; // PatternLibraryElement[]
}

export interface CustomUIElement extends UIElementEdit {
  pattern_type: 'CustomUIElement';
  id?: string;
  related_custom_ui_element_id?: string;
  type?: 'SCANNER' | 'ADDRESS' | 'LOCATION' | 'ADMIN_BOUNDARY' | string;
  elements?: any[]; // PatternLibraryElement[]
  sub_flows?: SubFlow[];
}

// SubFlow-Typen müssen mit portal-applications übereinstimmen
// (customers/schema/readme.md). 'SLAB' ist ein Legacy-Wert und bleibt aus
// Kompatibilitätsgründen erhalten.
export type SubFlowType =
  | 'POI_PHOTO'
  | 'POI'
  | 'ROOM'
  | 'ROOM_GROUP'
  | 'WINDOW'
  | 'WINDOW_GROUP'
  | 'DOOR'
  | 'DOOR_GROUP'
  | 'WALL'
  | 'WALL_GROUP'
  | 'WALL_EVEBI'
  | 'ROOF_AREA'
  | 'FLOOR'
  | 'FLOOR_SLAB'
  | 'BUILDING'
  | 'SLAB';

export interface SubFlow {
  type: SubFlowType;
  elements: any[]; // PatternLibraryElement[]
}

export interface ChipGroupUIElement extends UIElementEdit {
  pattern_type: 'ChipGroupUIElement';
  chips: BooleanUIElement[];
}

export interface KeyValueListUIElement extends UIElementEdit {
  pattern_type: 'KeyValueListUIElement';
  type: 'COUNTER_BAR' | 'TABLE';
  items: KeyValueListItem[];
}

export interface KeyValueListItem {
  key: TranslatableString;
  field_value: FieldValueReference;
  icon?: string;
}

// ─── View-Modus-spezifische Element-Typen ────────────────────────────────────

/**
 * Zeigt eine Bildergalerie im View-Modus an.
 * `id_field_value` referenziert das Feld, das die Bild-IDs enthält (aus FileUIElement.id_field_id).
 */
export interface ImageGalleryUIElement extends UIElementEdit {
  pattern_type: 'ImageGalleryUIElement';
  preferred_size?: 'S' | 'M' | 'M_NARROW' | 'L';
  display_position?: 'LEFT' | 'RIGHT';
  id_field_value?: { field_id: FieldId };
  field_id?: FieldId;
  /**
   * Foto-Sammlung (portal: `ImageGalleryUIElement.photo_sources`, Ergebnisseite eigener Module): Fotos aller Quellen
   * in dieser Reihenfolge, jedes einmal. Gebaut wird sie im Modul-Baukasten von portal; hier bleibt sie beim
   * Round-Trip unverändert erhalten.
   */
  photo_sources?: PhotoSource[];
  show_source_titles?: boolean;
  show_captions?: boolean;
}

/** Eine Quelle der Foto-Sammlung (portal: `PhotoSource`). */
export interface PhotoSource {
  type: 'FIELD' | 'MARKER' | 'RADIATOR';
  field_id?: FieldId;
  caption_field_id?: FieldId;
  /** Nur MARKER: gewählte Arten (z. B. `MOLD`, `CRACK`), fehlt = alle Markierungen. */
  kinds?: string[];
  title?: TranslatableString;
}

/**
 * Zeigt den Wert eines Feldes als formatierten Text an (HEADING oder PARAGRAPH).
 * Im Gegensatz zu TextUIElement (statischer Text) wird hier der dynamische Feldwert angezeigt.
 */
export interface FieldTextUIElement extends UIElementEdit {
  pattern_type: 'FieldTextUIElement';
  type: 'HEADING' | 'PARAGRAPH';
  field_value: FieldValueReference;
  // Textausrichtung (portal: align; GraphQL: horizontalAlignment).
  align?: 'LEFT' | 'CENTER';
  unit?: string;
}

/**
 * Zeigt Daten in einer mehrspaltige Tabelle an.
 * Jede Spalte hat eine Überschrift und referenziert ein Feld für den Wert.
 */
export interface TableUIElement extends UIElementEdit {
  pattern_type: 'TableUIElement';
  type?: 'TABLE';
  // Blendet die Index-/Laufnummern-Spalte aus (portal: hide_index_column).
  hide_index_column?: boolean;
  columns: TableColumn[];
  // Summenzeile (Ergebnisseite): je Eintrag eine Spalte (Index über ALLE Spalten) und die Rechenart.
  footer?: TableFooterCell[];
}

export interface TableColumn {
  header: TranslatableString;
  field_value: FieldValueReference;
  // Blendet nur diese Spalte aus. `column_index` der Summenzeile zählt weiter über alle Spalten.
  visibility_condition?: VisibilityCondition;
}

export interface TableFooterCell {
  column_index: number;
  aggregate: 'SUM' | 'AVG' | 'COUNT';
  label?: TranslatableString;
}

/**
 * Kennzahl als Kachel (Ergebnisseite für Kunden). Aufeinanderfolgende Kennzahlen stehen als Kachelreihe.
 * Eine eigene Berechnung ist eine Formel des Moduls unter dem Feldnamen von `value`.
 */
export interface MetricUIElement extends UIElementEdit {
  pattern_type: 'MetricUIElement';
  label: TranslatableString;
  value: FieldValueReference;
  emphasis?: 'DEFAULT' | 'PRIMARY';
}

/**
 * Zeigt eine Kontakt-/Identitäts-Karte an (z. B. den zuständigen Energieberater).
 * Entspricht ContactUIElement aus portal-applications (REST/Customer-JSON, snake_case).
 */
export interface ContactUIElement extends UIElementEdit {
  pattern_type: 'ContactUIElement';
  // Feld, das die anzuzeigende Identität referenziert.
  field_value?: { field_id: FieldId };
  // Welche Identität angezeigt wird.
  identity_type: 'USER_ID' | 'EDITOR_ID' | 'BILLING_GROUP_ID' | string;
  // Was von der Identität angezeigt wird.
  show_name?: boolean;
  show_picture?: boolean;
  show_details?: boolean;
  preferred_position?: string;
}

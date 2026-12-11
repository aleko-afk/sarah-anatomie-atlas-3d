
/** Deutsche Benutzeroberfläche des Human Atlas. */

export type Language = 'en' | 'ar' | 'de';

export const LANGUAGES: {
  id: Language;
  label: string;
  direction: 'ltr' | 'rtl';
}[] = [
  { id: 'de', label: 'Deutsch', direction: 'ltr' },
];

export const direction = (_language: Language) => 'ltr' as const;

const TEXT = {
  title: 'Human Atlas',
  eyebrow: 'INTERAKTIVE ANATOMIE',
  pieces: 'modellierte Strukturen',
  referenceBody: 'Referenzkörper',
  referenceBodyLabel: 'Referenzkörper',
  language: 'Sprache',

  findStructure: 'Struktur suchen',
  searchAnatomy: 'Anatomie durchsuchen',
  findAnatomy: 'Anatomie finden',
  searchNamed: 'Anatomische Strukturen suchen',
  searchPlaceholder: 'Herz, Oberschenkelknochen, Nerv …',
  closeSearch: 'Suche schließen',
  noMatches: 'Keine passenden Strukturen gefunden.',
  searchHintEmpty: 'Suche nach einem Organ oder einer anatomischen Struktur.',
  searchHintTyping: 'Bis zu 80 Treffer werden angezeigt. Verfeinere deine Suche.',
  piece: 'Struktur',
  pieces_plural: 'Strukturen',

  systems: 'Körpersysteme',
  anatomicalLayers: 'Anatomische Ebenen',
  openLayers: 'Körperebenen öffnen',
  closeSystems: 'Körpersysteme schließen',
  presetAll: 'Alle',
  presetSkeleton: 'Skelett',
  presetOrgans: 'Organe',
  showOnly: 'Nur anzeigen:',
  show: 'Anzeigen:',
  piecesVisible: 'Strukturen sichtbar',
  hideAll: 'Alle ausblenden',

  cameraControls: 'Kamerasteuerung',
  explorerPanels: 'Anatomie-Ansicht',
  viewThreeQuarter: 'Dreiviertelansicht',
  viewFront: 'Vorderansicht',
  viewSide: 'Seitenansicht',
  viewBack: 'Rückansicht',
  autoRotate: 'Automatische Drehung',
  rotateBody: 'Körper drehen',
  pauseRotation: 'Drehung pausieren',
  reset: 'Zurücksetzen',
  resetView: 'Ansicht und Ebenen zurücksetzen',
  assembleReset: 'Zusammensetzen und zurücksetzen',

  explode: 'Anatomie auseinanderziehen',
  assembled: 'Zusammengesetzt',
  everyPiece: 'Alle Strukturen',
  inventory: 'ANATOMISCHER ÜBERBLICK',
  separated: 'GETRENNTE STRUKTUREN',
  selectedStructure: 'AUSGEWÄHLTE STRUKTUR',

  dragToOrbit: 'Ziehen zum Drehen',
  dragToPan: 'Ziehen zum Verschieben',
  pinchToZoom: 'Zusammenziehen zum Zoomen',
  tapToInspect: 'Antippen zum Untersuchen',

  anatomy: 'ANATOMIE',
  atlasReference: 'Atlas-Referenz',
  selectedPieces: 'Ausgewählte Strukturen',
  includedStructures: 'Enthaltene Strukturen',
  andMore: 'weitere modellierte Strukturen.',
  and: 'Und',
  systemOverview: 'Systemübersicht · Struktur aus der anatomischen Quelle',
  isolate: 'Struktur isolieren',
  showSurrounding: 'Umgebende Anatomie anzeigen',
  clearSelection: 'Auswahl aufheben',
  viewSource: 'Anatomische Quelle ansehen',

  aboutThisAtlas: 'Über diesen Atlas',
  sourceScope: 'QUELLE UND UMFANG',
  aboutTitle: 'Der menschliche Körper im Detail.',
  aboutIntro: 'Entdecke den erwachsenen',
  aboutIntroFrom: 'anatomischen Referenzkörper aus',
  shared: 'Die beiden Referenzkörper stammen aus unterschiedlichen Projekten. Umfang und Detailgrad unterscheiden sich. Nicht jede menschliche Struktur oder Variante ist enthalten. Ein benannter Begriff kann mehrere Einzelstrukturen umfassen.',
  caveat: 'Farben und Systemgruppen dienen der Orientierung. Die 3D-Geometrie ist für die Darstellung im Web vereinfacht. Die Erklärungen bieten allgemeine Lerninformationen. Dieser Atlas ist kein Diagnose- oder Operationsinstrument.',
  sourceHeading: 'Quelle',
  datasetLicense: 'Lizenz der Datensammlung',
  originalGeometry: 'Ursprüngliche Geometrie und Metadaten',
  readPublication: 'Quellveröffentlichung lesen',
  sourceCredits: 'Quellen und Bildnachweise',

  preparing: 'Anatomie wird vorbereitet',
  loadingBody: 'Lade',
  reference: 'anatomischen Referenzkörper',
  reloadViewer: 'Ansicht neu laden',
  catalogueError: 'Der Anatomiekatalog konnte nicht geladen werden.',
} as const;

export type Phrase = keyof typeof TEXT;

/** Gibt unabhängig von der bisherigen Sprache immer Deutsch zurück. */
export const say = (_language: Language, phrase: Phrase) => TEXT[phrase];
 
/** Vereinheitlicht Suchbegriffe. */
export const fold = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

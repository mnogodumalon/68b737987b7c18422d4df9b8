// AUTOMATICALLY GENERATED TYPES - DO NOT EDIT

export interface KimKundenInteraktionen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    anprechpartner?: string;
    bild_1?: string;
    erinnerung_versendet?: boolean;
    mitarbeiter?: string;
    zweck2?: string;
    status?: 'in_planung' | 'aktuell' | 'abgeschlossen_archiv' | 'archiv';
    kunde?: string;
    ort?: string;
    wie_wo?: 'per_telefon' | 'im_haus' | 'vor_ort' | 'remote';
    zweck?: string;
    text_1?: string;
    datum?: string; // Format: YYYY-MM-DD oder ISO String
    erinnerung?: string; // Format: YYYY-MM-DD oder ISO String
  };
}

export interface KimAnsprechpartner {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    fon?: string;
    e_mail?: string;
    land?: string;
    kundeid?: string;
    name?: string;
    funktion?: string;
    bereich?: string;
    firma?: string; // applookup -> URL zu 'KimFirmen' Record
    anrede?: string;
    vname?: string;
    mobil?: string;
    plz?: string;
    ansprgesperrt?: boolean;
    strasse?: string;
    ort?: string;
    abteilung?: string;
    bemerkung?: string;
  };
}

export interface KimHowto {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    beschriftung?: string;
    text_farbe_dunkel?: string;
    hintergrund_farbe_1_dunkel?: string;
    hintergrund_farbe_2_dunkel?: string;
    icon?: string;
    beschreibung?: string;
    parameter_ist_pflichtfeld?: boolean;
    parameter_identifizierer?: string;
    target?: string;
    url?: string;
    reihenfolge?: number;
    zeile?: number;
    breite?: number;
    hoehe?: number;
    hintergrund?: 'einfache_farbe' | 'linearer_farbverlauf' | 'kreisfoermiger_farbverlauf' | 'bild';
    text_farbe?: string;
    hintergrund_farbe_2?: string;
    hintergrund_bild?: string;
    uebergeordnetes_panel?: string; // applookup -> URL zu 'KimHowto' Record
    hintergrund_bild_dunkel2?: string;
    title?: string;
    css_class?: string;
    spalte?: number;
    darstellung?: 'titel' | 'karte';
    hintergrund_farbe_1?: string;
  };
}

export interface KimFirmen {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    bemerkung?: string;
    land?: string;
    name?: string;
    strasse?: string;
    plz?: string;
    ort2?: string;
    fax?: string;
    url?: string;
    name22?: string;
    fon?: string;
    e_mail?: string;
    kd_nr?: string;
    interne_id?: string;
  };
}

export interface KimBerichte {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    datum?: string; // Format: YYYY-MM-DD oder ISO String
    datei_bild_1?: string;
    datei_bild_3?: string;
    notiz?: string;
    kd_interaktion?: string; // applookup -> URL zu 'KimKundenInteraktionen' Record
    autor?: string;
    datei_bild_2?: string;
  };
}

export interface KimTemplates {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    dummy?: string;
  };
}

export interface KimAufgaben {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    erinnerung_versendet?: boolean;
    beschreibung?: string;
    erledigt?: boolean;
    bearbeiter?: string;
    kunden_interaktion?: string; // applookup -> URL zu 'KimKundenInteraktionen' Record
    datei_bild_22?: string;
    datei_bild_32?: string;
    faellig?: string; // Format: YYYY-MM-DD oder ISO String
    datei_bild_12?: string;
  };
}

export interface KimMitarbeiter {
  record_id: string;
  createdat: string;
  updatedat: string | null;
  fields: {
    e_mail?: string;
    bereich?: string;
    name?: string;
    funktion?: string;
  };
}

export const APP_IDS = {
  KIM_KUNDEN_INTERAKTIONEN: '66c61f1170c62238e0e357e9',
  KIM_ANSPRECHPARTNER: '66c61f0bcffe5858fd9f89d3',
  KIM_HOWTO: '66c61f1284aae0233975768f',
  KIM_FIRMEN: '66c61f0bdadd51caaf2607c1',
  KIM_BERICHTE: '66c61f11bafbfc68302c038d',
  KIM_TEMPLATES: '66c61f119abb40d52aa0c522',
  KIM_AUFGABEN: '66c61f11abf171169303829f',
  KIM_MITARBEITER: '66c61f11c29dd7c3bbe01f9a',
} as const;

// Helper Types for creating new records
export type CreateKimKundenInteraktionen = KimKundenInteraktionen['fields'];
export type CreateKimAnsprechpartner = KimAnsprechpartner['fields'];
export type CreateKimHowto = KimHowto['fields'];
export type CreateKimFirmen = KimFirmen['fields'];
export type CreateKimBerichte = KimBerichte['fields'];
export type CreateKimTemplates = KimTemplates['fields'];
export type CreateKimAufgaben = KimAufgaben['fields'];
export type CreateKimMitarbeiter = KimMitarbeiter['fields'];
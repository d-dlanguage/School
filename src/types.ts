export type PageId =
  | 'home'
  | 'english'
  | 'arabic'
  | 'formats'
  | 'interactive'
  | 'about'
  | 'contacts';

export interface EnrollmentPrefill {
  language?: 'Английский' | 'Арабский' | 'Английский и арабский';
  ageGroup?: 'Ребёнок' | 'Взрослый';
  format?: string;
  comment?: string;
}

export interface ArabicWordItem {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  context: string;
  literalNote: string;
}

export type PlatformKey =
  | 'wordwall'
  | 'wordstool'
  | 'onlinetestpad'
  | 'simpoll'
  | 'gamma'
  | 'suno'
  | 'genially';

export interface PlatformConfig {
  key: PlatformKey;
  name: string;
  role: string;
  shortDesc: string;
  howToEmbed: string;
  sampleUrlHint: string;
}

export interface TeamMemberSlot {
  id: string;
  roleLabel: string;
  name: string;
  specialization: string;
  experience: string;
  initials: string;
  isPlaceholder: boolean;
}

export interface ContactChannelSlot {
  id: string;
  label: string;
  value: string;
  hint: string;
  isPlaceholder: boolean;
}

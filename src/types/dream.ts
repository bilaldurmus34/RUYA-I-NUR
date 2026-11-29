export type VerificationStatus = 'verified' | 'attributed_tradition' | 'general_reference';

export interface ScholarInterpretation {
  scholar: string;
  workTitle: string;
  sectionOrNote: string;
  interpretation: string;
  verificationStatus: VerificationStatus;
}

export interface DreamEntry {
  id: string;
  title: string;
  synonyms: string[];
  categoryId: string;
  summary: string;
  contextVariations: {
    context: string;
    meaning: string;
  }[];
  scholarInterpretations: ScholarInterpretation[];
  relatedSymbols: string[];
  isPopular?: boolean;
  isNew?: boolean;
  verificationNote: string;
}

export interface DreamCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: 'huzurlu' | 'merakli' | 'tedirgin' | 'belirsiz';
  notes: string;
  createdAt: number;
}

export type ActiveTab = 'home' | 'search' | 'journal' | 'categories' | 'guide' | 'profile';

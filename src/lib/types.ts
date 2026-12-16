export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  kind: 'web' | 'pubmed' | 'medlineplus-topic';
  pmid?: string;
  doi?: string;
  journal?: string;
  year?: number;
  publisherUpdated?: string;
  checked: string;
  /** The checker reports a timeout as "check by hand" for these sites. */
  mayBlockOutsideIndia?: boolean;
}

/** One piece of information. Every fact lists the sources that back it. */
export interface Fact {
  text: string;
  sources: string[];
  /** Set when a source could not be verified yet. Shown as "Needs source". */
  needsSource?: boolean;
}

export type SectionKey = 'overview' | 'symptoms' | 'emergency' | 'causes' | 'prevention' | 'whenToSeeDoctor';

export interface Disease {
  id: string;
  name: string;
  aliases: string[];
  category: string;
  organs: string[];
  related: string[];
  symptomTags: string[];
  lastReviewed: string;
  summary: string;
  sections: Record<SectionKey, Fact[]>;
}

export interface Category { id: string; name: string; emoji: string }
export interface Organ { id: string; name: string; emoji: string }

export interface Safety {
  emergencyNumber: string;
  emergencyFact: Fact;
  disclaimer: string;
}

export interface OrganPage {
  id: string;
  lastReviewed: string;
  summary: string;
  sections: Record<'function' | 'care' | 'harms', Fact[]>;
}

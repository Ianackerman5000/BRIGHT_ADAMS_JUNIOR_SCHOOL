export type VerificationStatus =
  | 'verified-record'
  | 'proposed-copy'
  | 'editable-placeholder';

export interface NavItem {
  label: string;
  href: string;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  dateLabel: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  status: VerificationStatus;
}

export interface PleMetric {
  id: string;
  label: string;
  value: number;
  sublabel: string;
}

export interface RankingRecord {
  id: string;
  scope: string;
  rank: number;
  suffix: string;
  totalSchools: number;
  context: string;
}

export interface FacilityPlaceholder {
  id: string;
  slotTitle: string;
  placeholderNote: string;
  suggestedMedia: string;
}

export interface BnePillar {
  id: string;
  index: string;
  title: string;
  description: string;
}

export type GalleryCategory =
  | 'All'
  | 'Learning'
  | 'School Activities'
  | 'Student Creativity'
  | 'Celebrations'
  | 'Community';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'portrait' | 'landscape' | 'square';
  objectFit?: 'cover' | 'contain';
}

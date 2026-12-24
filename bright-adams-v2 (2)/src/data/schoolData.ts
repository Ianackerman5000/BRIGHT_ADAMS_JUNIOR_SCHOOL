import {
  BnePillar,
  FacilityPlaceholder,
  GalleryCategory,
  GalleryItem,
  NavItem,
  PleMetric,
  RankingRecord,
  TimelineMilestone,
} from '../types/school';
import bright1 from '../images/bright_1.jpeg';
import bright2 from '../images/bright_2.jpeg';
import bright3 from '../images/bright_3.jpeg';
import bright4 from '../images/bright_4.jpeg';
import bright5 from '../images/bright_5.jpeg';
import bright6 from '../images/bright_6.jpeg';
import bright7 from '../images/bright_7.jpeg';
import hero1 from '../images/hero_1.jpeg';
import hero2 from '../images/hero_2.jpeg';
import hero3 from '../images/hero_3.jpeg';
import logo from '../images/logo.jpeg';
import staff1 from '../images/staff_1.jpeg';

export const SCHOOL_IDENTITY = {
  name: 'Bright Adams Junior School',
  shortName: 'Bright Adams',
  location: 'Mpererwe, Kyaddondo, Kampala, Uganda',
  establishedYear: 2016,
  founder: 'Professor Francis Kasekende',
  anniversaryNote: 'Tenth Anniversary Celebrated in September 2026',
  complexName: 'Adam Ssempa Complex',
  complexInauguration:
    'Officially opened during the tenth-anniversary celebrations in September 2026 by the Katikkiro of Buganda, Charles Peter Mayiga.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our School', href: '#our-school' },
  { label: 'Academics', href: '#academics' },
  { label: 'Engagements', href: '#engagements' },
  { label: 'Campus & Life', href: '#campus-life' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Fees', href: '#fees' },
  { label: 'Contact', href: '#contact' },
];

export const SCHOOL_IMAGES = {
  bright1,
  bright2,
  bright3,
  bright4,
  bright5,
  bright6,
  bright7,
  hero1,
  hero2,
  hero3,
  logo,
  staff1,
};

export const HERO_SLIDES = [
  { image: hero1, alt: 'Bright Adams Junior School building in Mpererwe.' },
  { image: hero2, alt: 'Bright Adams Junior School community gathered outside the school.' },
  { image: hero3, alt: 'Bright Adams Junior School admissions information for prospective families.' },
];

export const IDENTITY_MEDIA = {
  image: bright3,
  alt: 'Bright Adams Junior School pupils, families, and staff gathered outside the school.',
  caption: 'Bright Adams Junior School community · Mpererwe, Kampala',
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'founding-2016',
    year: '2016',
    dateLabel: 'Foundation · 2016',
    title: 'Establishment of Bright Adams Junior School',
    summary:
      'Founded in Mpererwe, Kyaddondo, Kampala by Professor Francis Kasekende.',
    detail:
      'Bright Adams Junior School was established in 2016 to serve families in Mpererwe and the wider Kampala community with structured foundational education. Additional founding archives and early photographs can be incorporated here upon management review.',
    image: bright5,
    imageAlt: 'Bright Adams Junior School sign at the Mpererwe campus.',
    status: 'verified-record',
  },
  {
    id: 'exchange-2025',
    year: '2025',
    dateLabel: 'International Exchange · June 2025',
    title: 'Technical University of Dresden Connection & BNE Club',
    summary:
      'Educational exchange programme connection with TU Dresden (Germany) and launch of the school’s BNE Club.',
    detail:
      'In June 2025, an educational exchange connection with Technical University of Dresden in Germany inspired the formation of the BNE Club at Bright Adams Junior School, cultivating practical environmental awareness, waste separation, and recycling habits among learners.',
    image: bright6,
    imageAlt: 'Bright Adams Junior School staff gathered outside a community building.',
    status: 'verified-record',
  },
  {
    id: 'anniversary-2026',
    year: '2026',
    dateLabel: 'Tenth Anniversary · September 2026',
    title: 'Ten Years of Growth & Opening of Adam Ssempa Complex',
    summary:
      'Tenth-anniversary milestone marked by the official opening of Adam Ssempa Complex by Katikkiro Charles Peter Mayiga.',
    detail:
      'In September 2026, Bright Adams Junior School marked its tenth anniversary. During the celebrations, the Katikkiro of Buganda, Charles Peter Mayiga, officially opened the newly completed Adam Ssempa Complex — an enduring milestone in the institution’s campus development.',
    image: bright7,
    imageAlt: 'Bright Adams Junior School campus building.',
    status: 'verified-record',
  },
];

export const PLE_2025_METRICS: PleMetric[] = [
  {
    id: 'candidates-sat',
    label: 'Candidates Sat',
    value: 47,
    sublabel: 'Published PLE 2025 Cohort',
  },
  {
    id: 'division-one',
    label: 'Division One',
    value: 25,
    sublabel: '53.2% of Published Cohort',
  },
  {
    id: 'division-two',
    label: 'Division Two',
    value: 21,
    sublabel: '44.7% of Published Cohort',
  },
  {
    id: 'division-three',
    label: 'Division Three',
    value: 1,
    sublabel: '2.1% of Published Cohort',
  },
];

export const PLE_2025_RANKINGS: RankingRecord[] = [
  {
    id: 'kampala-rank',
    scope: 'Published Kampala Ranking',
    rank: 94,
    suffix: 'th',
    totalSchools: 458,
    context: 'Ranked 94th out of 458 schools in Kampala (PLE 2025 published directory record).',
  },
  {
    id: 'national-rank',
    scope: 'Published National Ranking',
    rank: 941,
    suffix: 'st',
    totalSchools: 15329,
    context: 'Ranked 941st out of 15,329 schools nationally (PLE 2025 published directory record).',
  },
];

export const CAMPUS_FEATURE_MEDIA = {
  image: hero1,
  alt: 'Bright Adams Junior School campus building in Mpererwe.',
};

export const FACILITY_PLACEHOLDERS: FacilityPlaceholder[] = [
  {
    id: 'facility-learning-spaces',
    slotTitle: '[Classroom & Study Wing — Editable Placeholder]',
    placeholderNote:
      'Reserved for verified descriptions of classroom blocks, class capacities, and learning environments once confirmed by school management.',
    suggestedMedia: 'Verified interior classroom photography',
  },
  {
    id: 'facility-library-ict',
    slotTitle: '[Library & Digital Learning — Editable Placeholder]',
    placeholderNote:
      'Reserved for verified details of reading rooms, library holdings, or laboratory facilities upon confirmation by administration.',
    suggestedMedia: 'Verified library or resource-room photography',
  },
  {
    id: 'facility-grounds',
    slotTitle: '[Campus Grounds & Co-Curricular Spaces — Editable Placeholder]',
    placeholderNote:
      'Reserved for verified details on outdoor play areas, assembly spaces, and student welfare facilities awaiting official confirmation.',
    suggestedMedia: 'Verified campus grounds photography',
  },
];

export const BNE_PILLARS: BnePillar[] = [
  {
    id: 'environmental-awareness',
    index: '01',
    title: 'Environmental Awareness',
    description:
      'Encouraging young learners to observe, understand, and care for their immediate school and neighbourhood environment through regular club sessions.',
  },
  {
    id: 'waste-separation',
    index: '02',
    title: 'Waste Separation',
    description:
      'Practical daily habits centred on sorting organic, plastic, and paper materials responsibly within the school community.',
  },
  {
    id: 'recycling',
    index: '03',
    title: 'Recycling Practice',
    description:
      'Hands-on student engagement with material recovery and reuse principles introduced through the BNE Club framework.',
  },
  {
    id: 'international-exchange',
    index: '04',
    title: 'TU Dresden Exchange Connection',
    description:
      'Rooted in the June 2025 educational exchange programme linking Bright Adams Junior School with Technical University of Dresden in Germany.',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Learning',
  'School Activities',
  'Student Creativity',
  'Celebrations',
  'Community',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'School Activities',
    title: 'Learner Performance',
    caption: 'Learners presenting at a Bright Adams Junior School event.',
    image: bright1,
    imageAlt: 'Bright Adams Junior School pupils presenting at a school event.',
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    category: 'Celebrations',
    title: 'Seasonal School Greeting',
    caption: 'A Bright Adams Junior School greeting to parents and guardians.',
    image: bright2,
    imageAlt: 'Bright Adams Junior School holiday greeting card for parents and guardians.',
    aspect: 'landscape',
    objectFit: 'contain',
  },
  {
    id: 'gal-3',
    category: 'Community',
    title: 'School Community Gathering',
    caption: 'Bright Adams Junior School families, learners, and staff together.',
    image: bright3,
    imageAlt: 'Bright Adams Junior School community gathered outside the school.',
    aspect: 'landscape',
  },
  {
    id: 'gal-4',
    category: 'Celebrations',
    title: 'Learner Celebration',
    caption: 'Learners celebrating together at Bright Adams Junior School.',
    image: bright4,
    imageAlt: 'Bright Adams Junior School learners at a school celebration.',
    aspect: 'landscape',
  },
  {
    id: 'gal-5',
    category: 'Community',
    title: 'Mpererwe Campus Sign',
    caption: 'Bright Adams Junior School sign at the Mpererwe campus.',
    image: bright5,
    imageAlt: 'Bright Adams Junior School sign identifying the Mpererwe campus.',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    category: 'Community',
    title: 'School Staff Gathering',
    caption: 'Bright Adams Junior School staff at a community gathering.',
    image: staff1,
    imageAlt: 'Bright Adams Junior School staff gathered at a community event.',
    aspect: 'landscape',
  },
  {
    id: 'gal-7',
    category: 'Community',
    title: 'Mpererwe Campus Building',
    caption: 'Bright Adams Junior School campus building.',
    image: bright7,
    imageAlt: 'Bright Adams Junior School campus building.',
    aspect: 'landscape',
  },
];

export const CLASS_INTEREST_OPTIONS = [
  'Pre-Primary / Early Years (Placeholder — Pending Stream Confirmation)',
  'Lower Primary (P.1 – P.3 Placeholder — Pending Confirmation)',
  'Upper Primary (P.4 – P.7 Placeholder — Pending Confirmation)',
  'General Admissions Information Request',
];

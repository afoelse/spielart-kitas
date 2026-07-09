import type { Dict } from '../i18n';

/** One responsive image (WebP) available in several widths under /img. */
export type GalleryImage = {
  /** File basename without the width suffix, e.g. "kaethe-garten". */
  base: string;
  /** Available widths (ascending), used to build srcset. */
  widths: number[];
  /** Key into dict.alt for a localized alt text. */
  altKey: keyof Dict['alt'];
};

export type LocationId = 'kaethe' | 'elsa';

export type Location = {
  id: LocationId;
  /** Language-independent proper name. */
  name: string;
  /** Accent colour (drives per-card theming via CSS custom property). */
  accent: string;
  /** Coordinates (geocoded via OpenStreetMap / Nominatim). */
  lat: number;
  lng: number;
  address: { street: string; zip: string; city: string };
  /** Display phone number. */
  phone: string;
  /** tel: href (digits only, no spaces/parentheses). */
  phoneHref: string;
  email: string;
  /** External Kigaroo enrolment link. */
  kigaroo: string;
  /** Cookie-free OpenStreetMap directions link. */
  directions: string;
  /** Gallery images; the first entry is the lead/cover image. */
  gallery: GalleryImage[];
};

const IMG_BASE = '/img';

/** Build a srcset string for a gallery image. */
export function srcset(img: GalleryImage): string {
  return img.widths.map((w) => `${IMG_BASE}/${img.base}-${w}.webp ${w}w`).join(', ');
}

/** Pick a sensible default `src` (a mid width, or the largest available). */
export function defaultSrc(img: GalleryImage): string {
  const w = img.widths.find((x) => x >= 640) ?? img.widths[img.widths.length - 1];
  return `${IMG_BASE}/${img.base}-${w}.webp`;
}

export const LOCATIONS: Location[] = [
  {
    id: 'kaethe',
    name: 'Käthe',
    accent: '#E8A33D',
    lat: 52.5384701,
    lng: 13.4171351,
    address: { street: 'Sredzkistr. 31', zip: '10435', city: 'Berlin' },
    phone: '+49 (0)30 99269714',
    phoneHref: '+493099269714',
    email: 'info@spielart-berlin.com',
    kigaroo: 'https://app.kigaroo.de/web/6123/child_registration/blank',
    directions: 'https://www.openstreetmap.org/directions?to=52.5384701%2C13.4171351',
    // Lead with an interior shot; the garden already headlines the hero collage.
    gallery: [
      { base: 'kaethe-atelier', widths: [500, 640, 1000], altKey: 'kaetheAtelier' },
      { base: 'kaethe-spielecke', widths: [500, 645], altKey: 'kaetheSpielecke' },
      { base: 'kaethe-garten', widths: [800, 1150], altKey: 'heroGarten' },
      { base: 'kaethe-kraene', widths: [500, 640, 1200], altKey: 'kraene' },
    ],
  },
  {
    id: 'elsa',
    name: 'Elsa',
    accent: '#C98B7A',
    lat: 52.4821521,
    lng: 13.2722724,
    address: { street: 'Taubertstr. 14', zip: '14193', city: 'Berlin' },
    phone: '+49 (0)30 62861460',
    phoneHref: '+493062861460',
    email: 'info@spielart-gruen.de',
    kigaroo: 'https://app.kigaroo.de/web/6022/child_registration/blank',
    directions: 'https://www.openstreetmap.org/directions?to=52.4821521%2C13.2722724',
    // Lead with the herringbone-parquet room; the villa already headlines the hero collage.
    gallery: [
      { base: 'elsa-spielzimmer', widths: [500, 1200], altKey: 'elsaSpielzimmer' },
      { base: 'elsa-garten', widths: [500, 1024], altKey: 'elsaGarten' },
      { base: 'elsa-saal', widths: [500, 900], altKey: 'elsaSaal' },
      { base: 'elsa-bogenzimmer', widths: [500, 1024], altKey: 'elsaBogenzimmer' },
      { base: 'elsa-villa', widths: [500, 640, 893], altKey: 'elsaVilla' },
      { base: 'elsa-turnraum', widths: [500, 1024], altKey: 'elsaTurnraum' },
      { base: 'elsa-atelier', widths: [500, 1024], altKey: 'elsaAtelier' },
      { base: 'elsa-podest', widths: [500, 768], altKey: 'elsaPodest' },
      { base: 'elsa-kuschelnest', widths: [500, 1024], altKey: 'elsaKuschelnest' },
    ],
  },
];

/** The Käthe hero image is also the LCP visual of the page. */
export const HERO_IMAGE: GalleryImage = {
  base: 'kaethe-garten',
  widths: [800, 1150],
  altKey: 'heroGarten',
};

/**
 * Hero collage — one signature image per location. `front` (Käthe) stays the
 * LCP visual; `back` (Elsa) sits behind it with a slight overlap.
 */
export const HERO_COLLAGE: { front: GalleryImage; back: GalleryImage } = {
  front: { base: 'kaethe-garten', widths: [800, 1150], altKey: 'heroGarten' },
  back: { base: 'elsa-villa', widths: [500, 640, 893], altKey: 'elsaVilla' },
};

/**
 * Impressum — legal notice for the German authorities. The legal specifics stay
 * in German by convention; only page headings are localized.
 * NOTE FOR THE OPERATOR: please confirm this text against your official
 * Impressum before going live (HRB numbers, authority address, VAT ID if any).
 */
export const IMPRESSUM = {
  post: 'Sredzkistr. 31, 10435 Berlin',
  entities: [
    { name: 'Spielart Berlin gGmbH', rep: 'Nicolas Behn', role: 'Geschäftsführer', hrb: 'HRB 206848 B' },
    { name: 'Spielart Grün gGmbH', rep: 'Nicolas Behn', role: 'Geschäftsführer', hrb: 'HRB 253247 B' },
  ],
  court: 'beide beim Amtsgericht Berlin (Charlottenburg)',
  authority: 'SenBJF, III F 3 (Kitaaufsicht), Bernhard-Weiß-Str. 6, 10178 Berlin',
  dispute:
    'Spielart Berlin gGmbH / Spielart Grün gGmbH ist weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
} as const;

export const CONTACT_EMAILS = {
  kaethe: 'info@spielart-berlin.com',
  elsa: 'info@spielart-gruen.de',
} as const;

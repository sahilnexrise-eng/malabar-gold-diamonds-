import type { CSSProperties } from 'react';
import {
  BRIDAL_BANNER_IMAGE,
  CollectionFilter,
  HERO_IMAGE,
  JEWELLERY_CATEGORIES,
} from './jewelleryData';

export type RadiusStyle = 'sharp' | 'soft' | 'rounded';
export type CardStyle = 'bordered' | 'elevated' | 'minimal';
export type HeroAlign = 'left' | 'center';
export type HeadingScale = 'compact' | 'normal' | 'large';
export type HeadingTracking = 'tight' | 'normal' | 'wide';
export type ButtonStyle = 'solid' | 'outline';

export interface SiteThemeConfig {
  // Colours
  primaryColor: string;
  primaryDarkColor: string;
  accentColor: string;
  accentLightColor: string;
  accentTextColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;

  // Typography
  displayFont: string;
  bodyFont: string;
  headingScale: HeadingScale;
  headingTracking: HeadingTracking;

  // Design & Layout
  radiusStyle: RadiusStyle;
  cardStyle: CardStyle;
  heroAlign: HeroAlign;
  buttonStyle: ButtonStyle;
  heroOverlayOpacity: number; // 45 to 95

  // Section Visibility
  sections: {
    about: boolean;
    categories: boolean;
    collections: boolean;
    trust: boolean;
    services: boolean;
    bridal: boolean;
    location: boolean;
  };

  // Branding & Images
  customLogoUrl: string;
  heroImageUrl: string;
  bridalImageUrl: string;
  categoryImages: Partial<Record<Exclude<CollectionFilter, 'all'>, string>>;

  // Editable Hero & Bridal Copy
  heroEyebrow: string;
  heroHeading: string;
  heroSubheading: string;
  heroDescription: string;
  heroPrimaryBtn: string;
  heroSecondaryBtn: string;

  bridalEyebrow: string;
  bridalHeading: string;
  bridalDescription: string;
  bridalBtn: string;
}

export const DISPLAY_FONTS = [
  { id: 'Cormorant Garamond', label: 'Cormorant Garamond', note: 'Regal Classic Serif' },
  { id: 'Playfair Display', label: 'Playfair Display', note: 'Editorial High-Contrast' },
  { id: 'Cinzel', label: 'Cinzel', note: 'Imperial Roman Capitals' },
  { id: 'Bodoni Moda', label: 'Bodoni Moda', note: 'Haute Joaillerie Serif' },
  { id: 'Fraunces', label: 'Fraunces', note: 'Soft Luxury Serif' },
  { id: 'Lora', label: 'Lora', note: 'Graceful Literary Serif' },
];

export const BODY_FONTS = [
  { id: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', note: 'Modern Clean Sans' },
  { id: 'DM Sans', label: 'DM Sans', note: 'Refined Geometric' },
  { id: 'Manrope', label: 'Manrope', note: 'Balanced Minimal Sans' },
  { id: 'Poppins', label: 'Poppins', note: 'Warm Contemporary' },
  { id: 'Source Serif 4', label: 'Source Serif 4', note: 'Heritage Editorial Serif' },
];

export interface ThemePreset {
  id: string;
  name: string;
  colors: Pick<
    SiteThemeConfig,
    | 'primaryColor'
    | 'primaryDarkColor'
    | 'accentColor'
    | 'accentLightColor'
    | 'accentTextColor'
    | 'backgroundColor'
    | 'surfaceColor'
    | 'textColor'
  >;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'royal-maroon',
    name: 'Royal Maroon & Champagne',
    colors: {
      primaryColor: '#3B0A14',
      primaryDarkColor: '#28060D',
      accentColor: '#D8B464',
      accentLightColor: '#F6E2A8',
      accentTextColor: '#B8913D',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#FAF7F2',
      textColor: '#1C1513',
    },
  },
  {
    id: 'emerald-gold',
    name: 'Emerald & Pale Gold',
    colors: {
      primaryColor: '#0F3D2E',
      primaryDarkColor: '#08241B',
      accentColor: '#DEC074',
      accentLightColor: '#F7E7B8',
      accentTextColor: '#9E7E31',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F4F7F5',
      textColor: '#12211B',
    },
  },
  {
    id: 'sapphire-ivory',
    name: 'Royal Sapphire & Gold',
    colors: {
      primaryColor: '#102542',
      primaryDarkColor: '#081528',
      accentColor: '#E0BE71',
      accentLightColor: '#F9E8BC',
      accentTextColor: '#A98435',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F5F7FA',
      textColor: '#141B24',
    },
  },
  {
    id: 'onyx-rose',
    name: 'Obsidian & Rose Gold',
    colors: {
      primaryColor: '#221C1A',
      primaryDarkColor: '#120E0D',
      accentColor: '#E5B299',
      accentLightColor: '#F8DDD0',
      accentTextColor: '#B4795E',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#FAF6F4',
      textColor: '#1E1816',
    },
  },
  {
    id: 'plum-antique',
    name: 'Velvet Plum & Gold',
    colors: {
      primaryColor: '#3B1638',
      primaryDarkColor: '#240B22',
      accentColor: '#E3BF76',
      accentLightColor: '#F9E8BF',
      accentTextColor: '#B08A3C',
      backgroundColor: '#FFFFFF',
      surfaceColor: '#F9F5F9',
      textColor: '#1E141D',
    },
  },
];

export const DEFAULT_THEME: SiteThemeConfig = {
  ...THEME_PRESETS[0].colors,
  displayFont: 'Cormorant Garamond',
  bodyFont: 'Plus Jakarta Sans',
  headingScale: 'normal',
  headingTracking: 'normal',
  radiusStyle: 'sharp',
  cardStyle: 'bordered',
  heroAlign: 'left',
  buttonStyle: 'solid',
  heroOverlayOpacity: 92,
  sections: {
    about: true,
    categories: true,
    collections: true,
    trust: true,
    services: true,
    bridal: true,
    location: true,
  },
  customLogoUrl: '',
  heroImageUrl: HERO_IMAGE,
  bridalImageUrl: BRIDAL_BANNER_IMAGE,
  categoryImages: JEWELLERY_CATEGORIES.reduce(
    (acc, cat) => ({ ...acc, [cat.id]: cat.image }),
    {} as Partial<Record<Exclude<CollectionFilter, 'all'>, string>>
  ),
  heroEyebrow: 'Malabar Gold & Diamonds · Dhanbad',
  heroHeading: 'Celebrate the Beauty of Life',
  heroSubheading: 'Discover the timeless elegance of Gold & Diamonds.',
  heroDescription:
    'Explore exquisite jewellery collections crafted with elegance, tradition and exceptional beauty.',
  heroPrimaryBtn: 'Explore Collection',
  heroSecondaryBtn: 'Discover More',
  bridalEyebrow: 'The Bridal Atelier',
  bridalHeading: 'Make Every Moment Extraordinary',
  bridalDescription:
    'Discover stunning bridal jewellery designed to make your special moments unforgettable.',
  bridalBtn: 'Explore Bridal Collection',
};

export const RADIUS_MAP: Record<RadiusStyle, string> = {
  sharp: '0px',
  soft: '8px',
  rounded: '16px',
};

export const HEADING_SCALE_MAP: Record<HeadingScale, string> = {
  compact: '0.88',
  normal: '1',
  large: '1.12',
};

export const HEADING_TRACKING_MAP: Record<HeadingTracking, string> = {
  tight: '-0.01em',
  normal: '0.02em',
  wide: '0.08em',
};

export function buildThemeCssVars(theme: SiteThemeConfig): CSSProperties {
  return {
    '--site-primary': theme.primaryColor,
    '--site-primary-dark': theme.primaryDarkColor,
    '--site-accent': theme.accentColor,
    '--site-accent-light': theme.accentLightColor,
    '--site-accent-text': theme.accentTextColor,
    '--site-bg': theme.backgroundColor,
    '--site-surface': theme.surfaceColor,
    '--site-ink': theme.textColor,
    '--site-font-display': `"${theme.displayFont}", Georgia, serif`,
    '--site-font-body': `"${theme.bodyFont}", -apple-system, BlinkMacSystemFont, sans-serif`,
    '--site-radius': RADIUS_MAP[theme.radiusStyle],
    '--site-heading-scale': HEADING_SCALE_MAP[theme.headingScale],
    '--site-heading-tracking': HEADING_TRACKING_MAP[theme.headingTracking],
    '--site-hero-opacity': `${theme.heroOverlayOpacity / 100}`,
  } as CSSProperties;
}

/**
 * Resize uploaded images client-side so they persist smoothly inside localStorage
 * without blowing past storage quotas.
 */
export function resizeImageToDataUrl(file: File, maxWidth = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(outputType, quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
